import { spawnSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import {
  constants,
  copyFileSync,
  existsSync,
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  renameSync,
  unlinkSync,
} from "node:fs";
import { createRequire } from "node:module";
import { basename, dirname, join, relative, resolve, sep } from "node:path";

const root = resolve(import.meta.dirname, "..");
const require = createRequire(import.meta.url);
const bundleFormats = {
  nsis: /(?:-setup\.exe|\.nsis\.zip)(?:\.sig)?$/i,
  msi: /\.msi(?:\.zip)?(?:\.sig)?$/i,
  deb: /\.deb(?:\.sig)?$/i,
  rpm: /\.rpm(?:\.sig)?$/i,
  appimage: /\.AppImage(?:\.tar\.gz)?(?:\.sig)?$/i,
};

function optionValue(args, name, shortName) {
  for (const [index, arg] of args.entries()) {
    if (arg === name || arg === shortName) return args[index + 1] ?? "";
    if (arg.startsWith(`${name}=`)) return arg.slice(name.length + 1);
    if (shortName && arg.startsWith(shortName))
      return arg.slice(shortName.length).replace(/^=/, "");
  }
  return undefined;
}

function splitArgs(args) {
  const separator = args.indexOf("--");
  return separator === -1
    ? [args, []]
    : [args.slice(0, separator), args.slice(separator + 1)];
}

function isDesktopBuild(args) {
  const [options] = splitArgs(args);
  return (
    ["build", "bundle"].includes(args[0]) &&
    !options.some((arg) => ["--help", "-h", "--version", "-V"].includes(arg))
  );
}

export function prepareDesktopArgs(args, hostTarget) {
  if (!isDesktopBuild(args)) return { args, collect: false };

  const [options, runnerArgs] = splitArgs(args);
  const explicitTarget = optionValue(options, "--target", "-t");
  const target = explicitTarget ?? hostTarget;
  const debug = options.some(
    (arg) => arg === "--debug" || /^-[dv]*d[dv]*$/.test(arg),
  );
  const cargoProfile =
    optionValue(runnerArgs, "--profile") ?? (debug ? "dev" : "release");
  const profile = cargoProfile === "dev" ? "debug" : cargoProfile;

  // 未指定目标时也使用独立架构目录，避免 Tauri 在最终交付目录创建中间文件。
  return {
    args:
      explicitTarget === undefined
        ? [args[0], "--target", target, ...args.slice(1)]
        : args,
    target,
    profile,
    collect: !options.includes("--no-bundle"),
  };
}

function loadBuildEnvironment() {
  const environment = { ...process.env };
  const envPath = join(root, ".env");
  if (!existsSync(envPath)) return environment;

  for (const line of readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const entry = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (!entry || entry[1].startsWith("#")) continue;
    const value = entry[2].replace(/^(['"])(.*)\1$/, "$2");
    if (!(entry[1] in environment)) environment[entry[1]] = value;
  }
  return environment;
}

function readCommand(command, args, environment, cwd = root) {
  const result = spawnSync(command, args, {
    cwd,
    env: environment,
    encoding: "utf8",
  });
  if (result.error) throw result.error;
  if (result.status !== 0)
    throw new Error(
      `${command} ${args.join(" ")} 执行失败：${result.stderr.trim()}`,
    );
  return result.stdout;
}

function hostTarget(environment) {
  const target = readCommand("rustc", ["-vV"], environment).match(
    /^host:\s*(\S+)/m,
  )?.[1];
  if (!target) throw new Error("无法识别 Rust 宿主 target");
  return target;
}

function cargoTargetDirectory(args, environment) {
  // 与 Tauri 2.12 的 Cargo 输出目录解析保持一致，兼容自定义 target-dir。
  const [, runnerArgs] = splitArgs(args);
  const custom = optionValue(runnerArgs, "--target-dir");
  const tauriDirectory = join(root, "src-tauri");
  if (custom !== undefined) return resolve(tauriDirectory, custom);
  const metadata = readCommand(
    "cargo",
    ["metadata", "--no-deps", "--format-version", "1"],
    environment,
    tauriDirectory,
  );
  return JSON.parse(metadata).target_directory;
}

function bundleKind(directory, filename) {
  return (
    Object.hasOwn(bundleFormats, directory) &&
    bundleFormats[directory].test(filename)
  );
}

export function snapshotBundleArtifacts(sourceDir) {
  const snapshot = new Map();
  for (const format of Object.keys(bundleFormats)) {
    const directory = resolve(sourceDir, format);
    if (!existsSync(directory) || !lstatSync(directory).isDirectory()) continue;
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      if (!entry.isFile() || !bundleKind(format, entry.name)) continue;
      const path = join(directory, entry.name);
      const stat = lstatSync(path, { bigint: true });
      // 仅比较格式目录的直接产物，不递归扫描 AppDir 或解包目录。
      snapshot.set(
        path,
        `${stat.ino}:${stat.size}:${stat.mtimeNs}:${stat.ctimeNs}`,
      );
    }
  }
  return snapshot;
}

export function changedBundleArtifacts(before, after) {
  const changed = new Set(
    [...after.keys()].filter((path) => before.get(path) !== after.get(path)),
  );
  for (const path of changed) {
    if (path.endsWith(".sig") && after.has(path.slice(0, -4)))
      changed.add(path.slice(0, -4));
  }
  return [...changed];
}

function moveFile(source, destination) {
  try {
    renameSync(source, destination);
  } catch (error) {
    if (error.code !== "EXDEV") throw error;
    // 自定义 Cargo 输出目录可能跨盘，先完整复制再替换目标文件。
    const temporary = join(dirname(destination), `.bundle-${randomUUID()}.tmp`);
    try {
      copyFileSync(source, temporary, constants.COPYFILE_EXCL);
      renameSync(temporary, destination);
      unlinkSync(source);
    } finally {
      if (existsSync(temporary)) unlinkSync(temporary);
    }
  }
}

export function collectBundleArtifacts(
  sourceDir,
  destinationDir,
  artifactPaths,
) {
  const sourceRoot = resolve(sourceDir);
  const destinationRoot = resolve(destinationDir);
  const files = [...new Set(artifactPaths.map((path) => resolve(path)))];
  const names = new Set();
  for (const path of files) {
    const [format, filename, ...rest] = relative(sourceRoot, path).split(sep);
    if (!filename || rest.length || !bundleKind(format, filename)) {
      throw new Error(`拒绝归集非安装包路径：${path}`);
    }
    if (!lstatSync(dirname(path)).isDirectory() || !lstatSync(path).isFile()) {
      throw new Error(`拒绝归集非普通文件：${path}`);
    }
    const name = filename.toLowerCase();
    if (names.has(name)) throw new Error(`安装包文件名冲突：${filename}`);
    names.add(name);
  }

  if (!files.length) return [];
  mkdirSync(destinationRoot, { recursive: true });
  const destinations = files.map((path) => {
    const destination = join(destinationRoot, basename(path));
    moveFile(path, destination);
    return destination;
  });

  // 新安装包若未生成签名，不能让旧的同名签名继续与新包配对。
  for (const path of destinations) {
    if (
      !path.endsWith(".sig") &&
      !names.has(`${basename(path).toLowerCase()}.sig`)
    ) {
      const oldSignature = `${path}.sig`;
      if (existsSync(oldSignature) && lstatSync(oldSignature).isFile())
        unlinkSync(oldSignature);
    }
  }
  return destinations;
}

export function migrateLegacyBundleDirectories(destinationDir) {
  const formats = Object.keys(bundleFormats).filter((format) => {
    const path = join(destinationDir, format);
    return existsSync(path) && lstatSync(path).isDirectory();
  });
  if (!formats.length) return;

  // 旧版本直接在宿主 profile/bundle 打包，保留旧安装包与中间文件，不删除旧目录内容。
  const legacy = [...snapshotBundleArtifacts(destinationDir).keys()];
  const available = new Set(
    legacy.filter((path) => {
      const destination = join(destinationDir, basename(path));
      return (
        !existsSync(destination) &&
        (path.endsWith(".sig") || !existsSync(`${destination}.sig`))
      );
    }),
  );
  // 已有同名平铺包时，旧包及其签名一同留在归档目录，不能把旧签名附到新包。
  const artifacts = [...available].filter(
    (path) => !path.endsWith(".sig") || available.has(path.slice(0, -4)),
  );
  collectBundleArtifacts(destinationDir, destinationDir, artifacts);
  const archive = mkdtempSync(join(dirname(destinationDir), "bundle-legacy-"));
  for (const format of formats)
    renameSync(join(destinationDir, format), join(archive, format));
  console.log(`旧打包目录已保留至：${archive}`);
}

function main() {
  const args = process.argv.slice(2);
  const isBuild = isDesktopBuild(args);
  const environment = isBuild ? loadBuildEnvironment() : process.env;
  const managed = isBuild && ["win32", "linux"].includes(process.platform);
  const [options] = splitArgs(args);
  const explicitTarget = optionValue(options, "--target", "-t");
  const prepared = managed
    ? prepareDesktopArgs(args, explicitTarget ?? hostTarget(environment))
    : { args, collect: false };

  let sourceDir;
  let destinationDir;
  let before;
  if (
    prepared.collect &&
    /^[\w-]+$/.test(prepared.target) &&
    /^[\w-]+$/.test(prepared.profile)
  ) {
    sourceDir = join(
      cargoTargetDirectory(prepared.args, environment),
      prepared.target,
      prepared.profile,
      "bundle",
    );
    destinationDir = join(root, "target", prepared.profile, "bundle");
    before = snapshotBundleArtifacts(sourceDir);
  }

  // 直接调用已安装 CLI 的 JS 入口，避免 Windows .cmd 与 shell 参数转义。
  const result = spawnSync(
    process.execPath,
    [require.resolve("@tauri-apps/cli/tauri.js"), ...prepared.args],
    {
      cwd: root,
      env: environment,
      stdio: "inherit",
    },
  );
  if (result.error) throw result.error;
  if (result.status !== 0) return result.status ?? 1;

  if (before) {
    const artifacts = changedBundleArtifacts(
      before,
      snapshotBundleArtifacts(sourceDir),
    );
    if (artifacts.length) {
      migrateLegacyBundleDirectories(destinationDir);
      for (const path of collectBundleArtifacts(
        sourceDir,
        destinationDir,
        artifacts,
      ))
        console.log(`安装包：${path}`);
    }
  }
  return 0;
}

if (import.meta.main) {
  try {
    process.exitCode = main();
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

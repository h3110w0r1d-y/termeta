import assert from "node:assert/strict";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join } from "node:path";
import { test } from "node:test";
import {
  changedBundleArtifacts,
  collectBundleArtifacts,
  migrateLegacyBundleDirectories,
  prepareDesktopArgs,
  snapshotBundleArtifacts,
} from "./tauri-build.mjs";

const windowsHost = "x86_64-pc-windows-msvc";
const windowsArm = "aarch64-pc-windows-msvc";
const linuxHost = "x86_64-unknown-linux-gnu";
const linuxArm = "aarch64-unknown-linux-gnu";

test("未指定目标时补充宿主 target，保留 Tauri 参数", () => {
  const args = ["build", "--bundles", "nsis"];
  const result = prepareDesktopArgs(args, windowsHost);
  assert.deepEqual(args, ["build", "--bundles", "nsis"]);
  assert.equal(result.target, windowsHost);
  assert.equal(result.profile, "release");
  assert.equal(result.collect, true);
  const targetIndex = result.args.indexOf("--target");
  assert.ok(targetIndex > 0);
  assert.equal(result.args[targetIndex + 1], windowsHost);
  assert.deepEqual(
    result.args.filter(
      (_, index) => index !== targetIndex && index !== targetIndex + 1,
    ),
    args,
  );
});

test("交叉编译保留显式目标的不同写法", () => {
  const cases = [
    ["build", "--target", windowsArm, "--bundles", "nsis"],
    ["build", `--target=${linuxArm}`, "--bundles", "deb"],
    ["bundle", "-t", linuxArm, "-b", "deb"],
    ["bundle", `-t=${windowsArm}`, "-b", "nsis"],
    ["build", `-t${linuxArm}`, "-b", "deb"],
  ];
  for (const args of cases) {
    const target = args.some((arg) => arg.includes(windowsArm))
      ? windowsArm
      : linuxArm;
    const result = prepareDesktopArgs(args, linuxHost);
    assert.equal(result.target, target);
    assert.equal(result.profile, "release");
    assert.equal(result.collect, true);
    assert.deepEqual(result.args, args);
  }
});

test("独立 bundle 与 debug 使用正确的 target 和 profile", () => {
  for (const command of ["build", "bundle"]) {
    for (const flag of ["--debug", "-d"]) {
      const result = prepareDesktopArgs(
        [command, flag, "--bundles", "deb"],
        linuxHost,
      );
      assert.equal(result.target, linuxHost);
      assert.equal(result.profile, "debug");
      assert.equal(result.collect, true);
    }
  }
});

test("不打包、帮助、版本、开发子命令不归集产物", () => {
  const noBundle = ["build", "--no-bundle", "--target", linuxArm];
  const skipped = prepareDesktopArgs(noBundle, linuxHost);
  assert.equal(skipped.collect, false);
  assert.deepEqual(skipped.args, noBundle);

  for (const args of [
    ["build", "--help"],
    ["bundle", "-h"],
    ["build", "--version"],
    ["bundle", "-V"],
    ["--help"],
    ["dev"],
    ["dev", "--target", linuxArm],
    ["info"],
  ]) {
    const result = prepareDesktopArgs(args, linuxHost);
    assert.equal(result.collect, false);
    assert.deepEqual(result.args, args);
  }
});

test("runner 参数从 -- 后开始，不作为 Tauri 选项解析", () => {
  const runner = [
    "--",
    "--target",
    linuxArm,
    "--debug",
    "--no-bundle",
    "--help",
  ];
  const result = prepareDesktopArgs(["build", ...runner], linuxHost);
  assert.equal(result.target, linuxHost);
  assert.equal(result.profile, "release");
  assert.equal(result.collect, true);
  assert.deepEqual(result.args.slice(result.args.indexOf("--")), runner);
  const targetIndex = result.args.indexOf("--target");
  assert.ok(targetIndex > 0 && targetIndex < result.args.indexOf("--"));
  assert.equal(result.args[targetIndex + 1], linuxHost);
});

test("Cargo runner 指定的 profile 对应实际输出目录", () => {
  for (const [args, profile] of [
    [["build", "--", "--profile=dev"], "debug"],
    [["build", "--", "--profile", "release-lto"], "release-lto"],
  ]) {
    const result = prepareDesktopArgs(args, linuxHost);
    assert.equal(result.profile, profile);
    assert.equal(result.target, linuxHost);
    assert.equal(result.collect, true);
    assert.deepEqual(
      result.args.slice(result.args.indexOf("--")),
      args.slice(args.indexOf("--")),
    );
  }
});

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), "termeta-bundle-test-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const source = join(root, "target", linuxArm, "release", "bundle");
  const destination = join(root, "target", "release", "bundle");
  return { root, source, destination };
}

function write(root, path, body = path, mode = 0o644) {
  const file = join(root, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, body, { mode });
  return file;
}

test("快照只包含已知打包格式的最终文件，包括旧 updater 包及签名", (t) => {
  const { source } = fixture(t);
  assert.equal(snapshotBundleArtifacts(source).size, 0);
  const expected = [
    "deb/Termeta_0.1.1_arm64.deb",
    "nsis/Termeta_0.1.1_arm64-setup.exe",
    "nsis/Termeta_0.1.1_arm64-setup.exe.sig",
    "nsis/Termeta_0.1.1_arm64-setup.nsis.zip",
    "nsis/Termeta_0.1.1_arm64-setup.nsis.zip.sig",
    "msi/Termeta_0.1.1_arm64_en-US.msi",
    "msi/Termeta_0.1.1_arm64_en-US.msi.zip",
    "appimage/Termeta_0.1.1_arm64.AppImage",
    "appimage/Termeta_0.1.1_arm64.AppImage.tar.gz",
    "appimage/Termeta_0.1.1_arm64.AppImage.tar.gz.sig",
    "rpm/Termeta-0.1.1-1.aarch64.rpm",
  ].map((path) => write(source, path));
  for (const path of [
    "nsis/installer.exe",
    "nsis/cache/Termeta_0.1.1_arm64-setup.exe",
    "appimage/Termeta.AppDir/usr/lib/file.AppImage",
    "deb/Termeta_0.1.1_arm64/DEBIAN/control",
    "msi/Termeta.wixobj",
    "unrelated/Termeta_0.1.1_arm64.deb",
  ]) {
    write(source, path);
  }
  const snapshot = snapshotBundleArtifacts(source);
  assert.deepEqual(new Set(snapshot.keys()), new Set(expected));
  for (const fingerprint of snapshot.values()) {
    assert.equal(typeof fingerprint, "string");
  }
});

test("前后快照只归集新建或改写的安装包，不归集其他版本和已删除文件", (t) => {
  const { source } = fixture(t);
  const previous = write(source, "deb/Termeta_0.1.0_arm64.deb");
  const updated = write(source, "deb/Termeta_0.1.1_arm64.deb", "before");
  const removed = write(source, "deb/Termeta_0.0.9_arm64.deb");
  const before = snapshotBundleArtifacts(source);
  writeFileSync(updated, "updated installer with different contents");
  rmSync(removed);
  const added = write(source, "nsis/Termeta_0.1.1_arm64-setup.exe");
  const signature = write(source, "nsis/Termeta_0.1.1_arm64-setup.exe.sig");
  const after = snapshotBundleArtifacts(source);
  assert.deepEqual(
    new Set(changedBundleArtifacts(before, after)),
    new Set([updated, added, signature]),
  );
  assert.equal(before.get(previous), after.get(previous));
  assert.deepEqual(changedBundleArtifacts(after, after), []);
});

test("签名重新生成时归集其对应的未改写安装包，而不是孤立签名", (t) => {
  const { source } = fixture(t);
  const installer = write(source, "nsis/Termeta_0.1.1_arm64-setup.exe");
  const before = snapshotBundleArtifacts(source);
  const signature = write(source, "nsis/Termeta_0.1.1_arm64-setup.exe.sig");
  const after = snapshotBundleArtifacts(source);
  assert.equal(before.get(installer), after.get(installer));
  assert.deepEqual(
    new Set(changedBundleArtifacts(before, after)),
    new Set([installer, signature]),
  );
});

test("仅将本次成功生成的安装包与签名移动到平铺目录，保留中间产物及旧包", async (t) => {
  const { source, destination } = fixture(t);
  const deb = write(source, "deb/Termeta_0.1.1_arm64.deb", "new deb");
  const exe = write(source, "nsis/Termeta_0.1.1_arm64-setup.exe");
  const msi = write(source, "msi/Termeta_0.1.1_arm64_en-US.msi");
  const appimage = write(
    source,
    "appimage/Termeta_0.1.1_arm64.AppImage",
    "new AppImage",
    0o755,
  );
  const rpm = write(source, "rpm/Termeta-0.1.1-1.aarch64.rpm");
  const sig = write(source, "appimage/Termeta_0.1.1_arm64.AppImage.sig");
  const old = write(source, "deb/Termeta_0.1.0_arm64.deb");
  const intermediate = write(
    source,
    "deb/Termeta_0.1.1_arm64/data/usr/bin/Termeta",
  );
  const appDir = write(source, "appimage/Termeta.AppDir/usr/bin/Termeta");
  const installerIntermediate = write(source, "nsis/installer.exe");
  const previous = write(
    destination,
    "Termeta_0.1.1_arm64.deb",
    "old contents",
  );
  const unrelated = write(destination, "Termeta_0.1.1_amd64.deb");

  await collectBundleArtifacts(source, destination, [
    deb,
    exe,
    msi,
    appimage,
    rpm,
    sig,
  ]);

  const packages = [deb, exe, msi, appimage, rpm, sig];
  for (const path of packages) {
    assert.equal(existsSync(path), false, path);
    assert.equal(existsSync(join(destination, basename(path))), true, path);
  }
  assert.equal(readFileSync(previous, "utf8"), "new deb");
  for (const path of [
    old,
    intermediate,
    appDir,
    installerIntermediate,
    unrelated,
  ]) {
    assert.equal(existsSync(path), true, path);
  }
  for (const path of ["deb", "nsis", "msi", "appimage", "rpm"]) {
    assert.equal(existsSync(join(destination, path)), false, path);
  }
  if (process.platform !== "win32") {
    assert.equal(
      statSync(join(destination, "Termeta_0.1.1_arm64.AppImage")).mode & 0o111,
      0o111,
    );
  }
});

test("空的本次产物清单不会归集旧安装包", async (t) => {
  const { source, destination } = fixture(t);
  const previous = write(source, "deb/Termeta_0.1.0_arm64.deb");
  await collectBundleArtifacts(source, destination, []);
  assert.equal(existsSync(previous), true);
  assert.equal(existsSync(join(destination, "Termeta_0.1.0_arm64.deb")), false);
});

test("重新生成无签名的同名安装包时仅移除自己的旧签名", async (t) => {
  const { source, destination } = fixture(t);
  const installer = "Termeta_0.1.1_arm64-setup.exe";
  const otherInstaller = "Termeta_0.1.1_x64-setup.exe";
  const newPath = write(source, `nsis/${installer}`, "new unsigned installer");
  const oldPath = write(destination, installer, "old signed installer");
  const oldSignature = write(destination, `${installer}.sig`, "old signature");
  const otherSignature = write(destination, `${otherInstaller}.sig`);

  await collectBundleArtifacts(source, destination, [newPath]);

  assert.equal(readFileSync(oldPath, "utf8"), "new unsigned installer");
  assert.equal(existsSync(oldSignature), false);
  assert.equal(existsSync(otherSignature), true);
});

test("旧分类目录归集未冲突安装包，其余目录内容与同名冲突完整归档", async (t) => {
  const { destination } = fixture(t);
  const debName = "Termeta_0.1.0_amd64.deb";
  const appimageName = "Termeta_0.1.0_amd64.AppImage";
  const exeName = "Termeta_0.1.1_x64-setup.exe";
  write(destination, `deb/${debName}`, "old deb");
  write(destination, `appimage/${appimageName}`, "old appimage");
  write(destination, `appimage/${appimageName}.sig`, "appimage signature");
  write(destination, `nsis/${exeName}`, "old installer");
  write(destination, `nsis/${exeName}.sig`, "old signature");
  write(destination, "nsis/installer.exe", "intermediate installer");
  write(
    destination,
    "deb/Termeta_0.1.0_amd64/DEBIAN/control",
    "old control file",
  );
  const flatInstaller = write(
    destination,
    exeName,
    "already collected installer",
  );
  const unrelated = write(destination, "custom/notes.txt");

  await migrateLegacyBundleDirectories(destination);

  assert.equal(readFileSync(join(destination, debName), "utf8"), "old deb");
  assert.equal(
    readFileSync(join(destination, appimageName), "utf8"),
    "old appimage",
  );
  assert.equal(
    readFileSync(join(destination, `${appimageName}.sig`), "utf8"),
    "appimage signature",
  );
  assert.equal(
    readFileSync(flatInstaller, "utf8"),
    "already collected installer",
  );
  assert.equal(existsSync(join(destination, `${exeName}.sig`)), false);
  assert.equal(existsSync(unrelated), true);
  for (const format of ["deb", "appimage", "nsis"]) {
    assert.equal(existsSync(join(destination, format)), false);
  }

  const archives = () =>
    readdirSync(dirname(destination)).filter((name) =>
      name.startsWith("bundle-legacy-"),
    );
  assert.equal(archives().length, 1);
  const archive = join(dirname(destination), archives()[0]);
  for (const [path, content] of [
    [`nsis/${exeName}`, "old installer"],
    [`nsis/${exeName}.sig`, "old signature"],
    ["nsis/installer.exe", "intermediate installer"],
    ["deb/Termeta_0.1.0_amd64/DEBIAN/control", "old control file"],
  ]) {
    assert.equal(readFileSync(join(archive, path), "utf8"), content);
  }

  await migrateLegacyBundleDirectories(destination);

  assert.deepEqual(archives(), [basename(archive)]);
  assert.equal(
    readFileSync(flatInstaller, "utf8"),
    "already collected installer",
  );
});

test("旧目录中的孤立签名不能附到已经平铺的同名安装包", async (t) => {
  const { destination } = fixture(t);
  const debName = "Termeta_0.1.1_amd64.deb";
  const flatPackage = write(destination, debName, "new package");
  write(destination, `deb/${debName}.sig`, "unpaired legacy signature");

  await migrateLegacyBundleDirectories(destination);

  assert.equal(readFileSync(flatPackage, "utf8"), "new package");
  assert.equal(existsSync(join(destination, `${debName}.sig`)), false);
  const archive = readdirSync(dirname(destination)).find((name) =>
    name.startsWith("bundle-legacy-"),
  );
  assert.ok(archive);
  assert.equal(
    readFileSync(
      join(dirname(destination), archive, "deb", `${debName}.sig`),
      "utf8",
    ),
    "unpaired legacy signature",
  );
});

test("平铺目录中的旧孤立签名不与分类目录中的安装包混配", async (t) => {
  const { destination } = fixture(t);
  const debName = "Termeta_0.1.1_amd64.deb";
  const flatSignature = write(
    destination,
    `${debName}.sig`,
    "existing signature",
  );
  write(destination, `deb/${debName}`, "legacy package");
  write(destination, `deb/${debName}.sig`, "legacy signature");

  await migrateLegacyBundleDirectories(destination);

  assert.equal(readFileSync(flatSignature, "utf8"), "existing signature");
  assert.equal(existsSync(join(destination, debName)), false);
  const archive = readdirSync(dirname(destination)).find((name) =>
    name.startsWith("bundle-legacy-"),
  );
  assert.ok(archive);
  assert.equal(
    readFileSync(join(dirname(destination), archive, "deb", debName), "utf8"),
    "legacy package",
  );
  assert.equal(
    readFileSync(
      join(dirname(destination), archive, "deb", `${debName}.sig`),
      "utf8",
    ),
    "legacy signature",
  );
});

test("不得归集目标目录之外或仅拥有相同路径前缀的文件", async (t) => {
  const { root, source, destination } = fixture(t);
  const paths = [
    write(root, "outside.deb"),
    write(`${source}-other`, "deb/Termeta_0.1.1_arm64.deb"),
  ];
  for (const path of paths) {
    // 无效路径可以被直接拒绝或跳过，但绝不能覆盖目标目录或移动源文件。
    await Promise.resolve()
      .then(() => collectBundleArtifacts(source, destination, [path]))
      .catch(() => {});
    assert.equal(existsSync(path), true);
    assert.equal(existsSync(join(destination, basename(path))), false);
  }
});

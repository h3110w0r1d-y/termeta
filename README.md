# Termeta

基于 Tauri 2、Rust、Vue 3 和 TypeScript 的桌面终端客户端，面向 Windows、macOS 和 Linux。将远程连接、本地终端、文件传输和端口转发放在同一个工作台中，连接配置与凭据保存在本机加密保险库。

当前版本为 0.1.2。功能完成范围见 [产品需求与状态](docs/01-product-requirements.md)，待完成事项见 [开发路线](docs/10-roadmap.md)。

## 功能

| 领域 | 当前能力 |
| --- | --- |
| 终端连接 | SSH、Telnet、本地 Shell 和串口文本终端 |
| SSH 认证 | 密码、公钥、加密私钥口令，以及服务器协商的交互认证；主机密钥核验与信任管理 |
| 连接管理 | 主机分组、标签、搜索、批量打开，以及独立凭据管理 |
| 工作台 | 多标签、分屏、焦点切换、显式输入广播；保存和打开工作区布局 |
| SFTP | 单终端侧栏、双远端浏览、上传下载、远端对拷、文件操作及原生拖放。上传与对拷新建文件和目录时沿用[服务端默认权限](docs/16-sftp-workspace.md#3-上传与覆盖) |
| 端口转发 | 本地、远程和 SOCKS5 转发，独立连接并手动启停 |
| 日常工具 | 命令片段、终端搜索、关闭视图时归档会话日志、只读彩色日志回看 |
| 外观与语言 | 应用深色主题与自定义主色、独立终端配色、12 个内置字体家族、可配置快捷键；简体中文、繁体中文、英语、日语、韩语和俄语 |
| 备份与恢复 | 使用独立备份密码手动备份到 GitHub Gist 或 WebDAV，选择版本后新增合并恢复 |

SFTP 的完整传输管理、本地文件端点、SSH ProxyJump/Agent、自动备份和双向同步仍未完成；签名、公证、自动更新及安装体验也有待完善。目标平台不包含 Android、iOS 或浏览器终端服务。

## 数据与安全

- 主机、凭据、设置和会话日志保存在本机 SQLCipher 加密数据库中；保险库独立初始化与解锁。
- SSH 在服务器身份核验后才提交认证材料；未知密钥需要明确确认，已保存密钥变化时阻断连接。
- 默认无遥测和崩溃上传。远端 OSC 52 剪贴板读写被禁用，外链需要用户操作才能交给系统浏览器。
- 第三方备份使用独立密码加密，只导出白名单业务数据，包含保存的凭据和命令片段，不包含应用设置、会话日志或云端认证信息。
- 会话日志可能保留命令、登录回显和其他敏感输出；Telnet 使用明文传输。

请妥善保管保险库密码和备份密码。数据库物理备份需要同时保留配套 vault 元数据，恢复前先阅读 [存储与恢复](docs/07-storage.md)。安全边界、现有局限和已知依赖风险分别见 [安全说明](docs/08-security.md)、[备份说明](docs/22-data-backup.md) 和 [依赖风险](docs/02-library-research.md#4-已知依赖风险)。

## 本地开发

### 环境准备

- Node.js 22.18 或更高版本，以及支持当前锁文件的 pnpm。
- 支持 Rust edition 2024 及锁定依赖的稳定版 Rust 工具链，具体依赖要求见 [依赖说明](docs/02-library-research.md)。
- 对应平台的 [Tauri 2 系统依赖](https://v2.tauri.app/start/prerequisites/)：Windows 的 MSVC 工具链与 WebView2、macOS 的 Xcode Command Line Tools，或 Linux 的 WebKitGTK/GTK 及原生构建工具。

SQLCipher、OpenSSL 等依赖涉及原生编译，请按目标平台准备工具链。依赖版本以 [Cargo.lock](Cargo.lock) 和 [pnpm-lock.yaml](pnpm-lock.yaml) 为准。

在 Debian 或 Ubuntu 上构建 Linux 版本时，WebKitGTK 4.1 和 libsoup 3 的开发包须匹配目标架构。AppImage 打包还需要 `file` 命令。AMD64 和 ARM64 的交叉编译准备见下文。

### 安装与启动

在仓库根目录安装前端依赖，禁用安装生命周期脚本：

```sh
pnpm install --frozen-lockfile --ignore-scripts
```

启动桌面开发环境：

```sh
pnpm tauri dev
```

生成桌面安装包：

```sh
pnpm tauri:build
```

`pnpm dev` 仅启动前端开发服务器，`pnpm build` 仅检查并打包前端。桌面功能依赖 Tauri 宿主；开发和打包命令会编译或启动项目。

### 安装包输出目录

Windows 和 Linux 使用统一的平铺交付目录 `target/release/bundle/`，不按安装包格式或目标架构建立子目录。例如：

```text
target/release/bundle/
├── Termeta_0.1.1_x64-setup.exe
├── Termeta_0.1.1_arm64-setup.exe
├── Termeta_0.1.1_amd64.deb
├── Termeta_0.1.1_arm64.deb
└── Termeta_0.1.1_amd64.AppImage
```

`pnpm tauri build`、`pnpm tauri bundle` 和 `pnpm tauri:build` 均使用同一打包入口，保留 CLI 参数及 `.env` 中的构建环境。未指定 `--target` 时自动指定 Rust 宿主架构，编译缓存和打包中间文件仍保存在各目标的 Cargo 输出目录。成功打包后只移动本次生成的最终安装包及对应签名，同名产物替换，其他版本与架构的安装包保留。Debug 包单独平铺至 `target/debug/bundle/`；旧版格式子目录中的历史安装包迁移至平铺目录，剩余文件保留在同级 `bundle-legacy-*` 目录。

首次采用此目录结构时，原先未指定 target 的编译缓存可能需要重新编译；随后可使用 `pnpm tauri bundle` 复用相同 target/profile 下的二进制。直接运行 `pnpm exec tauri` 会绕过上述归集逻辑。

### Linux 安装包

在 AMD64 Debian/Ubuntu 上安装 [Tauri 系统依赖](https://v2.tauri.app/start/prerequisites/) 后，生成 `.deb` 和 AppImage：

```sh
sudo apt-get install file
pnpm tauri build --bundles deb,appimage
```

若对应 target 的 release 二进制已成功编译，只在生成 AppImage 时失败，可以补齐打包工具后执行 `pnpm tauri bundle --bundles appimage --verbose`（显式构建其他 target 时带上相同 `--target`），不必重新编译 Rust。Tauri 使用的 linuxdeploy 不支持跨架构生成 ARM AppImage；在 AMD64 主机上交叉编译 ARM64 时只生成 `.deb`，ARM AppImage 应在 ARM64 环境中构建。面向旧发行版分发时，使用不新于目标系统的构建环境，以免引入过高的 glibc 等系统库版本要求。参见 [Tauri Debian 打包](https://v2.tauri.app/distribute/debian/) 和 [AppImage 打包](https://v2.tauri.app/distribute/appimage/)。

#### Debian 13 同机交叉编译 ARM64 `.deb`

Debian 13 的 `libwebkit2gtk-4.1-dev` 不支持 AMD64 与 ARM64 共存安装。为了保留 AMD64 构建环境，安装可以共存的 ARM64 依赖，并将与 ARM64 运行库同版本的 WebKitGTK 开发包解包到用户目录，不覆盖系统开发文件：

```sh
rustup target add aarch64-unknown-linux-gnu
sudo dpkg --add-architecture arm64
sudo apt-get update
sudo apt-get install --no-install-recommends --no-remove \
  gcc-aarch64-linux-gnu g++-aarch64-linux-gnu \
  libgtk-3-dev:arm64 libayatana-appindicator3-dev:arm64 \
  librsvg2-dev:arm64 libxdo-dev:arm64 \
  libwebkit2gtk-4.1-0:arm64 libjavascriptcoregtk-4.1-dev:arm64 \
  libsoup-3.0-dev:arm64 gir1.2-webkit2-4.1:arm64

webkit_overlay="$HOME/.local/share/termeta/aarch64-webkitgtk"
(
  scratch=$(mktemp -d)
  trap 'rm -rf "$scratch"' EXIT
  cd "$scratch" || exit 1
  version=$(dpkg-query -W -f='${Version}' libwebkit2gtk-4.1-0:arm64)
  apt-get download "libwebkit2gtk-4.1-dev:arm64=$version" || exit 1
  mkdir -p "$webkit_overlay"
  dpkg-deb -x ./*.deb "$webkit_overlay" || exit 1
  libdir="$webkit_overlay/usr/lib/aarch64-linux-gnu"
  sed -i 's|^prefix=/usr$|prefix=${pcfiledir}/../../..|; s|^libdir=/usr/lib/aarch64-linux-gnu$|libdir=${pcfiledir}/..|' "$libdir"/pkgconfig/*.pc
  ln -sfn /usr/lib/aarch64-linux-gnu/libwebkit2gtk-4.1.so.0 "$libdir/libwebkit2gtk-4.1.so.0"
)
```

系统更新 WebKitGTK 运行库后，重新解包相同版本的开发包。交叉编译使用目标专属的编译器和 `pkg-config` 路径，避免混用 AMD64 的开发库：

```sh
webkit_overlay="$HOME/.local/share/termeta/aarch64-webkitgtk"
CARGO_TARGET_AARCH64_UNKNOWN_LINUX_GNU_LINKER=aarch64-linux-gnu-gcc \
CC_aarch64_unknown_linux_gnu=aarch64-linux-gnu-gcc \
CXX_aarch64_unknown_linux_gnu=aarch64-linux-gnu-g++ \
AR_aarch64_unknown_linux_gnu=aarch64-linux-gnu-ar \
PKG_CONFIG_ALLOW_CROSS_aarch64_unknown_linux_gnu=1 \
PKG_CONFIG_PATH_aarch64_unknown_linux_gnu= \
PKG_CONFIG_SYSROOT_DIR_aarch64_unknown_linux_gnu=/ \
PKG_CONFIG_LIBDIR_aarch64_unknown_linux_gnu="$webkit_overlay/usr/lib/aarch64-linux-gnu/pkgconfig:/usr/lib/aarch64-linux-gnu/pkgconfig:/usr/share/pkgconfig" \
pnpm tauri build --target aarch64-unknown-linux-gnu --bundles deb
```

### 静态检查

```sh
pnpm check:types
pnpm check:structure
pnpm check:i18n
pnpm check:format:vue
node --test scripts/tauri-build.test.mjs
cargo fmt --all -- --check
```

以上命令不构建或启动应用；打包脚本检查仅使用临时模拟安装包。

## 代码结构

```text
src/              Vue 界面、业务模块与桌面 IPC 门面
src-tauri/        Tauri 桌面壳、权限和原生平台适配
crates/           会话核心、协议、存储、安全及文件服务
resources/        共享资源清单、品牌源图与资源说明
public/           随应用分发的字体、许可证和静态文件
scripts/          静态检查、资源生成与开发维护工具
docs/             产品需求、架构与领域文档
```

协议、网络、设备、凭据和数据库由 Rust 管理；前端通过 `src/services/desktop/` 调用桌面能力。架构与模块边界见 [系统架构](docs/03-architecture.md)。

## 参与开发

开始前请阅读 [协作指南](AGENTS.md) 和 [文档导航](docs/README.md)。提交问题时请提供应用版本、操作系统、复现步骤及预期结果，并移除凭据、真实主机信息和敏感终端输出。

修改功能时同步接口、各语言文案和相关文档。已应用的数据库迁移必须保持原始字节，后续变化通过新增迁移完成。构建、启动和真实主机或设备连接遵循协作指南中的执行约束。

## 许可与第三方资源

Termeta 项目源码采用 [GNU General Public License v3.0](LICENSE)（`GPL-3.0-only`）许可。你可以依照许可证使用、修改和分发；分发项目或其修改版本时，须遵守 GPL-3.0 对许可证保留及相应源代码提供等要求。

字体及依赖保留各自的许可证与版权说明；品牌图稿、终端配色、拼音表和 SSH 系统图标的来源及许可边界见 [资源说明](resources/README.md) 和 [字体说明](resources/fonts/README.md)。部分资源的再分发授权尚待确认，公开源码不代表取得这些资源的额外授权。

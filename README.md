# luci-theme-liquidstrap

面向 OpenWrt 24.10.3+ / 25.12+ 的 iOS Liquid Glass 液态玻璃 LuCI 主题，基于 [luci-theme-footstrap](https://github.com/VizzleTF/luci-theme-footstrap) 重构设计。

An iOS Liquid Glass LuCI theme for OpenWrt 24.10.3+ / 25.12+, redesigned on top of [VizzleTF/luci-theme-footstrap](https://github.com/VizzleTF/luci-theme-footstrap).

<p align="center">
  <img src="assets/preview-desktop.png" width="48%" alt="Liquidstrap Dark Desktop Preview">
  <img src="assets/preview-desktop-light.png" width="48%" alt="Liquidstrap Light Desktop Preview">
</p>
<p align="center">
  <img src="assets/preview-settings.png" width="48%" alt="Liquidstrap Settings & Palettes Preview">
  <img src="assets/preview-mobile.png" width="22%" alt="Liquidstrap Dark Mobile Preview">
  <img src="assets/preview-mobile-light.png" width="22%" alt="Liquidstrap Light Mobile Preview">
</p>

## 设计亮点 / Design Highlights

- **iOS Liquid Glass 液态玻璃设计**：默认采用纯净 OLED `#000000` 画布、黑曜石 `#141416` 卡片与细微高光边缘（浅色为 `#f2f2f7` / `#ffffff`），下拉菜单呈现 **10% 透明清晰微透质感**（`0.90` 不透明度 + `blur(0.4px)`），选中态使用**纯黑 `#000000` 胶囊底色 + `#0a84ff` 蓝字**。
- **液滴透镜滑动动画**：桌面顶栏与移动端底部悬浮胶囊底栏均内置弹性滑动液滴透镜（滑行中微放大、高光边缘与微光），支持触屏点击展开态与 SPA 跨页连续滑动，并兼容 `prefers-reduced-motion` 与 `prefers-reduced-transparency`。
- **多套可选调色板**：默认 `Liquid Glass`（全站状态色统一匹配蓝色 `#0a84ff` / `#0062cc`），并内置 `Liquid Green`（翡翠绿毛玻璃）、`Footstrap (Primer)`、`Hi-Contrast`、`Bootstrap`、`OpenWrt 2020`、`Forum`，可在 **系统 → Liquidstrap** 一键切换。
- **移动端导航位置可调**：在 **系统 → Liquidstrap → 界面** 中可自由切换 **「移动端导航：底部 / 顶部」**（默认底部悬浮胶囊底栏，顶部模式为双行清晰玻璃栏）。
- **OpenWrt 原生标识配色适配**：保留经典 OpenWrt Wi-Fi 标识与深浅色自适应外环，并自动跟随 `Liquid Glass` / `Liquid Green` 等调色板配色。
- **自动多语言切换（开箱即用简体中文）**：完整补齐 `po/zh_Hans/liquidstrap.po` 并内置 `os-i18n.js` 回退层，即使仅安装主包 `luci-theme-liquidstrap.{ipk,apk}` 也会自动跟随 LuCI 语言切换中英文（`自动` / `浅色` / `深色`）。
- **第三方服务插件适配**：修正导出背景色阶（`--background-color-low: var(--os-bg)`）与无纹理时的空白蒙版问题，深度适配 `OpenClash`（`.oc` 变量覆盖）与 `Open-Box` 等常见服务插件。
- **完全独立可共存**：包名、配置与模板路径独立于 `luci-theme-footstrap`，可同时安装互不冲突。

## 添加软件源自动更新 / Software Feed (Auto-Update)

仓库通过 GitHub Pages 自动维护 OpenWrt 软件源索引：`https://mrlym.github.io/luci-theme-liquidstrap/`

添加一次后，以后发布新版本即可在 OpenWrt 中直接更新：

### OpenWrt 25.12+（`apk`，已签名）

```sh
# 1. 导入签名公钥并添加自定义软件源（sysupgrade 会保留）
wget -qO /etc/apk/keys/liquidstrap.pem https://mrlym.github.io/luci-theme-liquidstrap/liquidstrap.pem
echo 'https://mrlym.github.io/luci-theme-liquidstrap/25.12/packages.adb' >> /etc/apk/repositories.d/customfeeds.list

# 2. 更新索引并安装
apk update
apk add luci-theme-liquidstrap luci-i18n-liquidstrap-zh-cn

# 后续更新
apk update && apk upgrade luci-theme-liquidstrap luci-i18n-liquidstrap-zh-cn
```

### OpenWrt 24.10.3+（`opkg`）

```sh
# 1. 添加自定义软件源
echo 'src/gz liquidstrap https://mrlym.github.io/luci-theme-liquidstrap/24.10' >> /etc/opkg/customfeeds.conf
# 若 opkg update 提示签名校验失败，请先注释 /etc/opkg.conf 中的 option check_signature

# 2. 更新索引并安装
opkg update
opkg install luci-theme-liquidstrap luci-i18n-liquidstrap-zh-cn

# 后续更新
opkg update && opkg upgrade luci-theme-liquidstrap luci-i18n-liquidstrap-zh-cn
```

## 手动下载与安装 / Manual Download & Install

1. 前往 [Releases](https://github.com/mrlym/luci-theme-liquidstrap/releases) 下载对应版本的安装包：
   - **OpenWrt 24.10.3+**：`luci-theme-liquidstrap_*.ipk`（可选 `luci-i18n-liquidstrap-zh-cn_*.ipk`）
   - **OpenWrt 25.12+**：`luci-theme-liquidstrap-*.apk`（可选 `luci-i18n-liquidstrap-zh-cn-*.apk`）
2. 安装后打开 **系统 → 系统 → 语言和界面**，将 **主题** 切换为 **Liquidstrap** 并点击 **保存并应用**，再按 `Ctrl+F5` 强制刷新浏览器缓存。

## 构建 / Build

```sh
# 在 OpenWrt SDK 中编译
git clone https://github.com/mrlym/luci-theme-liquidstrap.git package/luci-theme-liquidstrap
make package/luci-theme-liquidstrap/compile V=s

# 本地构建 CSS（仅依赖 cat 与 awk，无需 Node.js）
./build-css.sh
```

## 目录结构 / Structure

- `styles/02-tokens.css`：设计变量、圆角、导出色阶与液态玻璃 Token
- `styles/03-palettes.css`：`liquidstrap`（默认 `Liquid Glass`）、`openbox`（`Liquid Green`）、`footstrap`、`hicontrast`、`bootstrap`、`2020`、`forum` 调色板
- `styles/theme/92-liquidstrap-glass.css`：液态玻璃浮层、下拉菜单 10% 透明、纯黑选中态、滑动透镜、移动端底部/顶部导航与第三方插件适配
- `ucode/template/themes/liquidstrap/`：`head.ut`、`header.ut`、`footer.ut`、`sysauth.ut` 模板
- `htdocs/luci-static/resources/`：`os-*.js`、`menu-liquidstrap.js`、`view/liquidstrap/appearance.js`
- `htdocs/luci-static/liquidstrap/`：`logo.svg`、`logo_48.png`、`app-icon-192.png`、`manifest.json`
- `po/zh_Hans/liquidstrap.po`：简体中文翻译

## 致谢与许可 / Credits & License

本项目基于 [VizzleTF/luci-theme-footstrap](https://github.com/VizzleTF/luci-theme-footstrap) 进行视觉与交互重构，并遵循相同的 [Apache License 2.0](LICENSE)。

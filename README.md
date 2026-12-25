# luci-theme-openstrap

面向 OpenWrt 24.10.3+ / 25.12+ 的深色毛玻璃 LuCI 主题，基于 [luci-theme-footstrap](https://github.com/VizzleTF/luci-theme-footstrap) 重构设计。

A frosted dark glassmorphism LuCI theme for OpenWrt 24.10.3+ / 25.12+, redesigned on top of [VizzleTF/luci-theme-footstrap](https://github.com/VizzleTF/luci-theme-footstrap).

<p align="center">
  <img src="assets/preview-desktop.png" width="70%" alt="OpenStrap Desktop Preview">
  <img src="assets/preview-mobile.png" width="24%" alt="OpenStrap Mobile Preview">
</p>

## 设计亮点 / Design Highlights

- **深空毛玻璃视觉（Frosted Slate & Emerald）**：默认采用深色板岩灰底色搭配暖橙琥珀 / 冷钢蓝 / 碧绿三色环境光晕渐变层（纯 CSS 绘制，零额外图片体积），全站卡片、导航栏、标签页与弹窗均采用磨砂毛玻璃（`backdrop-filter`）、微亮顶边内高光与柔和圆角（`16px–20px`）。
- **桌面端左侧毛玻璃侧边栏**：固定左侧半透明侧栏、几何立方体品牌标识、胶囊型导航项（选中项使用标志性磨砂蓝紫胶囊）、底部实时系统负载/内存条小组件与圆形快捷操作按钮（明暗切换 / 搜索 / 退出），并支持折叠为图标栏（Rail）。
- **桌面端顶部状态栏**：精简通透的粘性顶部栏，显示当前页面标题、路由器主机名与主题设置快捷入口。
- **移动端悬浮底部胶囊导航栏（Floating Bottom Glass Dock）**：手机端底部居中悬浮磨砂胶囊 Dock，图标+短标签堆叠布局；点击含子菜单的栏目会平滑弹出磨砂底部菜单抽屉，单手操作友好。
- **标志性控件**：翡翠绿激活态开关（`#1dd193` + 纯白大圆滑块）、胶囊分段选择器、发光渐变进度条、等宽对齐数值（`tabular-nums`）、透明磨砂实时图表容器与居中的毛玻璃登录页。
- **完全独立可共存**：全部包名、配置、模板、CSS Token（`--os-*`）、Class（`.os-*`）与 JS 模块（`os-*.js`）均独立命名，可与 `luci-theme-footstrap` 同时安装互不冲突。
- **完整外观自定义**：在 **系统 → OpenStrap** 中可实时切换明暗模式、6 套调色板（含默认 `OpenStrap` 及原版 `Footstrap`、`Hi-Contrast`、`Bootstrap`、`OpenWrt 2020`、`Forum`）、强调色、布局（侧边栏 / 顶部栏）、紧凑度、圆角、壁纸与透明度，并支持保存为路由器全局默认。
- **WCAG AA 对比度验证**：`openstrap` 深浅两套默认调色板的前景/背景与按钮反色对比度全部达到 4.5:1 以上。

## 交互预览 / Preview

在浏览器中直接打开 [`docs/preview.html`](docs/preview.html) 即可预览基于真实 `cascade.css` 渲染的桌面端与移动端界面（需先运行 `./build-css.sh` 生成 `cascade.css`）。

## 构建与安装 / Build & Install

### 1. 在 OpenWrt SDK / 源码树中编译

```sh
git clone https://github.com/mrlym/luci-theme-openstrap.git package/luci-theme-openstrap
make package/luci-theme-openstrap/compile V=s
```

### 2. 直接构建 CSS（本地开发）

```sh
./build-css.sh
# 开发模式（保留注释与排版）：
./build-css.sh --dev
```

`build-css.sh` 仅依赖 `cat` 与 `awk`，无需 Node.js，兼容 OpenWrt buildbot 与 Linux/macOS/Git Bash 环境。

### 3. 在路由器中启用

1. 安装生成的 `.ipk`（OpenWrt 24.10.3+）或 `.apk`（OpenWrt 25.12+）包。
2. 打开 **系统 → 系统 → 语言和界面**。
3. 将 **主题** 切换为 **OpenStrap** 并点击 **保存并应用**。

## 目录结构 / Structure

- `styles/02-tokens.css`：设计变量、圆角、毛玻璃与环境光晕 Token
- `styles/03-palettes.css`：`openstrap`（默认深/浅）、`footstrap`、`hicontrast`、`bootstrap`、`2020`、`forum` 调色板
- `styles/theme/18-openstrap-glass.css`：毛玻璃卡片、环境光晕、侧边栏胶囊导航、底部实时状态组件、顶部栏、移动端悬浮 Dock 与控件重塑
- `ucode/template/themes/openstrap/`：`head.ut`、`header.ut`、`footer.ut`、`sysauth.ut` 模板
- `htdocs/luci-static/resources/`：`os-*.js`、`menu-openstrap.js`、`view/openstrap/appearance.js`
- `htdocs/luci-static/openstrap/`：`logo.svg`、`logo_48.png`、`app-icon-192.png`、`manifest.json`
- `po/zh_Hans/openstrap.po`：简体中文翻译
- `docs/preview.html`：独立交互预览页面

## 致谢与许可 / Credits & License

本项目基于 [VizzleTF/luci-theme-footstrap](https://github.com/VizzleTF/luci-theme-footstrap) 进行视觉与交互重构，并遵循相同的 [Apache License 2.0](LICENSE)。

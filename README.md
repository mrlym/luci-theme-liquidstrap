# luci-theme-liquidstrap

面向 OpenWrt 24.10.3+ / 25.12+ 的深色毛玻璃 LuCI 主题，基于 [luci-theme-footstrap](https://github.com/VizzleTF/luci-theme-footstrap) 重构设计。

A frosted dark glassmorphism LuCI theme for OpenWrt 24.10.3+ / 25.12+, redesigned on top of [VizzleTF/luci-theme-footstrap](https://github.com/VizzleTF/luci-theme-footstrap).

<p align="center">
  <img src="assets/preview-desktop.png" width="48%" alt="Liquidstrap Dark Desktop Preview">
  <img src="assets/preview-desktop-light.png" width="48%" alt="Liquidstrap Light Desktop Preview">
</p>
<p align="center">
  <img src="assets/preview-settings.png" width="48%" alt="Liquidstrap Settings & Badges Preview">
  <img src="assets/preview-mobile.png" width="22%" alt="Liquidstrap Dark Mobile Preview">
  <img src="assets/preview-mobile-light.png" width="22%" alt="Liquidstrap Light Mobile Preview">
</p>

## 设计亮点 / Design Highlights

- **Apple iOS Liquid Glass 液态玻璃架构**：遵循 [`dickwu/apple-design-skill`](https://github.com/dickwu/apple-design-skill) 的双层材质规范——内容层采用纯净的 Apple 分组表面（浅色 `#f2f2f7` / `#ffffff`，深色 OLED `#000000` / `#1c1c1e`），同心圆角（`22 / 14 / 10 / pill`）与 `0.5px` 发丝分隔线；功能浮层（侧边栏、顶部悬浮工具栏、移动端底部胶囊栏、弹窗、菜单与登录卡片）采用真正的 **Regular Liquid Glass**（`blur(24px) saturate(180%)`、中性半透明底色、顶边高光边沿与滚动边缘渐隐），并完整支持 `prefers-reduced-transparency`、`prefers-contrast` 与 `prefers-reduced-motion` 无障碍回退。
- **多套可选调色板**：默认 `Liquid Glass`，同时保留 `Open-Box`（深板岩灰 + 翡翠绿毛玻璃）、`Footstrap`、`Hi-Contrast`、`Bootstrap`、`OpenWrt 2020`、`Forum` 供在 **系统 → Liquidstrap** 中一键切换。
- **自动多语言切换（开箱即用简体中文）**：完整补齐 `po/zh_Hans/liquidstrap.po`（109 条词条），同时内置轻量 `os-i18n.js` 回退层——即使只安装了主包 `luci-theme-liquidstrap.{ipk,apk}`，**系统 → Liquidstrap** 设置页、搜索弹窗与侧边栏状态组件也会自动跟随 LuCI 语言在中英文之间切换（已安装 `.lmo` 语言包时优先使用 `.lmo`）。
- **桌面端左侧毛玻璃侧边栏**：固定左侧半透明侧栏、几何立方体品牌标识、胶囊型导航项（选中项使用标志性磨砂蓝紫胶囊）、底部实时系统负载/内存条小组件与圆形快捷操作按钮（明暗切换 / 搜索 / 退出），并支持折叠为图标栏（Rail）。
- **桌面端顶部状态栏**：精简通透的粘性顶部栏，显示当前页面标题、路由器主机名与主题设置快捷入口。
- **移动端悬浮底部胶囊导航栏（Floating Bottom Glass Dock）**：手机端底部居中悬浮磨砂胶囊 Dock，图标+短标签堆叠布局；点击含子菜单的栏目会平滑弹出磨砂底部菜单抽屉，单手操作友好。
- **标志性控件**：翡翠绿激活态开关（`#1dd193` + 纯白大圆滑块）、胶囊分段选择器、发光渐变进度条、等宽对齐数值（`tabular-nums`）、透明磨砂实时图表容器与居中的毛玻璃登录页。
- **完全独立可共存**：全部包名、配置、模板、CSS Token（`--os-*`）、Class（`.os-*`）与 JS 模块（`os-*.js`）均独立命名，可与 `luci-theme-footstrap` 同时安装互不冲突。
- **完整外观自定义**：在 **系统 → Liquidstrap** 中可实时切换明暗模式、6 套调色板（含默认 `Liquidstrap` 及原版 `Footstrap`、`Hi-Contrast`、`Bootstrap`、`OpenWrt 2020`、`Forum`）、强调色、布局（侧边栏 / 顶部栏）、紧凑度、圆角、壁纸与透明度，并支持保存为路由器全局默认。
- **WCAG AA 对比度验证**：`liquidstrap` 深浅两套默认调色板的前景/背景与按钮反色对比度全部达到 4.5:1 以上。

## 交互预览 / Preview

在浏览器中直接打开 [`docs/preview.html`](docs/preview.html) 即可预览基于真实 `cascade.css` 渲染的桌面端与移动端界面（需先运行 `./build-css.sh` 生成 `cascade.css`）。

## 构建与安装 / Build & Install

### 1. 在 OpenWrt SDK / 源码树中编译

```sh
git clone https://github.com/mrlym/luci-theme-liquidstrap.git package/luci-theme-liquidstrap
make package/luci-theme-liquidstrap/compile V=s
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
3. 将 **主题** 切换为 **Liquidstrap** 并点击 **保存并应用**。

## 目录结构 / Structure

- `styles/02-tokens.css`：设计变量、圆角、毛玻璃与环境光晕 Token
- `styles/03-palettes.css`：`liquidstrap`（默认深/浅）、`footstrap`、`hicontrast`、`bootstrap`、`2020`、`forum` 调色板
- `styles/theme/18-liquidstrap-glass.css`：毛玻璃卡片、环境光晕、侧边栏胶囊导航、底部实时状态组件、顶部栏、移动端悬浮 Dock 与控件重塑
- `ucode/template/themes/liquidstrap/`：`head.ut`、`header.ut`、`footer.ut`、`sysauth.ut` 模板
- `htdocs/luci-static/resources/`：`os-*.js`、`menu-liquidstrap.js`、`view/liquidstrap/appearance.js`
- `htdocs/luci-static/liquidstrap/`：`logo.svg`、`logo_48.png`、`app-icon-192.png`、`manifest.json`
- `po/zh_Hans/liquidstrap.po`：简体中文翻译
- `docs/preview.html`：独立交互预览页面

## 致谢与许可 / Credits & License

本项目基于 [VizzleTF/luci-theme-footstrap](https://github.com/VizzleTF/luci-theme-footstrap) 进行视觉与交互重构，并遵循相同的 [Apache License 2.0](LICENSE)。

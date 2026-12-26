'use strict';
'require baseclass';

/* Automatic built-in i18n fallback for Liquidstrap.
 *
 * OpenWrt's luci.mk packages po/*.po separately as luci-i18n-liquidstrap-<lang>.
 * When a user installs only luci-theme-liquidstrap.{ipk,apk} without the matching
 * i18n package, LuCI's global _() returns the English msgid verbatim.
 * This helper always defers to LuCI's _() first (so any installed .lmo pack wins)
 * and only supplies Simplified Chinese when <html lang> is zh-cn / zh-hans / zh. */

const ZH_CN = {
	'Load': '负载',
	'Memory': '内存',
	'Free': '空闲',
	'Toggle theme': '切换明暗主题',
	'Quick navigation': '快捷导航',
	'More': '更多',
	'Accent': '强调色',
	'Acrylic': '亚克力',
	'As in file': '保留原色',
	'Auto': '自动',
	'Bottom': '底部',
	'Auto-collapse': '自动折叠',
	'Background': '背景',
	'Barely visible %s': '几乎不可见 %s',
	'Blur': '模糊度',
	'Borders': '边框',
	'Card opacity': '卡片不透明度',
	'Cards': '卡片',
	'Choose SVG': '选择 SVG',
	'Choose image': '选择图片',
	'Cleaned before upload: removed %d unsafe element(s) and %d external reference(s).': '上传前已清理：移除了 %d 个不安全元素和 %d 个外部引用。',
	'Colour scheme': '配色方案',
	'Colours': '颜色',
	'Colours the page so you can tell routers apart.': '为页面底色着色，方便区分多台路由器。',
	'Compact': '紧凑',
	'Confirm reset': '确认重置',
	'Content width': '内容宽度',
	'Contrast %s:1 (WCAG AA wants %s:1 here)': '对比度 %s:1（WCAG AA 建议此处达到 %s:1）',
	'Controls': '控件',
	'Could not process the image.': '无法处理该图片。',
	'Could not save to the router. Reload the page and try again.': '无法保存到路由器，请刷新页面后重试。',
	'Danger': '危险',
	'Dark': '深色',
	'Density': '密度',
	'Dim': '遮罩浓度',
	'File': '图片文件',
	'Flat': '纯平',
	'Liquidstrap needs OpenWrt 24.10.3 or newer.': 'Liquidstrap 需要 OpenWrt 24.10.3 或更新版本。',
	'Liquidstrap theme settings apply at once and are stored permanently in this browser.': 'Liquidstrap 主题设置会立即生效，并永久保存在当前浏览器中。',
	'Frosted': '毛玻璃',
	'Good': '正常',
	'Hard to read %s — large text only': '不易阅读 %s —— 仅适合大号文字',
	'Interface': '界面',
	'Keep open': '保持展开',
	'Large': '宽松',
	'Layout': '布局',
	'Light': '浅色',
	'Material': '材质',
	'Menu opacity': '菜单不透明度',
	'Mobile navigation': '移动端导航',
	'Mode': '模式',
	'No pages found': '未找到页面',
	'Normal': '默认',
	'Off': '关闭',
	'On click': '点击展开',
	'On hover': '悬停展开',
	'Open submenus': '子菜单展开方式',
	'Pages': '页面',
	'Palette': '调色板',
	'Pattern': '平铺纹理',
	'Please choose an SVG file.': '请选择 SVG 文件。',
	'Please choose an image file.': '请选择图片文件。',
	'Recently visited': '最近访问',
	'Remove': '移除',
	'Reset to built-in': '恢复内置默认',
	'Reset to built-in — go back to the look the theme ships with.': '恢复内置默认 —— 还原为主题出厂自带的外观。',
	'Reset to router': '恢复路由器默认',
	'Reset to router — drop this browser\'s changes and follow the router.': '恢复路由器默认 —— 清除当前浏览器修改，跟随路由器配置。',
	'Rounding': '圆角',
	'Save to router': '保存到路由器',
	'Save to router — store this look on the router. Browsers with a look of their own keep it.': '保存到路由器 —— 将当前外观设为路由器默认；已单独自定义的浏览器保持不变。',
	'Saved to router': '已保存到路由器',
	'Saving': '保存与重置',
	'Scale': '缩放',
	'Search pages': '搜索页面',
	'Search pages…': '搜索页面…',
	'Sidebar': '侧边栏',
	'Sidebar and bar': '侧边栏与顶栏',
	'Start typing to find a page': '输入关键词以查找页面',
	'Strength': '强度',
	'Submenus': '子菜单',
	'Surfaces': '表面',
	'Text size': '文字大小',
	'That SVG had nothing left once the unsafe parts were removed.': '移除不安全内容后，该 SVG 已无有效图形。',
	'That file could not be read.': '无法读取该文件。',
	'That file is not a readable image.': '该文件不是可读取的图片。',
	'That file is not an SVG image.': '该文件不是有效的 SVG 图片。',
	'That file is too large.': '文件过大。',
	'That image is too large.': '图片过大。',
	'The router refused to delete the file (ubus status %d).': '路由器拒绝删除该文件（ubus 状态码 %d）。',
	'The system asks for less transparency (on Windows: Transparency effects), so the router\'s opacity is not used here. Set it in this browser to turn the glass on anyway.': '系统已关闭透明效果（Windows 设置中的“透明效果”），因此忽略路由器端的不透明度设置。你仍可在此浏览器手动调整以开启毛玻璃效果。',
	'The system asks for more contrast, so surfaces stay solid.': '系统要求高对比度，因此界面表面保持不透明。',
	'Theme': '主题',
	'This browser is not storing preferences (site data is blocked), so a change here lasts until you reload. Saving to the router still works and applies to every browser.': '当前浏览器禁用了本地存储，这里的更改仅在刷新前有效；保存到路由器仍可生效并应用到所有浏览器。',
	'This theme is not translated on this router yet.': '当前路由器尚未安装此主题的语言包。',
	'Tint': '底色色调',
	'Tint strength': '色调强度',
	'Too faint to read %s': '颜色过浅无法阅读 %s',
	'Top': '顶部栏',
	'Top bar': '顶部',
	'Transparency': '透明度',
	'Upload failed.': '上传失败。',
	'Uploading…': '正在上传…',
	'Use the palette\'s': '恢复调色板',
	'Wallpaper': '壁纸',
	'Warning': '警告',
	'Your own surface colours on the Colours tab override the palette.': '你在「颜色」标签页自定义的表面颜色会覆盖当前调色板。',
	'in the sidebar': '在侧边栏中',
	'on a card': '在卡片上',
	'on a control': '在控件上',
	'on the canvas': '在画布上',
	'the uploaded file could not be removed either; it is still on the router.': '已上传的文件也无法删除，仍保留在路由器上。'
};

function currentLang() {
	const raw = (document.documentElement.getAttribute('lang') || (window.L && L.env && L.env.lang) || '').toLowerCase().replace(/_/g, '-');
	return raw;
}

function isZhHans() {
	const lang = currentLang();
	return lang === 'zh-cn' || lang === 'zh-hans' || lang === 'zh' || lang.startsWith('zh-hans');
}

function tr(msgid, ctx) {
	const native = (typeof window._ === 'function')
		? (ctx !== undefined ? window._(msgid, ctx) : window._(msgid))
		: msgid;
	if (native !== msgid) return native;
	if (isZhHans() && Object.prototype.hasOwnProperty.call(ZH_CN, msgid))
		return ZH_CN[msgid];
	return native;
}

return baseclass.extend({
	tr,
	isZhHans
});

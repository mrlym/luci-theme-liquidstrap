'use strict';
'require baseclass';

/* Must stay in this file: Makefile and dev-sync.sh stamp it by name. */
const OS_VERSION = '1.0.0-dev';

function isReal() { return ((/^\d+\.\d+/).test(OS_VERSION)) && !((/-dev$/).test(OS_VERSION)); }

return baseclass.extend({
	REPO_URL: 'https://github.com/mrlym/luci-theme-openstrap',
	label: () => (isReal() ? ('OpenStrap v' + OS_VERSION) : 'OpenStrap v1.0.0')
});

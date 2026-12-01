// ==UserScript==
// @name        Portainer Navigation Scrollup
// @namespace   portainer-navigation-scrollup
// @version     1.0.0
// @description Scroll Portainer to the top after internal navigation.
// @match       http://*/*
// @match       https://*/*
// @copyright   Copyright © 2026 Peter Mugane - https://raw.githubusercontent.com/Mugane/tampermonkey/main/LICENSE
// @homepage    https://github.com/Mugane/tampermonkey
// @run-at      document-idle
// @grant       none
// ==/UserScript==

(() => {
    'use strict';
    function resetScroll() {
        window.scrollTo(0, 0);
        if (document.scrollingElement) document.scrollingElement.scrollTop = 0;
        document.documentElement.scrollTop = 0;
        if (document.body) document.body.scrollTop = 0;
    }
    window.addEventListener('hashchange', resetScroll);
    window.addEventListener('popstate', resetScroll);
})();

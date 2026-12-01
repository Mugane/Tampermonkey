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
    const delays = [0, 60, 180, 400, 800, 1300];
    function resetScroll() {
        window.scrollTo(0, 0);
        if (document.scrollingElement) document.scrollingElement.scrollTop = 0;
        document.documentElement.scrollTop = 0;
        if (document.body) document.body.scrollTop = 0;
    }
    function scheduleReset() {
        delays.forEach(delay => setTimeout(resetScroll, delay));
    }
    window.addEventListener('hashchange', scheduleReset);
    window.addEventListener('popstate', scheduleReset);
})();

'use strict';

/**
 * sidebar_cleaner.js — ניקוי ממשק דף הצפייה.
 *
 * מסתיר:
 *  - #secondary  — עמודת ה"הבא בתור" + ממליצות צד ימין
 *  - #related    — רשימת המומלצים שמתחת לנגן במובייל/ברוחב מסוים
 *
 * ה-CSS ב-overrides.css מטפל בזה מיידית (לפני רינדור).
 * הפונקציה כאן מספקת שכבת גיבוי דינמית למקרים שה-CSS לא "תפס".
 */

window.YSM_SidebarCleaner = (() => {
  const { selectors } = window.YSM_CONFIG;

  function hideSidebar() {
    const isWatchPage = window.location.pathname === '/watch';
    if (!isWatchPage) return;

    document.querySelectorAll(selectors.sidebar).forEach(el => {
      el.style.setProperty('display', 'none', 'important');
    });
  }

  return { hideSidebar };
})();

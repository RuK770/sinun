'use strict';

/**
 * main.js — אתחול ותיאום.
 *
 * YouTube היא SPA שטוענת תוכן אסינכרונית.
 * המנגנון כאן:
 *  1. ריצה ראשונה מיידית עם טעינת הדף.
 *  2. MutationObserver על ה-body — כל שינוי DOM מפעיל סריקה.
 *  3. האזנה ל-yt-navigate-finish (אירוע YouTube פנימי) לזיהוי ניווט SPA.
 */

(function init() {
  // תיקון #2 — guard לפני destructure: אם סקריפט תלות נכשל בטעינה, התוסף לא יקרוס
  if (!window.YSM_ShortsConverter || !window.YSM_ContentFilter || !window.YSM_SidebarCleaner) {
    console.warn('[YSM] dependency scripts missing — extension disabled');
    return;
  }

  const { redirectIfShorts, hideShortsUI } = window.YSM_ShortsConverter;
  const { hideBlockedItems, checkThisVideo, checkSearchQuery } = window.YSM_ContentFilter;
  const { hideSidebar }                    = window.YSM_SidebarCleaner;

  // תיקון #4 — ללא redirectIfShorts: ה-observer מפעיל DOM cleanup בלבד (לא ניווט)
  // runAll- פועל כאשר הוא, גם בטעינה ראשונית וגם דרך ה-observer, אך לא מפעיל את redirectIfShorts שמוביל לניווט חוזר
  function runAll() {
  
    hideBlockedItems();
  }

  // ניווט: redirect + cleanup — נקרא רק על אירועי ניווט, לא מה-observer
  function runOnNavigate() {
    redirectIfShorts();
    checkSearchQuery();
    checkThisVideo(() => window.location.href = 'https://www.youtube.com/results?search_query=');
    hideShortsUI();
    hideSidebar();
    runAll();
  }

  runOnNavigate();
  document.addEventListener('DOMContentLoaded', runOnNavigate);
  document.addEventListener('yt-navigate-finish', runOnNavigate);

  // תיקון #10 — debounce 150ms: מונע עשרות querySelectorAll בגלילה רציפה
  let debounceTimer = null;
  const observer = new MutationObserver((mutations) => {
    const hasNewNodes = mutations.some(m => m.addedNodes.length > 0);
    if (!hasNewNodes) return;
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(runAll, 150);
  });

  function startObserver() {
    if (document.body) {
      observer.observe(document.body, { childList: true, subtree: true });
    } else {
      document.addEventListener('DOMContentLoaded', () =>
        observer.observe(document.body, { childList: true, subtree: true })
      );
    }
  }

  startObserver();
})();

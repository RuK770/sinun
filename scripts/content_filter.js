'use strict';

/**
 * content_filter.js — סינון טקסטואלי.
 *
 * סורק כותרות של פריטי וידאו ומסתיר כל פריט שמכיל מילת מפתח חסומה.
 * רץ גם בטעינה ראשונה וגם דרך MutationObserver (YouTube טוענת תוכן דינמית).
 */

window.YSM_ContentFilter = (() => {
  const { blockedKeywords, selectors } = window.YSM_CONFIG;

  // תיקון #1 — גבולות מילה Unicode (כולל עברית) למניעת false positives
  // (?<!\p{L}) ו-(?!\p{L}) מבטיחות שהמילה לא חלק ממילה ארוכה יותר
  // escaped מבטיח טיפול נכון במילות מפתח עם תווים מיוחדים (למשל "C++")
  const escaped = blockedKeywords.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  // pattern הוא RegExp שמחפש כל אחת מהמילים החסומות כטקסט עצמאי, לא כחלק ממילה אחרת
  const pattern = new RegExp(
    '(?<!\\p{L})(?:' + escaped.join('|') + ')(?!\\p{L})',
    'iu'
  );

  function isBlocked(text) {
    return pattern.test(text);
  }

  function hideBlockedItems(root = document) {
    const items = root.querySelectorAll(selectors.videoItem);
    items.forEach(item => {
      if (item.dataset.ysmChecked) return;

      const titleEl = item.querySelector(selectors.videoTitle);
      const titleText = titleEl?.textContent?.trim() ?? '';

      // תיקון #3 — אם הכותרת עדיין ריקה (טעינה אסינכרונית), אל תחתום — נבדוק שוב בפעם הבאה
      if (!titleText) return;

      item.dataset.ysmChecked = '1';

      if (isBlocked(titleText)) {
        item.style.display = 'none';
        item.dataset.ysmBlocked = '1';
      }
    });
  }

  function checkThisVideo(redirectToSearch) {
    if (!window.location.pathname.startsWith('/watch')) return;
    const item = document.querySelector(window.YSM_CONFIG.selectors.thisVideo);
    if (!item) return;
    //const titleEl = item.querySelector(selectors.videoTitle);
    //const titleText = titleEl?.textContent?.trim() ?? '';
    const titleText = document.title.trim();

    if (!titleText) return;

    item.dataset.ysmChecked = '1';

    if (isBlocked(titleText)) {
      redirectToSearch();
    }
  }

  // בדיקת שאילתת חיפוש — אם המשתמש חיפש מילה חסומה, מחזיר לחיפוש ריק
  function checkSearchQuery() {
    if (window.location.pathname !== '/results') return;
    const params = new URLSearchParams(window.location.search);
    const query = params.get('search_query') ?? '';
    if (!query) return;
    if (isBlocked(query)) {
      window.location.href = 'https://www.youtube.com/results?search_query=';
    }
  }

  // חשיפת פונקציות ל-main.js
  return { hideBlockedItems, checkThisVideo, checkSearchQuery };
})();

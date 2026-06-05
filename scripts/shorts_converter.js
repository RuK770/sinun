'use strict';

/**
 * shorts_converter.js — נטרול ממשק השורטס.
 *
 * שני שלבים:
 *
 * א. ניתוב URL: אם הדפדפן הגיע ל-/shorts/<id> (למשל מקישור ישיר),
 *    ה-background.js מטפל בזה. הסקריפט הזה מתמקד ב-SPA.
 *
 * ב. הסתרת כניסות שורטס בפיד:
 *    - "מדף השורטס" (ytd-rich-shelf-renderer[is-shorts])
 *    - פריטים בודדים (ytd-reel-item-renderer)
 *    - כפתור "Shorts" בסרגל הניווט השמאלי
 *
 * ג. אם ה-URL הנוכחי הוא /shorts/... (ייתכן שה-SPA ניווטה לשם לפני
 *    שה-background קיבל את האירוע), מנתבים מקומית.
 */

window.YSM_ShortsConverter = (() => {
  const { selectors } = window.YSM_CONFIG;

  function redirectIfShorts() {
    const match = window.location.pathname.match(/^\/shorts\/([a-zA-Z0-9_-]+)/);
    if (match) {
      window.location.replace(`https://www.youtube.com/watch?v=${match[1]}`);
    }
  }

  function hideShortsUI(root = document) {
    // מדפי שורטס בפיד
    root.querySelectorAll(selectors.shortsShelf).forEach(el => {
      el.style.setProperty('display', 'none', 'important');
    });

    // פריטים בודדים (ytd-reel-item-renderer)
    root.querySelectorAll(selectors.shortsItem).forEach(el => {
      el.style.setProperty('display', 'none', 'important');
    });

    // כפתור "Shorts" בניווט הצד — תיקון #8: selector מכוון ישירות לרנדרר, ללא closest()
    root.querySelectorAll(selectors.shortsPivot).forEach(el => {
      el.style.setProperty('display', 'none', 'important');
    });
  }

  return { redirectIfShorts, hideShortsUI };
})();

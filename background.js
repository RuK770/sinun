'use strict';

// מניעת redirect כפול: שומר זמן redirect אחרון לכל טאב (תיקון #5 + #6)
const redirectCooldown = new Map();

function handleNavigation(details) {
  if (details.frameId !== 0) return;

  // cooldown של שנייה — מונע שני redirects לאותו טאב מאותו ניווט (תיקון #6)
  // במקרה של ניווט מהיר מאוד (כמו לחיצה על קישור בתוך Shorts), יתכן שהניווט הבא יגיע לפני שהטאב יספיק להתעדכן עם ה-URL החדש, ולכן נבדוק את ה-URL רק אחרי שנעבור את ה-cooldown. זה מונע גם לולאות redirect במקרה של בעיות אחרות.
  const now = Date.now();
  if (now - (redirectCooldown.get(details.tabId) ?? 0) < 1000) return;

  let url;
  try {
    url = new URL(details.url);
  } catch {
    return;
  }

  // דף הבית → חיפוש ריק
  if (url.pathname === '/') {
    redirectCooldown.set(details.tabId, now);
    chrome.tabs.update(details.tabId, {
      url: 'https://www.youtube.com/results?search_query='
    }).catch(() => {}); // תיקון #7 — טאב שנסגר לפני הביצוע
    return;
  }

  // שורטס → צפייה רגילה
  const shortsMatch = url.pathname.match(/^\/shorts\/([a-zA-Z0-9_-]+)/);
  if (shortsMatch) {
    redirectCooldown.set(details.tabId, now);
    chrome.tabs.update(details.tabId, {
      url: `https://www.youtube.com/watch?v=${shortsMatch[1]}`
    }).catch(() => {}); // תיקון #7
  }
}

// ניקוי הטבלה כשטאב נסגר
chrome.tabs.onRemoved.addListener(tabId => redirectCooldown.delete(tabId));

const YT_FILTER = { url: [{ hostEquals: 'www.youtube.com' }] };

// טעינה ראשונה / רענון
chrome.webNavigation.onCommitted.addListener(handleNavigation, YT_FILTER);

// ניווט פנימי (SPA — pushState / replaceState)
chrome.webNavigation.onHistoryStateUpdated.addListener(handleNavigation, YT_FILTER);

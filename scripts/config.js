'use strict';

/**
 * config.js — קובץ הגדרות מרכזי.
 * כל שאר הסקריפטים קוראים מ-window.YSM_CONFIG.
 */

window.YSM_CONFIG = {

  // --- סינון תוכן ---
  blockedKeywords: [
    // אנגלית — אלימות
    'kill', 'killing', 'killed', 'murder', 'murders', 'murderer',
    'fight', 'fighting', 'punch', 'punching', 'beat up', 'beating',
    'attack', 'attacked', 'assault', 'violence', 'violent',
    'blood', 'bloody', 'gore', 'gory', 'brutal', 'brutality',
    'weapon', 'weapons', 'gun', 'guns', 'shoot', 'shooting', 'shot',
    'knife', 'stab', 'stabbing', 'bomb', 'bombing', 'explosion',
    'death', 'dead', 'die', 'dying', 'massacre', 'slaughter',
    'war', 'combat', 'execute', 'execution', 'torture',
    // עברית — אלימות
    'הריגה', 'רצח', 'רוצח', 'קטל', 'אלימות', 'אלים',
    'תקיפה', 'תקף', 'מכות', 'קרב', 'קרב יד', 'נשק',
    'דם', 'ירי', 'ירה', 'דקירה', 'דקר', 'סכין',
    'פצצה', 'פיצוץ', 'מוות', 'מת', 'טבח', 'שחיטה',
    'מלחמה', 'עינויים', 'הוצאה להורג'
  ],

  // --- סלקטורים של אלמנטים לניטרול ---
  selectors: {
    // שורטס בפיד
    shortsShelf:    'ytd-rich-shelf-renderer[is-shorts], ytd-reel-shelf-renderer',
    shortsItem:     'ytd-reel-item-renderer, ytd-shorts',
    // תיקון #8 — כולל ytd-mini-guide-entry-renderer; selector ישיר על הרנדרר (לא על ה-anchor)
    shortsPivot:    'ytd-guide-entry-renderer:has(a[href="/shorts"]), ytd-mini-guide-entry-renderer:has(a[href="/shorts"])',

    // סרגל צד בדף צפייה
    sidebar:        '#secondary, #related',

    // פריטי וידאו בפיד/תוצאות
    videoItem:      [
      'ytd-video-renderer',
      'ytd-compact-video-renderer',
      'ytd-grid-video-renderer',
      'ytd-rich-item-renderer',
      'ytd-search-pyv-renderer'
    ].join(', '),

    // טקסט הכותרת בתוך פריט
    // תיקון #9 — הסרנו '#title' שמתאים לאלמנטים לא-רלוונטיים בתוך הכרטיס
    videoTitle:     '#video-title, h1, h3 a',
    thisVideo: "#container"
  }
};

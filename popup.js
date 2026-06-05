'use strict';
// popup.js — ממשק הפופ-אפ. כרגע מציג סטטוס קריאה בלבד.
// הרחבה עתידית: שדה סיסמה להפעלת ממשק ניהול הורה.
document.querySelectorAll('.badge').forEach(b => {
  b.textContent = 'פעיל';
});

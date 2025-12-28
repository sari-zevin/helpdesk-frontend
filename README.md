# 🎫 Helpdesk Ticketing System - React Frontend

מערכת ניהול טיקטים מתקדמת המאפשרת ללקוחות לפתוח פניות, למזכירים לטפל בהן ולמנהלים לנהל את כל המערכת.

## 📋 תוכן עניינים

- [תיאור הפרויקט](#תיאור-הפרויקט)
- [טכנולוגיות](#טכנולוגיות)
- [דרישות מוקדמות](#דרישות-מוקדמות)
- [התקנה והרצה](#התקנה-והרצה)
- [משתמשים לדוגמה](#משתמשים-לדוגמה)
- [מבנה הפרויקט](#מבנה-הפרויקט)
- [תכונות מרכזיות](#תכונות-מרכזיות)
- [תפקידים והרשאות](#תפקידים-והרשאות)
- [API](#api)
- [עיצוב ו-Styling](#עיצוב-ו-styling)

---

## 🎯 תיאור הפרויקט

מערכת Helpdesk מלאה המאפשרת:
- 👥 **ללקוחות** - פתיחת טיקטים, צפייה בטיקטים שלהם, הוספת תגובות
- 🛠️ **למזכירים** - צפייה בטיקטים המוקצים אליהם, עדכון סטטוסים, הוספת תגובות
- 👑 **למנהלים** - ניהול מלא של המערכת, הקצאת טיקטים, ניהול משתמשים, סטטוסים ועדיפויות

---

## 🛠️ טכנולוגיות

### ספריות עיקריות:
- **React 18** - ספריית UI
- **React Router DOM v6** - ניתוב (Routing)
- **React Hook Form** - ניהול טפסים
- **Yup** - ולידציה (Validation)
- **Context API** - ניהול State גלובלי

### ספריות נוספות:
- **Create React App** - סביבת פיתוח
- **CSS Modules** - עיצוב

---

## ✅ דרישות מוקדמות

לפני שמתחילים, ודא שמותקן:

- **Node.js** (גרסה 14 ומעלה) - [הורד כאן](https://nodejs.org/)
- **npm** (מגיע עם Node.js)
- **Backend API** - הפרויקט מצריך שרת Backend שרץ על `http://localhost:4000`

---

## 🚀 התקנה והרצה

### 1. שכפול הפרויקט
```bash
git clone <repository-url>
cd contact-manager
```

### 2. התקנת תלויות
```bash
npm install
```

### 3. הרצת השרת Backend

**בטרמינל נפרד:**
```bash
cd ../helpdesk-api
npm run dev
```

השרת אמור לרוץ על: `http://localhost:4000`

### 4. הרצת אפליקציית React
```bash
npm start
```

האפליקציה תיפתח אוטומטית בדפדפן: `http://localhost:3000`

---

## 👤 משתמשים לדוגמה

לאחר הפעלת השרת, ניתן להתחבר עם משתמשי הדוגמה הבאים:

| תפקיד | אימייל | סיסמה |
|------|--------|-------|
| 👑 **מנהל** | `admin@example.com` | `password` |
| 🛠️ **מזכיר** | `agent@example.com` | `password` |
| 👥 **לקוח** | `customer@example.com` | `password` |

---

## 📁 מבנה הפרויקט
```
contact-manager/
├── public/                 # קבצים סטטיים
├── src/
│   ├── components/         # קומפוננטות שימושיות
│   │   ├── Navbar.jsx
│   │   ├── PrivateRoute.jsx
│   │   ├── TicketCard.jsx
│   │   ├── CommentList.jsx
│   │   └── CommentForm.jsx
│   │
│   ├── pages/              # דפים ראשיים
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   ├── TicketList.jsx
│   │   ├── TicketDetails.jsx
│   │   ├── CreateTicket.jsx
│   │   ├── UserManagement.jsx
│   │   ├── StatusManagement.jsx
│   │   ├── PriorityManagement.jsx
│   │   └── NotFound.jsx
│   │
│   ├── context/            # Context API
│   │   └── AuthContext.jsx
│   │
│   ├── services/           # שירותי API
│   │   └── api.js
│   │
│   ├── router.jsx          # הגדרת Routes
│   ├── App.js
│   ├── App.css             # סגנונות גלובליים
│   └── index.js
│
├── package.json
└── README.md
```

---

## ✨ תכונות מרכזיות

### 🔐 אימות והרשאות
- התחברות מאובטחת עם JWT tokens
- שמירת Session ב-localStorage
- ניתוב מוגן (Protected Routes)
- תפקידים: Customer, Agent, Admin

### 📋 ניהול טיקטים
- יצירת טיקטים עם נושא, תיאור ועדיפות
- עדכון סטטוס ועדיפות
- הקצאת טיקטים למזכירים
- מחיקת טיקטים (מנהלים בלבד)
- סינון טיקטים לפי תפקיד

### 💬 מערכת תגובות
- הוספת תגובות לטיקטים
- צפייה בכל התגובות
- תצוגה של מחבר התגובה ותאריך

### 👥 ניהול משתמשים (מנהלים בלבד)
- הצגת רשימת משתמשים
- יצירת משתמשים חדשים
- הגדרת תפקידים

### ⚙️ ניהול מערכת (מנהלים בלבד)
- יצירת סטטוסים חדשים
- יצירת עדיפויות חדשות
- ניהול אפשרויות המערכת

---

## 🔑 תפקידים והרשאות

### 👥 Customer (לקוח)
✅ צפייה בטיקטים שפתח  
✅ יצירת טיקטים חדשים  
✅ הוספת תגובות לטיקטים שלו  
❌ עריכת/מחיקת טיקטים  
❌ צפייה בטיקטים של אחרים  

### 🛠️ Agent (מזכיר)
✅ צפייה בטיקטים המוקצים אליו  
✅ עדכון סטטוס טיקטים  
✅ הוספת תגובות  
❌ מחיקת טיקטים  
❌ ניהול משתמשים  

### 👑 Admin (מנהל)
✅ צפייה בכל הטיקטים  
✅ עריכה ומחיקת טיקטים  
✅ הקצאת טיקטים למזכירים  
✅ ניהול משתמשים  
✅ ניהול סטטוסים ועדיפויות  

---

## 🌐 API

הפרויקט מתקשר עם Backend API בכתובת: `http://localhost:4000`

### נקודות קצה עיקריות (Endpoints):

#### 🔐 Authentication
```
POST   /auth/login       - התחברות
POST   /auth/register    - הרשמה
```

#### 📋 Tickets
```
GET    /tickets          - קבלת רשימת טיקטים
GET    /tickets/:id      - קבלת טיקט ספציפי
POST   /tickets          - יצירת טיקט חדש
PATCH  /tickets/:id      - עדכון טיקט
DELETE /tickets/:id      - מחיקת טיקט
```

#### 💬 Comments
```
GET    /tickets/:id/comments     - קבלת תגובות
POST   /tickets/:id/comments     - הוספת תגובה
```

#### 👥 Users (Admin only)
```
GET    /users            - קבלת רשימת משתמשים
POST   /users            - יצירת משתמש חדש
```

#### ⚙️ System (Admin only)
```
GET    /statuses         - קבלת סטטוסים
POST   /statuses         - יצירת סטטוס חדש
GET    /priorities       - קבלת עדיפויות
POST   /priorities       - יצירת עדיפות חדשה
```

**כל הבקשות (מלבד login/register) דורשות JWT token:**
```javascript
headers: {
  'Authorization': 'Bearer <token>'
}
```

---

## 🎨 עיצוב ו-Styling

### CSS Variables
הפרויקט משתמש ב-CSS Variables למניעת חזרתיות:
```css
:root {
  --bg-card: #2d2d2d;
  --text-light: #e0e0e0;
  --gray: #999;
  --red: #dc3545;
}
```

### קלאסים מרכזיים
- `.ticket-card` - כרטיס טיקט
- `.status-badge` - תגית סטטוס/עדיפות
  - `.status-badge.open` - סטטוס פתוח (ירוק)
  - `.status-badge.closed` - סטטוס סגור (אדום)
  - `.status-badge.high` - עדיפות גבוהה (אדום)
  - `.status-badge.medium` - עדיפות בינונית (צהוב)
  - `.status-badge.low` - עדיפות נמוכה (ירוק)
- `.form-control` - שדות טופס
- `.btn-primary` - כפתור ראשי
- `.btn-secondary` - כפתור משני

---

## 📝 Scripts זמינים

### `npm start`
מריץ את האפליקציה במצב פיתוח  
פותח את הדפדפן ב-`http://localhost:3000`  
הדף מתרענן אוטומטית עם שינויים

### `npm test`
מריץ בדיקות (Tests) במצב Watch

### `npm run build`
בונה את האפליקציה לייצור (Production)  
יוצר תיקיית `build/` מוכנה לפריסה

### `npm run eject`
⚠️ **פעולה בלתי הפיכה!** מוציאה את כל ההגדרות לשליטה מלאה

---

## 🔧 Troubleshooting

### הטיקטים לא מוצגים
1. ודא שהשרת Backend רץ על `http://localhost:4000`
2. בדוק ב-Console (F12) אם יש שגיאות
3. ודא שאתה מחובר עם משתמש תקין

### שגיאת 401 Unauthorized
- ה-token פג תוקף או לא תקין
- התנתק והתחבר מחדש

### הדף לא נטען
- נקה Cache של הדפדפן (Ctrl+Shift+Delete)
- הפעל מחדש את `npm start`

---

## 🤝 תרומה לפרויקט

רוצה לתרום? מעולה!

1. Fork את הפרויקט
2. צור branch חדש (`git checkout -b feature/AmazingFeature`)
3. Commit את השינויים (`git commit -m 'Add some AmazingFeature'`)
4. Push ל-branch (`git push origin feature/AmazingFeature`)
5. פתח Pull Request

---

## 📄 רישיון

פרויקט זה נוצר למטרות לימוד.

---

## 📞 יצירת קשר

לשאלות ובעיות, פנה אל מפתחי הפרויקט.

---

## 🙏 תודות

- **React** - https://reactjs.org/
- **React Router** - https://reactrouter.com/
- **React Hook Form** - https://react-hook-form.com/
- **Yup** - https://github.com/jquense/yup

---

**נבנה עם ❤️ ב-React**
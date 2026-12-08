// הגדרות המכרז על שם בית המדרש. הקובץ נקרא גם בדפדפן וגם בשרת (api/).
// endsAt: מועד הסיום (שעון ישראל).
// mode: "live" שומר הצעות במסד הנתונים (Neon) ומציג לכולם את אותו מכרז.
//       "demo" שומר הצעות בדפדפן בלבד. אם השרת לא זמין (למשל בהרצה מקומית), האתר עובר לבד ל־"demo".
// payment: "mock" מדמה את התשלום ומאשר את ההצעה מיד.
//          "cardcom" מעביר לדף התשלום של קארדקום. דורש ב־Vercel את משתני הסביבה
//          CARDCOM_TERMINAL, CARDCOM_API_NAME ו־SITE_URL.
// donationReceipt: true מפיק ושולח למציע קבלה על תרומה דרך קארדקום. להפעיל רק אחרי
//          שמודול המסמכים ואישור סעיף 46 מוגדרים במסוף של קארדקום.
globalThis.AUCTION_CONFIG = {
  startPrice: 550000,
  minIncrement: 25000,
  registrationFee: 100,
  // שער קבוע לתצוגה באנגלית: כמה שקלים שווה דולר אחד. המכרז עצמו מתנהל בשקלים.
  usdRate: 3.6,
  endsAt: "2026-12-25T12:00:00+02:00",
  mode: "live",
  payment: "cardcom",
  donationReceipt: false,
  // לכאן נשלחים פרטי המציע וההצעה אחרי אישור התשלום.
  notifyEmail: "Minhalan.tsh@gmail.com",
  // מפתח Web3Forms של המייל הזה. נשלח מהדפדפן, כי המסלול החינמי חוסם שליחה מהשרת.
  web3formsKey: "db169775-6874-43c1-837b-e7d4b1bb27b9",
  apiBase: "/api",
};

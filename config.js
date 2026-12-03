// הגדרות המכרז על שם בית המדרש.
// endsAt: מועד הסיום (שעון ישראל). התאריך כאן זמני, עד שייקבע מועד.
// mode: "demo" שומר הצעות בדפדפן בלבד, בלי חיוב. "live" עובד מול השרת וספק הסליקה.
window.AUCTION_CONFIG = {
  startPrice: 650000,
  minIncrement: 25000,
  registrationFee: 100,
  endsAt: "2026-12-25T00:00:00+02:00",
  mode: "demo",
  // לכאן נשלחים פרטי המציע וההצעה אחרי אישור התשלום.
  notifyEmail: "Minhalan.tsh@gmail.com",
  // מפתח Web3Forms של המייל הזה. משמש רק במצב הדגמה, כי המסלול החינמי חוסם שליחה מהשרת.
  web3formsKey: "db169775-6874-43c1-837b-e7d4b1bb27b9",
  apiBase: "/api",
};

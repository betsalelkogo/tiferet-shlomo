const STRINGS = {
  he: {
    dir: "rtl",
    metaTitle: "מכרז על שם בית המדרש · ישיבת תפארת שלמה",
    metaDescription:
      "בית המדרש החדש של ישיבת תפארת שלמה ברמלה יוצא למכרז. מי שיציע את הסכום הגבוה ביותר יבחר את שמו של בית המדרש.",
    skip: "דילוג לטופס ההצעה",
    "demo.text": "מצב הדגמה: ההצעות והתשלום מדומים, ונשמרים רק בדפדפן הזה.",
    "test.text": "מצב בדיקה: התשלום מדומה, אבל ההצעות נשמרות במסד הנתונים ומוצגות לכל המבקרים.",
    "demo.reset": "איפוס ההדגמה",
    "brand.name": "ישיבת תפארת שלמה",
    "nav.auction": "המכרז",
    "nav.preview": "ההדמיה",
    "nav.bid": "הגשת הצעה",
    "nav.about": "על הישיבה",
    "nav.amuta": "פרטי העמותה",
    "nav.site": "לאתר הישיבה",
    "hero.kicker": "מכרז על שם בית המדרש החדש",
    "hero.title": "בית המדרש ייקרא על שמכם",
    "hero.lede":
      "בית המדרש החדש של הישיבה יוצא למכרז. מי שיציע את הסכום הגבוה ביותר עד סוף המכרז יבחר את שמו של בית המדרש, והשם יופיע על הקיר בבית המדרש.",
    "hero.cta": "להגשת הצעה",
    "hero.secondary": "לראות את השם בהדמיה",
    "live.lead": "ההצעה המובילה",
    "live.opening": "מחיר הפתיחה",
    "live.count.one": "הצעה אחת עד כה",
    "live.count.many": "{n} הצעות עד כה",
    "live.count.none": "עדיין אין הצעות",
    "live.next": "ההצעה הבאה, לפחות",
    "live.ends": "עד סוף המכרז",
    "live.endsAt": "המכרז מסתיים ב־{date}",
    "live.ended": "המכרז הסתיים",
    "live.tbd": "מועד הסיום יפורסם בקרוב",
    "live.winning": "ההצעה הזוכה",
    "cd.days": "ימים",
    "cd.hours": "שעות",
    "cd.minutes": "דקות",
    "cd.seconds": "שניות",
    "preview.title": "כך ייראה בית המדרש עם השם שתבחרו",
    "preview.lede": "הקלידו שם, והוא יופיע על הקיר בהדמיית בית המדרש.",
    "preview.alt": "הדמיית בית המדרש עם השם שבחרתם",
    "preview.input": "שם בית המדרש",
    "preview.placeholder": "למשל: היכל אברהם",
    "preview.empty": "השם שלכם כאן",
    "preview.close": "תקריב של הקיר",
    "preview.cta": "להגשת הצעה עם השם הזה",
    "how.title": "איך זה עובד",
    "how.s1.title": "מחיר הפתיחה {start}",
    "how.s1.body": "המכרז נפתח בתרומה של {start}.",
    "how.s1.titleCurrent": "ההצעה הנוכחית {amount}",
    "how.s1.bodyCurrent": "המכרז נפתח בתרומה של {start}, וההצעה הנוכחית עומדת על {amount}.",
    "how.s2.title": "כל הצעה גבוהה לפחות ב־{inc}",
    "how.s2.body": "אפשר להציע גם יותר. רק סכום ההצעה המובילה מוצג כאן באתר.",
    "how.s3.title": "דמי רישום של {fee}, כתרומה מוכרת למס",
    "how.s3.body":
      "ההצעה הראשונה מוגשת עם תרומה של {fee} לישיבה בכרטיס אשראי. זו תרומה לכל דבר: קבלה לפי סעיף 46 נשלחת אליכם במייל, והיא מזכה בהחזר מס. הצעות נוספות שלכם כדי להעלות את הסכום לא דורשות תשלום נוסף.",
    "how.s4.title": "השעון סופר לאחור",
    "how.s4.body": "המכרז נסגר ב{date}. ההצעה הגבוהה ביותר באותו רגע זוכה.",
    "how.s4.bodyTbd": "מועד הסגירה יפורסם בקרוב. ההצעה הגבוהה ביותר ברגע הסגירה זוכה.",
    "form.title": "הגשת הצעה",
    "form.minLabel": "ההצעה המינימלית כרגע:",
    "form.amount": "סכום ההצעה בשקלים",
    "form.amountInput": "סכום ההצעה",
    "form.quickMin": "המינימום",
    "form.chosenName": "השם שתבחרו לבית המדרש",
    "form.chosenHint": "השם כפוף לאישור הישיבה, ואינו מוצג באתר.",
    "form.name": "שם מלא",
    "form.phone": "טלפון",
    "form.email": "אימייל",
    "form.id": "תעודת זהות (לקבלה)",
    "form.terms": "ידוע לי שאם ההצעה שלי תזכה במכרז, אני מתחייב לתרום לישיבה את הסכום שהצעתי.",
    "form.feeNote": "דמי הרישום ({fee}) הם תרומה לישיבה. קבלה לפי סעיף 46 תישלח למייל שלכם, והיא מזכה בהחזר מס.",
    "form.submit": "לתשלום דמי רישום ({fee}) ושליחת ההצעה",
    "form.submitPaid": "שליחת ההצעה (דמי הרישום כבר שולמו)",
    "form.sending": "רגע…",
    "form.privacy": "באתר מוצג רק סכום ההצעה. הפרטים שלכם והשם שבחרתם נשמרים אצל הישיבה בלבד.",
    "success.title": "ההצעה נרשמה",
    "success.body": "ההצעה שלכם על סך {amount} היא עכשיו ההצעה המובילה. אם מישהו יעקוף אותה, תוכלו לחזור לכאן ולהציע יותר.",
    "success.back": "להצעה המובילה",
    "success.again": "הגשת הצעה נוספת",
    "closed.title": "המכרז הסתיים",
    "closed.body": "תודה לכל המציעים. הישיבה תיצור קשר עם בעל ההצעה הזוכה.",
    "history.title": "ההצעות עד כה",
    "history.empty": "עדיין אין הצעות. ההצעה הראשונה מתחילה ב־{start}.",
    "history.top": "מובילה",
    quote:
      "הישיבה נקראת על שם הרב שלמה מן ההר זצ״ל, דמות של שקידה בתורה ושל חיבור לתקומת עם ישראל בארצו.",
    "side.contact": "שאלות על המכרז: איתם גואלמן, מנהל הישיבה, 050-4260141",
    "side.amuta": "התרומה מוכרת לפי סעיף 46, וגם בארה״ב. למסמכי העמותה",
    "pay.title": "תשלום דמי רישום",
    "pay.amount": "{fee} עבור הצעה על סך {amount}",
    "pay.demo":
      "במצב הדגמה לא מתבצע חיוב. באתר האמיתי ייפתח כאן דף הסליקה המאובטח, ותישלח קבלה לפי סעיף 46.",
    "pay.confirm": "אישור התשלום (הדגמה)",
    "pay.cancel": "ביטול",
    "gallery.title": "המקום וההמחשות",
    "gallery.intro": "כך נראה החלל היום, וכך מתוכננים הריהוט וארון הקודש.",
    "cap.hall": "האולם היום, עם העמודים",
    "cap.outside": "המבנה מבחוץ",
    "cap.works": "במהלך העבודות",
    "cap.room": "החדר המיועד לבית המדרש",
    "cap.render": "המחשה נוספת של האולם",
    "cap.renderArk": "הדמיה: ארון הקודש והבימה",
    "cap.renderEntrance": "הדמיה: הכניסה וארונות הספרים",
    "cap.renderEntrance2": "הדמיה: מבט מהבימה אל הכניסה",
    "cap.renderSide": "הדמיה: מבט לאורך האולם",
    "cap.bimah": "הבימה",
    "cap.table": "שולחן לימוד",
    "cap.shtender": "עמוד תפילה",
    "cap.shelves": "ארונות הספרים",
    "cap.aron": "ארון קודש",
    "about.title": "קצת על הישיבה",
    "about.p1":
      "ישיבת תפארת שלמה נוסדה בשנת תשע״ט ברמלה על ידי הרב יאיר גואלמן, כדי לבנות מרכז של תורה בעיר, יחד עם הגרעין התורני ותושבי רמלה.",
    "about.p2":
      "הישיבה מגדלת תלמידים צעירים ללימוד תורה בגדלות, באהבה ובמסירות, מתוך הכרה בערך הלאומיות על פי דרכו של מרן הרב קוק זצ״ל. לצד זה יש לימודי חול רציניים וחיי חברה עשירים.",
    "about.p3": "אפשר לקרוא עוד, לשמוע ולראות מהנעשה בישיבה באתר הראשי.",
    "about.cta": "לאתר הישיבה",
    "amuta.title": "פרטי העמותה",
    "amuta.p1":
      "התרומות לישיבה מתקבלות דרך עמותת בני חורין - נריה (ע״ר), מספר עמותה 580358281, הרשומה ברשם העמותות משנת 2000.",
    "amuta.s46": "התרומות לעמותה מוכרות לזיכוי ממס לפי סעיף 46 לפקודת מס הכנסה. האישור בתוקף עד 31.12.2027.",
    "amuta.us":
      "תורמים מארה״ב יכולים לתרום דרך Central Fund of Israel (CFI), ארגון אמריקאי בעל מעמד \u2066501(c)(3)\u2069, ולקבל קבלה המוכרת למס בארה״ב. לפרטים: איתם גואלמן, מנהל הישיבה, 050-4260141.",
    "amuta.guidestarText":
      "הדיווחים הכספיים ופרטי הפעילות של העמותה פתוחים לציבור בגיידסטאר, אתר התאגידים של משרד המשפטים.",
    "amuta.guidestar": "לדף העמותה בגיידסטאר",
    "docs.registration": "תעודת רישום עמותה",
    "docs.registrationNote": "רשם העמותות, 27.03.2000",
    "docs.proper": "אישור ניהול תקין",
    "docs.properNote": "רשות התאגידים, לשנים 2026 ו־2027",
    "docs.books": "אישור ניהול ספרים וניכוי מס",
    "docs.booksNote": "רשות המסים, בתוקף עד 31.03.2027",
    "docs.s46": "אישור לפי סעיף 46",
    "docs.s46Note": "רשות המסים, בתוקף עד 31.12.2027",
    "docs.cfi": "Central Fund of Israel (ארה״ב)",
    "docs.cfiNote": "\u2066501(c)(3), EIN 13-2992985\u2069",
    "docs.view": "צפייה",
    "footer.rosh": "הרב יאיר, ראש הישיבה: 052-7985789",
    "footer.admin": "איתם גואלמן, מנהל הישיבה: 050-4260141",
    "footer.amuta": "עמותת בני חורין - נריה (ע״ר), מספר עמותה 580358281",
    "err.required": "נא למלא את כל שדות החובה.",
    "err.phone": "נא להשאיר מספר טלפון שאפשר לחזור אליו.",
    "err.email": "כתובת האימייל לא תקינה.",
    "err.id": "מספר תעודת הזהות לא תקין.",
    "err.amount": "ההצעה צריכה להיות לפחות {min}.",
    "err.chosen": "נא לכתוב את השם שתרצו לבית המדרש.",
    "err.terms": "נא לאשר את ההתחייבות.",
    "err.outbid": "בינתיים הוגשה הצעה גבוהה יותר. ההצעה המינימלית עכשיו היא {min}.",
    "err.closed": "המכרז כבר הסתיים.",
    "err.send": "לא הצלחנו להעביר אתכם לתשלום. נסו שוב בעוד רגע, או התקשרו לישיבה.",
    "err.notify": "ההצעה נרשמה, אבל המייל לישיבה לא נשלח. כדאי לעדכן את איתם גואלמן, מנהל הישיבה, בטלפון 050-4260141.",
    "err.payment": "התשלום לא הושלם, ולכן ההצעה לא נרשמה. אפשר לנסות שוב.",
    "err.paidOutbid":
      "בזמן התשלום הוגשה הצעה גבוהה יותר, ולכן ההצעה שלכם לא נרשמה. דמי הרישום שולמו, ואפשר להגיש הצעה חדשה בלי לשלם שוב. ההצעה המינימלית עכשיו היא {min}.",
  },
  en: {
    dir: "ltr",
    metaTitle: "Name the beit midrash · Yeshivat Tiferet Shlomo",
    metaDescription:
      "The new beit midrash of Yeshivat Tiferet Shlomo in Ramla is open for bids. The highest bidder chooses its name.",
    skip: "Skip to the bid form",
    "demo.text": "Demo mode: bids and payment are simulated and kept only in this browser.",
    "test.text": "Test mode: payment is simulated, but bids are saved in the database and shown to every visitor.",
    "demo.reset": "Reset demo",
    "brand.name": "Yeshivat Tiferet Shlomo",
    "nav.auction": "Auction",
    "nav.preview": "Preview",
    "nav.bid": "Place a bid",
    "nav.about": "The yeshiva",
    "nav.amuta": "The nonprofit",
    "nav.site": "Yeshiva website",
    "hero.kicker": "Naming auction for the new beit midrash",
    "hero.title": "The beit midrash will carry your name",
    "hero.lede":
      "The new beit midrash of the yeshiva is open for bids. Whoever holds the highest bid when the auction closes chooses its name, and the name will appear on the wall of the hall.",
    "hero.cta": "Place a bid",
    "hero.secondary": "See your name in the hall",
    "live.lead": "Leading bid",
    "live.opening": "Opening price",
    "live.count.one": "1 bid so far",
    "live.count.many": "{n} bids so far",
    "live.count.none": "No bids yet",
    "live.next": "Next bid, at least",
    "live.ends": "Until the auction closes",
    "live.endsAt": "Closes {date}",
    "live.ended": "The auction has closed",
    "live.tbd": "The closing date will be announced soon",
    "live.winning": "Winning bid",
    "cd.days": "days",
    "cd.hours": "hours",
    "cd.minutes": "min",
    "cd.seconds": "sec",
    "preview.title": "See the hall with the name you choose",
    "preview.lede": "Type a name and it appears on the wall of the beit midrash.",
    "preview.alt": "Visualization of the beit midrash with your chosen name",
    "preview.input": "Name for the beit midrash",
    "preview.placeholder": "For example: Heichal Avraham",
    "preview.empty": "Your name here",
    "preview.close": "Close-up of the wall",
    "preview.cta": "Bid with this name",
    "how.title": "How it works",
    "how.s1.title": "Opening price {start}",
    "how.s1.body": "The auction opens with a gift of {start}.",
    "how.s1.titleCurrent": "Current bid {amount}",
    "how.s1.bodyCurrent": "The auction opened with a gift of {start}, and the current bid stands at {amount}.",
    "how.s2.title": "Each bid at least {inc} higher",
    "how.s2.body": "You may bid more. Only the amount of the leading bid is shown on the site.",
    "how.s3.title": "A {fee} registration fee, as a donation",
    "how.s3.body":
      "Your first bid is placed with a {fee} credit card donation to the yeshiva. It is a donation in every sense: an Israeli Section 46 tax receipt is emailed to you, which gives Israeli taxpayers a tax refund. Raising your own bid later needs no further payment.",
    "how.s4.title": "The clock counts down",
    "how.s4.body": "The auction closes on {date}. The highest bid at that moment wins.",
    "how.s4.bodyTbd": "The closing date will be announced soon. The highest bid at closing wins.",
    "form.title": "Place a bid",
    "form.minLabel": "Current minimum bid:",
    "form.amount": "Your bid in US dollars",
    "form.amountInput": "Bid amount",
    "form.quickMin": "Minimum",
    "form.chosenName": "The name you choose for the beit midrash",
    "form.chosenHint": "The name is subject to the yeshiva's approval and is not shown on the site.",
    "form.name": "Full name",
    "form.phone": "Phone",
    "form.email": "Email",
    "form.id": "Israeli ID number (for the receipt)",
    "form.terms": "I understand that if my bid wins, I commit to donate the amount I bid to the yeshiva.",
    "form.feeNote": "The {fee} registration fee is a donation to the yeshiva. An Israeli Section 46 tax receipt is emailed to you.",
    "form.submit": "Pay the {fee} fee and place the bid",
    "form.submitPaid": "Place the bid (fee already paid)",
    "form.sending": "One moment…",
    "form.privacy": "Only the bid amount is shown on the site. Your details and chosen name stay with the yeshiva.",
    "success.title": "Your bid is in",
    "success.body": "Your bid of {amount} is now the leading bid. If someone outbids you, come back here to bid higher.",
    "success.back": "See the leading bid",
    "success.again": "Place another bid",
    "closed.title": "The auction has closed",
    "closed.body": "Thank you to everyone who bid. The yeshiva will contact the winning bidder.",
    "history.title": "Bids so far",
    "history.empty": "No bids yet. The first bid starts at {start}.",
    "history.top": "Leading",
    quote:
      "The yeshiva is named for Rabbi Shlomo Min HaHar zt\"l, a model of diligence in Torah and of devotion to the renewal of the Jewish people in their land.",
    "side.contact": "Questions about the auction: Eitam Goelman, director of the yeshiva, 050-4260141",
    "side.amuta": "Tax-deductible in Israel and the US. See the nonprofit's documents",
    "pay.title": "Registration fee",
    "pay.amount": "{fee} for a bid of {amount}",
    "pay.demo":
      "No charge is made in demo mode. On the live site, the secure payment page opens here and a Section 46 receipt is sent.",
    "pay.confirm": "Confirm payment (demo)",
    "pay.cancel": "Cancel",
    "gallery.title": "The place, and the plans",
    "gallery.intro": "The space as it is today, and the planned furniture and ark.",
    "cap.hall": "The hall today, with its columns",
    "cap.outside": "The building from outside",
    "cap.works": "Work in progress",
    "cap.room": "The room set aside for the beit midrash",
    "cap.render": "Another view of the finished hall",
    "cap.renderArk": "Visualization: the ark and the bimah",
    "cap.renderEntrance": "Visualization: the entrance and bookcases",
    "cap.renderEntrance2": "Visualization: from the bimah toward the entrance",
    "cap.renderSide": "Visualization: along the length of the hall",
    "cap.bimah": "The bimah",
    "cap.table": "A study table",
    "cap.shtender": "A shtender",
    "cap.shelves": "The bookcases",
    "cap.aron": "The aron kodesh",
    "about.title": "About the yeshiva",
    "about.p1":
      "Yeshivat Tiferet Shlomo was founded in 5779 in Ramla by Rabbi Yair Goelman, to build a center of Torah in the city together with the local Torah community and the residents of Ramla.",
    "about.p2":
      "The yeshiva raises young students toward serious Torah study, with love and devotion, and with a bond to Jewish national life in the path of Rabbi Kook. Alongside that are serious general studies and a full social life.",
    "about.p3": "More of what is happening at the yeshiva is on the main website.",
    "about.cta": "Yeshiva website",
    "amuta.title": "The nonprofit",
    "amuta.p1":
      "Gifts to the yeshiva are received through Amutat Bnei Chorin – Neria, registered nonprofit no. 580358281, on the Israeli Registrar of Nonprofits since 2000.",
    "amuta.s46":
      "Gifts to the nonprofit qualify for an Israeli tax credit under Section 46 of the Income Tax Ordinance. The approval is valid until 31 December 2027.",
    "amuta.us":
      "Donors in the US can give through the Central Fund of Israel (CFI), a US 501(c)(3) public charity, and receive a US tax-deductible receipt. For details, call Eitam Goelman, director of the yeshiva, at 050-4260141.",
    "amuta.guidestarText":
      "The nonprofit's financial reports and activity are public on GuideStar Israel, the Ministry of Justice's registry of nonprofits.",
    "amuta.guidestar": "View on GuideStar Israel",
    "docs.registration": "Certificate of registration",
    "docs.registrationNote": "Registrar of Nonprofits, 27 March 2000",
    "docs.proper": "Certificate of proper management",
    "docs.properNote": "Israeli Corporations Authority, for 2026 and 2027",
    "docs.books": "Bookkeeping and tax withholding approval",
    "docs.booksNote": "Israel Tax Authority, valid until 31 March 2027",
    "docs.s46": "Section 46 approval",
    "docs.s46Note": "Israel Tax Authority, valid until 31 December 2027",
    "docs.cfi": "Central Fund of Israel (US)",
    "docs.cfiNote": "501(c)(3), EIN 13-2992985",
    "docs.view": "View",
    "footer.rosh": "Rabbi Yair, Rosh Yeshiva: 052-7985789",
    "footer.admin": "Eitam Goelman, Director of the yeshiva: 050-4260141",
    "footer.amuta": "Amutat Bnei Chorin – Neria, registered nonprofit no. 580358281",
    "err.required": "Please fill in every required field.",
    "err.phone": "Please leave a phone number we can use to reach you.",
    "err.email": "That email address does not look right.",
    "err.id": "That Israeli ID number does not look valid.",
    "err.amount": "The bid must be at least {min}.",
    "err.chosen": "Please write the name you would like for the beit midrash.",
    "err.terms": "Please confirm the commitment.",
    "err.outbid": "A higher bid came in meanwhile. The minimum is now {min}.",
    "err.closed": "The auction has already closed.",
    "err.send": "We could not take you to payment. Please try again in a moment, or call the yeshiva.",
    "err.notify": "Your bid is in, but the email to the yeshiva did not go through. Please let Eitam Goelman, director of the yeshiva, know at 050-4260141.",
    "err.payment": "The payment was not completed, so the bid was not recorded. You can try again.",
    "err.paidOutbid":
      "A higher bid came in while you were paying, so your bid was not recorded. Your fee is paid, and you can place a new bid without paying again. The minimum is now {min}.",
  },
};

const cfg = Auction.config;
const form = document.querySelector("#bid-form");
const success = document.querySelector("#success");
const closedBox = document.querySelector("#closed");
const errorBox = document.querySelector("#form-error");
const toast = document.querySelector("#toast");
const amountInput = document.querySelector("#amount");
const chosenInput = document.querySelector("#chosenName");
const previewInput = document.querySelector("#preview-name");
const payDialog = document.querySelector("#pay-dialog");
const PAID_KEY = `tsh-fee-paid-${cfg.payment}`;
const PENDING_KEY = "tsh-pending-bid";
let lang = "he";
// False until the first auction state arrives; until then the amounts show placeholders.
let loaded = false;
// The bid in shekels; the amount field may show it in dollars.
let bidAmount = NaN;

function normalizeId(value) {
  return String(value || "").replace(/\D/g, "").padStart(9, "0");
}

const paidIds = new Set(
  (() => {
    try {
      const saved = JSON.parse(localStorage.getItem(PAID_KEY));
      return Array.isArray(saved) ? saved : [];
    } catch (err) {
      return [];
    }
  })(),
);

function feePaid() {
  return paidIds.has(normalizeId(form.nationalId.value));
}

function rememberFeePaid(nationalId) {
  paidIds.add(normalizeId(nationalId));
  try {
    localStorage.setItem(PAID_KEY, JSON.stringify([...paidIds]));
  } catch (err) {
    /* private mode */
  }
}

function showToast(message, ms = 5000) {
  toast.textContent = message;
  toast.hidden = false;
  window.setTimeout(() => {
    toast.hidden = true;
  }, ms);
}

function shekels(n) {
  return `₪${Number(n).toLocaleString("en-US")}`;
}

// English shows dollars at the fixed rate in config. Minimums round up so a
// donor who types the displayed amount still meets the minimum in shekels.
function toDollars(n, roundUp) {
  return roundUp ? Math.ceil(n / cfg.usdRate - 1e-9) : Math.round(n / cfg.usdRate);
}

function money(n, roundUp = false) {
  if (lang !== "en") return shekels(n);
  return `$${toDollars(n, roundUp).toLocaleString("en-US")}`;
}

function toInputValue(n) {
  return lang === "en" ? toDollars(n, true) : n;
}

function fromInputValue() {
  const value = Number(amountInput.value);
  if (!amountInput.value || !Number.isFinite(value)) return NaN;
  return lang === "en" ? Math.ceil(value * cfg.usdRate - 1e-6) : value;
}

function fill(text, vars = {}) {
  const all = {
    start: money(cfg.startPrice, true),
    inc: money(cfg.minIncrement),
    fee: money(cfg.registrationFee),
    ...vars,
  };
  return text.replace(/\{(\w+)\}/g, (match, key) => (key in all ? all[key] : match));
}

function t(key, vars) {
  return fill(STRINGS[lang][key] || key, vars);
}

function applyLanguage(next) {
  lang = STRINGS[next] ? next : "he";
  const pack = STRINGS[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = pack.dir;
  document.title = pack.metaTitle;
  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute("content", pack.metaDescription);
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.getAttribute("data-i18n");
    if (pack[key]) node.textContent = t(key);
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((node) => {
    const key = node.getAttribute("data-i18n-alt");
    if (pack[key]) node.alt = t(key);
  });
  document.querySelectorAll("[data-i18n-label]").forEach((node) => {
    const key = node.getAttribute("data-i18n-label");
    if (pack[key]) node.setAttribute("aria-label", t(key));
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    const key = node.getAttribute("data-i18n-placeholder");
    if (pack[key]) node.placeholder = t(key);
  });
  document.querySelectorAll(".lang button").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
  });
  try {
    localStorage.setItem("tsh-lang", lang);
  } catch (err) {
    /* private mode */
  }
  const url = new URL(window.location.href);
  url.searchParams.set("lang", lang);
  history.replaceState(null, "", url);
  amountInput.step = lang === "en" ? "100" : "1000";
  if (Number.isFinite(bidAmount)) amountInput.value = String(toInputValue(bidAmount));
  renderAuction();
  updatePreview();
}

/* ---------- Live panel, history, countdown ---------- */

function relativeTime(at) {
  const rtf = new Intl.RelativeTimeFormat(lang, { numeric: "auto" });
  const diff = (at - Date.now()) / 1000;
  const steps = [
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60],
  ];
  for (const [unit, size] of steps) {
    if (Math.abs(diff) >= size) return rtf.format(Math.round(diff / size), unit);
  }
  return rtf.format(Math.round(diff), "second");
}

function formatDate(ms) {
  return new Intl.DateTimeFormat(lang === "he" ? "he-IL" : "en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jerusalem",
  }).format(ms);
}

function renderQuickAmounts(min) {
  const wrap = document.querySelector("#quick-amounts");
  const steps = [0, 1, 2].map((i) => min + i * cfg.minIncrement);
  wrap.replaceChildren(
    ...steps.map((amount, i) => {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.amount = String(amount);
      const strong = document.createElement("strong");
      strong.textContent = money(amount, true);
      button.append(strong);
      if (i === 0) {
        const small = document.createElement("small");
        small.textContent = t("form.quickMin");
        button.append(small);
      }
      button.classList.toggle("is-selected", bidAmount === amount);
      return button;
    }),
  );
}

function renderHistory(bids) {
  const list = document.querySelector("#history");
  const sorted = [...bids].sort((a, b) => b.amount - a.amount);
  document.querySelector("#history-empty").hidden = sorted.length > 0;
  list.replaceChildren(
    ...sorted.map((bid, i) => {
      const li = document.createElement("li");
      const amount = document.createElement("strong");
      amount.textContent = money(bid.amount);
      const when = document.createElement("span");
      when.textContent = relativeTime(bid.at);
      li.append(amount, when);
      if (i === 0) {
        li.classList.add("is-top");
        const tag = document.createElement("em");
        tag.textContent = t("history.top");
        li.append(tag);
      }
      return li;
    }),
  );
}

function renderAuction() {
  const { bids } = Auction.state;
  const top = Auction.leading();
  const min = Auction.minimumBid();
  const closed = Auction.isClosed();
  renderBanner();

  document.querySelector("#lead-label").textContent = top
    ? t(closed ? "live.winning" : "live.lead")
    : t("live.opening");
  document.querySelector("#lead-amount").textContent = money(top ? top.amount : cfg.startPrice);
  const countKey = bids.length === 0 ? "live.count.none" : bids.length === 1 ? "live.count.one" : "live.count.many";
  document.querySelector("#lead-sub").textContent = t(countKey, { n: bids.length });
  document.querySelector("#next-amount").textContent = money(min, true);
  document.querySelector(".live-next").hidden = closed;
  document.querySelector("#form-min").textContent = money(min, true);
  const current = { amount: top ? money(top.amount) : "" };
  document.querySelector("#step-current-title").textContent = t(top ? "how.s1.titleCurrent" : "how.s1.title", current);
  document.querySelector("#step-current-body").textContent = t(top ? "how.s1.bodyCurrent" : "how.s1.body", current);
  const { endsAt } = Auction.state;
  document.querySelector("#step-close-body").textContent = endsAt
    ? t("how.s4.body", { date: formatDate(endsAt) })
    : t("how.s4.bodyTbd");

  amountInput.min = String(toInputValue(min));
  if (!loaded) amountInput.placeholder = "";
  else if (!Number.isFinite(bidAmount) || bidAmount < min) amountInput.placeholder = String(toInputValue(min));
  renderQuickAmounts(min);
  renderHistory(bids);

  const showClosed = closed && success.hidden;
  closedBox.hidden = !showClosed;
  if (showClosed) form.hidden = true;
  document.querySelector(".form-card .card-lede").hidden = closed;
  document.querySelectorAll('a[href="#bid"].btn').forEach((link) => {
    link.hidden = closed;
  });
  renderSubmit();
  tick();
}

function renderSubmit() {
  const submit = form.querySelector('[type="submit"]');
  if (submit.disabled) return;
  submit.querySelector("span").textContent = t(feePaid() ? "form.submitPaid" : "form.submit");
}

form.nationalId.addEventListener("input", renderSubmit);

function tick() {
  const { endsAt } = Auction.state;
  const grid = document.querySelector("#countdown-grid");
  const label = document.querySelector("#countdown-label");
  const date = document.querySelector("#countdown-date");
  if (!endsAt) {
    grid.hidden = true;
    label.textContent = t("live.tbd");
    date.textContent = "";
    return;
  }
  const left = Math.max(0, endsAt - Date.now());
  grid.hidden = left === 0;
  label.textContent = left === 0 ? t("live.ended") : t("live.ends");
  date.textContent = left === 0 ? "" : t("live.endsAt", { date: formatDate(endsAt) });
  const s = Math.floor(left / 1000);
  const parts = { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 };
  grid.querySelectorAll("[data-unit]").forEach((node) => {
    node.textContent = String(parts[node.dataset.unit]).padStart(2, "0");
  });
  if (left === 0 && !form.hidden) renderAuction();
}

/* ---------- Name preview ---------- */

function updatePreview() {
  SignPreview.update(previewInput.value, t("preview.empty"));
}

function syncName(from, to) {
  to.value = from.value;
  updatePreview();
}

previewInput.addEventListener("input", () => syncName(previewInput, chosenInput));
chosenInput.addEventListener("input", () => syncName(chosenInput, previewInput));

/* ---------- Bid form ---------- */

function showError(message) {
  errorBox.hidden = !message;
  errorBox.textContent = message || "";
}

function validIsraeliId(value) {
  const digits = String(value || "").replace(/\D/g, "");
  if (digits.length < 5 || digits.length > 9) return false;
  const id = digits.padStart(9, "0");
  let sum = 0;
  for (let i = 0; i < 9; i += 1) {
    let n = Number(id[i]) * ((i % 2) + 1);
    if (n > 9) n -= 9;
    sum += n;
  }
  return sum % 10 === 0;
}

function validate() {
  form.querySelectorAll(".is-invalid").forEach((node) => node.classList.remove("is-invalid"));
  const fail = (field, key, vars) => {
    if (field) field.classList.add("is-invalid");
    return t(key, vars);
  };
  const amount = bidAmount;
  const min = Auction.minimumBid();
  if (Auction.isClosed()) return t("err.closed");
  if (!Number.isInteger(amount) || amount < min) return fail(amountInput, "err.amount", { min: money(min, true) });
  if (chosenInput.value.trim().length < 2) return fail(chosenInput, "err.chosen");
  if (form.fullName.value.trim().length < 2) return fail(form.fullName, "err.required");
  if (form.phone.value.replace(/\D/g, "").length < 9) return fail(form.phone, "err.phone");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.value.trim())) return fail(form.email, "err.email");
  if (!validIsraeliId(form.nationalId.value)) return fail(form.nationalId, "err.id");
  if (!form.terms.checked) return fail(form.terms, "err.terms");
  return "";
}

function confirmDemoPayment(amount) {
  document.querySelector("#pay-amount").textContent = t("pay.amount", { amount: money(amount) });
  return new Promise((resolve) => {
    payDialog.addEventListener("close", () => resolve(payDialog.returnValue === "confirm"), { once: true });
    payDialog.showModal();
  });
}

function showSuccess(amount) {
  document.querySelector("#success-body").textContent = t("success.body", { amount: money(amount) });
  form.hidden = true;
  success.hidden = false;
  success.scrollIntoView({ behavior: "smooth", block: "center" });
}

function bidDetails(amount) {
  return {
    amount,
    chosenName: chosenInput.value.trim(),
    fullName: form.fullName.value.trim(),
    phone: form.phone.value.trim(),
    email: form.email.value.trim(),
    nationalId: form.nationalId.value.trim(),
    lang,
    typedAmount: amountInput.value,
  };
}

function bidEmail(details, previous, payment) {
  const when = new Intl.DateTimeFormat("he-IL", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Asia/Jerusalem",
  }).format(Date.now());
  return [
    "הצעה חדשה במכרז על שם בית המדרש",
    "",
    `סכום ההצעה: ${shekels(details.amount)}${
      details.lang === "en" ? ` (המציע הזין בדולרים: $${Number(details.typedAmount).toLocaleString("en-US")})` : ""
    }`,
    `ההצעה המובילה הקודמת: ${
      previous === undefined ? "לא ידוע" : previous ? shekels(previous) : "אין, זו ההצעה הראשונה"
    }`,
    `השם שנבחר לבית המדרש: ${details.chosenName}`,
    "",
    `שם המציע: ${details.fullName}`,
    `טלפון: ${details.phone}`,
    `אימייל: ${details.email}`,
    `תעודת זהות: ${details.nationalId}`,
    "",
    `דמי רישום: ${payment}`,
    `מועד ההצעה: ${when}`,
    `שפת האתר: ${details.lang === "he" ? "עברית" : "English"}`,
  ].join("\n");
}

// Sent from the browser: the free Web3Forms plan refuses server-side calls.
async function sendBidEmail(details, previous, feeWaived) {
  if (!cfg.notifyEmail || !cfg.web3formsKey) return false;
  const simulated = Auction.isDemo || cfg.payment === "mock";
  const tag = Auction.isDemo ? "הדגמה" : "בדיקה";
  let payment = `${shekels(cfg.registrationFee)}, תשלום מדומה (${tag}, לא בוצע חיוב)`;
  if (!simulated) payment = `${shekels(cfg.registrationFee)}, שולמו בכרטיס אשראי דרך קארדקום`;
  if (feeWaived) payment = "לא נגבו הפעם, שולמו כבר בהצעה קודמת של המציע";
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: cfg.web3formsKey,
      subject: `${simulated ? `[${tag}] ` : ""}הצעה חדשה במכרז: ${shekels(details.amount)}`,
      from_name: "מכרז בית המדרש · ישיבת תפארת שלמה",
      name: details.fullName,
      email: details.email,
      replyto: details.email,
      message: bidEmail(details, previous, payment),
      botcheck: "",
    }),
  });
  const data = await response.json().catch(() => ({}));
  return response.ok && (data.success === true || data.success === "true");
}

function failReason(reason) {
  if (reason === "outbid") return t("err.outbid", { min: money(Auction.minimumBid(), true) });
  if (reason === "closed") return t("err.closed");
  return t("err.send");
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (document.querySelector("#extra-field").value) return;
  const problem = validate();
  if (problem) {
    showError(problem);
    return;
  }
  showError("");
  const amount = bidAmount;
  const submit = form.querySelector('[type="submit"]');
  const submitLabel = submit.querySelector("span");
  submit.disabled = true;
  submitLabel.textContent = t("form.sending");
  const restore = () => {
    submit.disabled = false;
    renderSubmit();
  };

  const details = bidDetails(amount);
  const alreadyPaid = feePaid();
  const notify = async (previous, feeWaived) => {
    const sent = await sendBidEmail(details, previous, feeWaived).catch(() => false);
    if (!sent) showToast(t("err.notify"));
  };

  if ((Auction.isDemo || cfg.payment === "mock") && !alreadyPaid) {
    const paid = await confirmDemoPayment(amount);
    if (!paid) {
      restore();
      return;
    }
  }

  if (Auction.isDemo) {
    const previous = Auction.leading();
    const result = Auction.placeDemoBid(amount);
    rememberFeePaid(details.nationalId);
    restore();
    if (!result.ok) {
      showError(failReason(result.reason));
      return;
    }
    showSuccess(amount);
    await notify(previous && previous.amount, alreadyPaid);
    return;
  }

  try {
    savePendingBid(details);
    const result = await Auction.startLiveBid(details);
    if (!result.redirecting) takePendingBid();
    if (result.confirmed) {
      rememberFeePaid(details.nationalId);
      restore();
      showSuccess(amount);
      await notify(result.previous, result.feeWaived);
    } else if (!result.ok) {
      showError(failReason(result.reason));
      restore();
    }
  } catch (err) {
    takePendingBid();
    showError(t("err.send"));
    restore();
  }
});

/* ---------- Return from the Cardcom payment page ---------- */

// The form is gone after the redirect to the payment page, so its details wait
// in this tab's sessionStorage for the email and for refilling the form.
function savePendingBid(details) {
  try {
    sessionStorage.setItem(PENDING_KEY, JSON.stringify(details));
  } catch (err) {
    /* private mode */
  }
}

function takePendingBid() {
  try {
    const details = JSON.parse(sessionStorage.getItem(PENDING_KEY));
    sessionStorage.removeItem(PENDING_KEY);
    return details;
  } catch (err) {
    return null;
  }
}

async function handlePaymentReturn() {
  const outcome = params.get("payment");
  if (!outcome) return;
  const url = new URL(window.location.href);
  ["payment", "amount", "previous"].forEach((key) => url.searchParams.delete(key));
  history.replaceState(null, "", url);

  const details = takePendingBid();
  if (details) {
    chosenInput.value = details.chosenName;
    previewInput.value = details.chosenName;
    form.fullName.value = details.fullName;
    form.phone.value = details.phone;
    form.email.value = details.email;
    form.nationalId.value = details.nationalId;
    updatePreview();
    if (outcome !== "failed") rememberFeePaid(details.nationalId);
  }
  renderSubmit();

  if (outcome === "success") {
    const amount = Number(params.get("amount")) || (details && details.amount);
    showSuccess(amount);
    if (details) {
      const previous = params.has("previous") ? Number(params.get("previous")) || null : undefined;
      const sent = await sendBidEmail(details, previous, false).catch(() => false);
      if (!sent) showToast(t("err.notify"));
    }
    return;
  }
  const messages = { outbid: "err.paidOutbid", closed: "err.closed" };
  showError(t(messages[outcome] || "err.payment", { min: money(Auction.minimumBid(), true) }));
  form.scrollIntoView({ behavior: "smooth", block: "start" });
}

document.querySelector("#quick-amounts").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  bidAmount = Number(button.dataset.amount);
  amountInput.value = String(toInputValue(bidAmount));
  document.querySelectorAll("#quick-amounts button").forEach((item) => {
    item.classList.toggle("is-selected", item === button);
  });
});

amountInput.addEventListener("input", () => {
  bidAmount = fromInputValue();
  document.querySelectorAll("#quick-amounts button").forEach((item) => {
    item.classList.toggle("is-selected", Number(item.dataset.amount) === bidAmount);
  });
});

document.querySelector("#again").addEventListener("click", () => {
  amountInput.value = "";
  bidAmount = NaN;
  form.terms.checked = false;
  success.hidden = true;
  form.hidden = false;
  renderAuction();
});

/* ---------- Page chrome ---------- */

function renderBanner() {
  const testing = !Auction.isDemo && cfg.payment === "mock";
  document.querySelector("#demo-banner").hidden = !Auction.isDemo && !testing;
  document.querySelector("#demo-banner-text").textContent = t(testing ? "test.text" : "demo.text");
  document.querySelector("#demo-reset").hidden = !Auction.isDemo;
}

document.querySelector("#demo-reset").addEventListener("click", () => {
  Auction.resetDemo();
  showToast(t("demo.reset"), 1600);
});

document.querySelectorAll(".lang button").forEach((button) => {
  button.addEventListener("click", () => applyLanguage(button.dataset.lang));
});

document.addEventListener("scroll", () => {
  document.querySelector(".site-header").classList.toggle("is-stuck", window.scrollY > 8);
}, { passive: true });

const heroVideo = document.querySelector("#hero-video");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
function syncHeroVideo() {
  if (reduceMotion.matches) heroVideo.pause();
  else heroVideo.play().catch(() => {});
}
reduceMotion.addEventListener("change", syncHeroVideo);
syncHeroVideo();

SignPreview.mount(document.querySelector("#sign-canvas"), document.querySelector("#sign-close"));
function markLoaded() {
  loaded = true;
  document.body.classList.remove("is-loading");
  document.querySelector(".live-panel").removeAttribute("aria-busy");
  renderAuction();
}

Auction.subscribe(renderAuction);
Auction.start()
  .catch(() => {})
  .then(markLoaded)
  .then(handlePaymentReturn);
window.setInterval(tick, 1000);

const params = new URLSearchParams(window.location.search);
let initial = params.get("lang");
if (!initial) {
  try {
    initial = localStorage.getItem("tsh-lang");
  } catch (err) {
    initial = "he";
  }
}
applyLanguage(initial || "he");

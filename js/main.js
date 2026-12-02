const STRINGS = {
  he: {
    dir: "rtl",
    metaTitle: "תרומה לישיבת תפארת שלמה",
    metaDescription:
      "דף תרומות של ישיבת תפארת שלמה ברמלה. מלאו פרטים והישיבה תחזור אליכם. אפשר גם להעביר ישירות לחשבון הישיבה.",
    skip: "דילוג לטופס התרומה",
    "brand.name": "ישיבת תפארת שלמה",
    "brand.city": "רמלה",
    "nav.donate": "לתרומה",
    "nav.about": "על הישיבה",
    "nav.site": "לאתר הישיבה",
    "hero.kicker": "ישיבה תורנית ברמלה · נוסדה תשע״ט",
    "hero.title": "שותפים בבניין התורה בלב העיר",
    "hero.lede":
      "ישיבת תפארת שלמה מגדלת תלמידים ללימוד תורה באהבה ובמסירות, ובונה מרכז של תורה ברמלה. תרומה כאן מגיעה ישירות לישיבה.",
    "hero.cta": "למילוי פרטי תרומה",
    "hero.secondary": "לקרוא על הישיבה",
    "facts.founded.label": "נוסדה",
    "facts.founded.value": "תשע״ט",
    "facts.place.label": "מקום",
    "facts.place.value": "רמלה",
    "facts.namesake.label": "על שם",
    "facts.namesake.value": "הרב שלמה מן ההר זצ״ל",
    "form.title": "פרטי התרומה",
    "form.lede": "מלאו את הפרטים. הפנייה נשלחת במייל לישיבה, ומשם יחזרו אליכם לתיאום.",
    "form.name": "שם מלא",
    "form.phone": "טלפון",
    "form.email": "אימייל",
    "form.amount": "סכום התרומה בשקלים",
    "form.custom": "סכום אחר",
    "form.customLabel": "הסכום שלי",
    "form.status": "איפה הדברים עומדים",
    "form.statusPledge": "אני רוצה לתרום ועדיין לא העברתי",
    "form.statusPaid": "כבר העברתי, ואשמח לאישור",
    "form.dedication": "הקדשה",
    "form.dedicationName": "שם להקדשה",
    "form.receipt": "אבקש קבלה לפי סעיף 46",
    "form.id": "תעודת זהות",
    "form.address": "כתובת למשלוח הקבלה",
    "form.notes": "הערה לישיבה",
    "form.submit": "שליחת הפרטים לישיבה",
    "form.privacy": "הפרטים משמשים את הישיבה לטיפול בתרומה וליצירת קשר בלבד.",
    "form.sending": "שולחים…",
    "ded.general": "תרומה כללית",
    "ded.memory": "לעילוי נשמת",
    "ded.refuah": "לרפואת",
    "ded.hatzlacha": "להצלחת",
    "ded.simcha": "לרגל שמחה",
    "bank.title": "העברה בנקאית",
    "bank.lead": "אלה פרטי החשבון שמפרסמת הישיבה. במטרת ההעברה כתבו: תרומה עבור ישיבת תפארת שלמה.",
    "bank.accountName": "על שם",
    "bank.bank": "בנק",
    "bank.bankValue": "פאגי (52)",
    "bank.branch": "סניף",
    "bank.account": "חשבון",
    "bank.copy": "העתקת פרטי החשבון",
    "bank.copied": "פרטי החשבון הועתקו",
    "bank.receipt": "לקבלה לפי סעיף 46 שולחים צילום אסמכתא אל Minhalan.tsh@gmail.com.",
    "bank.inactive": "תרומה בכרטיס אשראי ובביט אינה פעילה כרגע.",
    quote:
      "הישיבה נקראת על שם הרב שלמה מן ההר זצ״ל, דמות של שקידה בתורה ושל חיבור לתקומת עם ישראל בארצו.",
    "about.title": "קצת על הישיבה",
    "about.p1":
      "ישיבת תפארת שלמה נוסדה בשנת תשע״ט ברמלה על ידי הרב יאיר גואלמן, כדי לבנות מרכז של תורה בעיר, יחד עם הגרעין התורני ותושבי רמלה.",
    "about.p2":
      "הישיבה מגדלת תלמידים צעירים ללימוד תורה בגדלות, באהבה ובמסירות, מתוך הכרה בערך הלאומיות על פי דרכו של מרן הרב קוק זצ״ל. לצד זה יש לימודי חול רציניים וחיי חברה עשירים.",
    "about.p3": "אפשר לקרוא עוד, לשמוע ולראות מהנעשה בישיבה באתר הראשי.",
    "about.cta": "לאתר הישיבה",
    "footer.visit": "למגיעים ברכב: רחוב סמולנסקין 31, רמלה",
    "footer.mail": "למשלוח דואר: רחוב חיים ויצמן 2, רמלה",
    "footer.rosh": "ראש הישיבה, הרב יאיר: 052-7985789",
    "footer.admin": "מנהל אדמיניסטרטיבי, איתם: 050-4260141",
    "success.title": "הפרטים נשלחו",
    "success.body":
      "תודה. הישיבה קיבלה את הפנייה ותחזור אליכם. אם התרומה עוד לא הועברה, פרטי החשבון מופיעים כאן לצד הטופס.",
    "success.again": "שליחת פנייה נוספת",
    "err.required": "נא למלא את כל שדות החובה.",
    "err.phone": "נא להשאיר מספר טלפון שאפשר לחזור אליו.",
    "err.email": "כתובת האימייל לא תקינה.",
    "err.amount": "נא לבחור סכום, או להקליד סכום אחר.",
    "err.id": "מספר תעודת הזהות לא תקין.",
    "err.address": "לקבלה צריך גם כתובת.",
    "err.send": "לא הצלחנו לשלוח כרגע. נסו שוב בעוד רגע, או התקשרו לישיבה.",
    "err.noconfig": "שליחת הטופס עדיין לא חוברה למייל. אפשר בינתיים להעביר לפי פרטי החשבון.",
    bankText:
      "עמותת בני חורין\nבנק פאגי (52)\nסניף 172\nחשבון 035101\nמטרה: תרומה עבור ישיבת תפארת שלמה",
    statusPledge: "טרם הועבר",
    statusPaid: "כבר הועבר",
  },
  en: {
    dir: "ltr",
    metaTitle: "Donate to Yeshivat Tiferet Shlomo",
    metaDescription:
      "Donation page for Yeshivat Tiferet Shlomo in Ramla. Send your details to the yeshiva, or transfer directly to the published account.",
    skip: "Skip to the donation form",
    "brand.name": "Yeshivat Tiferet Shlomo",
    "brand.city": "Ramla",
    "nav.donate": "Donate",
    "nav.about": "The yeshiva",
    "nav.site": "Yeshiva website",
    "hero.kicker": "A Torah yeshiva in Ramla · Founded 5779",
    "hero.title": "Partners in building Torah in the heart of the city",
    "hero.lede":
      "Yeshivat Tiferet Shlomo raises students in loving, devoted Torah study and is building a center of Torah in Ramla. A gift here reaches the yeshiva directly.",
    "hero.cta": "Fill in donation details",
    "hero.secondary": "Read about the yeshiva",
    "facts.founded.label": "Founded",
    "facts.founded.value": "5779",
    "facts.place.label": "Place",
    "facts.place.value": "Ramla",
    "facts.namesake.label": "Named for",
    "facts.namesake.value": "Rabbi Shlomo Min HaHar zt\"l",
    "form.title": "Donation details",
    "form.lede": "Fill in the form. Your note is emailed to the yeshiva, and they will be in touch.",
    "form.name": "Full name",
    "form.phone": "Phone",
    "form.email": "Email",
    "form.amount": "Gift amount in shekels",
    "form.custom": "Other amount",
    "form.customLabel": "My amount",
    "form.status": "Where things stand",
    "form.statusPledge": "I would like to give, and have not transferred yet",
    "form.statusPaid": "I already transferred, and would like confirmation",
    "form.dedication": "Dedication",
    "form.dedicationName": "Name for the dedication",
    "form.receipt": "I would like an Israeli tax receipt (Section 46)",
    "form.id": "Israeli ID number",
    "form.address": "Address for the receipt",
    "form.notes": "Note to the yeshiva",
    "form.submit": "Send details to the yeshiva",
    "form.privacy": "These details are used only to handle the gift and to contact you.",
    "form.sending": "Sending…",
    "ded.general": "General gift",
    "ded.memory": "In memory of",
    "ded.refuah": "For a recovery",
    "ded.hatzlacha": "For success",
    "ded.simcha": "In honor of a celebration",
    "bank.title": "Bank transfer",
    "bank.lead":
      "These are the account details published by the yeshiva. In the transfer reference write: Donation for Yeshivat Tiferet Shlomo.",
    "bank.accountName": "Account name",
    "bank.bank": "Bank",
    "bank.bankValue": "Pagi (52)",
    "bank.branch": "Branch",
    "bank.account": "Account",
    "bank.copy": "Copy account details",
    "bank.copied": "Account details copied",
    "bank.receipt": "For a Section 46 receipt, send a photo of the transfer confirmation to Minhalan.tsh@gmail.com.",
    "bank.inactive": "Credit card and Bit donations are paused for now.",
    quote:
      "The yeshiva is named for Rabbi Shlomo Min HaHar zt\"l, a model of diligence in Torah and of devotion to the renewal of the Jewish people in their land.",
    "about.title": "About the yeshiva",
    "about.p1":
      "Yeshivat Tiferet Shlomo was founded in 5779 in Ramla by Rabbi Yair Goelman, to build a center of Torah in the city together with the local Torah community and the residents of Ramla.",
    "about.p2":
      "The yeshiva raises young students toward serious Torah study, with love and devotion, and with a bond to Jewish national life in the path of Rabbi Kook. Alongside that are serious general studies and a full social life.",
    "about.p3": "More of what is happening at the yeshiva is on the main website.",
    "about.cta": "Yeshiva website",
    "footer.visit": "By car: 31 Smolenskin Street, Ramla",
    "footer.mail": "Mail: 2 Haim Weizmann Street, Ramla",
    "footer.rosh": "Rosh yeshiva, Rabbi Yair: 052-7985789",
    "footer.admin": "Administrator, Eitam: 050-4260141",
    "success.title": "Details sent",
    "success.body":
      "Thank you. The yeshiva has your note and will be in touch. If you have not transferred yet, the account details are beside the form.",
    "success.again": "Send another note",
    "err.required": "Please fill in every required field.",
    "err.phone": "Please leave a phone number we can use to reach you.",
    "err.email": "That email address does not look right.",
    "err.amount": "Choose an amount, or type a different one.",
    "err.id": "That Israeli ID number does not look valid.",
    "err.address": "A receipt also needs an address.",
    "err.send": "We could not send this just now. Please try again in a moment, or call the yeshiva.",
    "err.noconfig": "The form is not connected to an email address yet. You can still transfer with the account details.",
    bankText:
      "Amutat Bnei Horin\nBank Pagi (52)\nBranch 172\nAccount 035101\nReference: Donation for Yeshivat Tiferet Shlomo",
    statusPledge: "Not yet transferred",
    statusPaid: "Already transferred",
  },
};

const form = document.querySelector("#donation-form");
const success = document.querySelector("#success");
const errorBox = document.querySelector("#form-error");
const toast = document.querySelector("#toast");
const customWrap = document.querySelector("#custom-amount-wrap");
const receiptFields = document.querySelector("#receipt-fields");
let lang = "he";
let selectedAmount = null;

function t(key) {
  return STRINGS[lang][key] || key;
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
    if (pack[key]) node.textContent = pack[key];
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((node) => {
    const key = node.getAttribute("data-i18n-alt");
    if (pack[key]) node.alt = pack[key];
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
}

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

function currentAmount() {
  if (selectedAmount === "custom") {
    return Number(document.querySelector("#customAmount").value);
  }
  return Number(selectedAmount);
}

function validate() {
  const name = form.fullName.value.trim();
  const phone = form.phone.value.trim();
  const email = form.email.value.trim();
  const amount = currentAmount();
  const wantsReceipt = form.receipt.checked;
  form.querySelectorAll(".is-invalid").forEach((node) => node.classList.remove("is-invalid"));

  if (name.length < 2) {
    form.fullName.classList.add("is-invalid");
    return t("err.required");
  }
  if (phone.replace(/\D/g, "").length < 9) {
    form.phone.classList.add("is-invalid");
    return t("err.phone");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    form.email.classList.add("is-invalid");
    return t("err.email");
  }
  if (!Number.isFinite(amount) || amount < 1) {
    if (selectedAmount === "custom") form.customAmount.classList.add("is-invalid");
    return t("err.amount");
  }
  if (wantsReceipt && !validIsraeliId(form.nationalId.value)) {
    form.nationalId.classList.add("is-invalid");
    return t("err.id");
  }
  if (wantsReceipt && form.address.value.trim().length < 4) {
    form.address.classList.add("is-invalid");
    return t("err.address");
  }
  return "";
}

function dedicationLabel() {
  const value = form.dedication.value;
  const key = {
    general: "ded.general",
    memory: "ded.memory",
    refuah: "ded.refuah",
    hatzlacha: "ded.hatzlacha",
    simcha: "ded.simcha",
  }[value];
  return t(key);
}

async function sendDonation(payload) {
  const email = (window.DONATION_CONFIG && window.DONATION_CONFIG.recipientEmail || "").trim();
  if (!email) {
    const error = new Error("missing-email");
    error.code = "noconfig";
    throw error;
  }
  const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(email)}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });
  if (!response.ok) throw new Error("send-failed");
  const data = await response.json().catch(() => ({}));
  if (data.success === false || data.success === "false") throw new Error("send-failed");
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
  const submit = form.querySelector('[type="submit"]');
  const submitLabel = submit.querySelector("span");
  submit.disabled = true;
  submitLabel.textContent = t("form.sending");
  const status = form.status.value === "paid" ? t("statusPaid") : t("statusPledge");
  const payload = {
    _subject: lang === "he" ? "פנייה חדשה מדף התרומות" : "New donation note from the landing page",
    _template: "table",
    _captcha: "false",
    _replyto: form.email.value.trim(),
    שם: form.fullName.value.trim(),
    טלפון: form.phone.value.trim(),
    אימייל: form.email.value.trim(),
    "סכום בשקלים": String(currentAmount()),
    סטטוס: status,
    הקדשה: dedicationLabel(),
    "שם להקדשה": form.dedicationName.value.trim() || "—",
    "קבלה לפי סעיף 46": form.receipt.checked ? "כן" : "לא",
    "תעודת זהות": form.receipt.checked ? form.nationalId.value.trim() : "—",
    כתובת: form.receipt.checked ? form.address.value.trim() : "—",
    הערה: form.notes.value.trim() || "—",
    "שפת הטופס": lang === "he" ? "עברית" : "English",
  };
  try {
    await sendDonation(payload);
    form.hidden = true;
    success.hidden = false;
  } catch (error) {
    showError(error.code === "noconfig" ? t("err.noconfig") : t("err.send"));
    submit.disabled = false;
    submitLabel.textContent = t("form.submit");
  }
});

document.querySelector("#again").addEventListener("click", () => {
  form.reset();
  selectedAmount = null;
  document.querySelectorAll(".amounts button").forEach((button) => button.classList.remove("is-selected"));
  customWrap.hidden = true;
  receiptFields.hidden = true;
  document.querySelector("#dedication-name-wrap").hidden = true;
  success.hidden = true;
  form.hidden = false;
  const submit = form.querySelector('[type="submit"]');
  submit.disabled = false;
  submit.querySelector("span").textContent = t("form.submit");
});

form.dedication.addEventListener("change", () => {
  document.querySelector("#dedication-name-wrap").hidden = form.dedication.value === "general";
});

document.querySelector("#amounts").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  selectedAmount = button.dataset.amount;
  document.querySelectorAll(".amounts button").forEach((item) => {
    item.classList.toggle("is-selected", item === button);
  });
  const custom = selectedAmount === "custom";
  customWrap.hidden = !custom;
  if (custom) document.querySelector("#customAmount").focus();
});

form.receipt.addEventListener("change", () => {
  receiptFields.hidden = !form.receipt.checked;
});

document.querySelector("#copy-bank").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(t("bankText"));
    toast.hidden = false;
    toast.textContent = t("bank.copied");
    window.setTimeout(() => {
      toast.hidden = true;
    }, 2200);
  } catch (err) {
    toast.hidden = false;
    toast.textContent = t("bankText");
  }
});

document.querySelectorAll(".lang button").forEach((button) => {
  button.addEventListener("click", () => applyLanguage(button.dataset.lang));
});

document.addEventListener("scroll", () => {
  document.querySelector(".site-header").classList.toggle("is-stuck", window.scrollY > 8);
}, { passive: true });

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

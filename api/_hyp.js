// Hyp Pay payment page (https://developers.hyp.co.il/pay).
// Credentials are environment variables, never part of the site code. They are
// in the Hyp portal under הגדרות → דף תשלום ו־API → אימות:
//   HYP_TERMINAL (Masof), HYP_API_KEY (KEY), HYP_PASSP (PassP)
// The success and error pages are set in the same portal, both to
// https://<site>/api/payment-return.

const BASE_URL = "https://pay.hyp.co.il/p/";

function credentials() {
  const { HYP_TERMINAL, HYP_API_KEY, HYP_PASSP } = process.env;
  const missing = Object.entries({ HYP_TERMINAL, HYP_API_KEY, HYP_PASSP })
    .filter(([, value]) => !value)
    .map(([name]) => name);
  if (missing.length) throw new Error(`Hyp environment variables are not set: ${missing.join(", ")}`);
  return { Masof: HYP_TERMINAL, KEY: HYP_API_KEY, PassP: HYP_PASSP };
}

async function call(query) {
  const response = await fetch(`${BASE_URL}?${query}`);
  if (!response.ok) throw new Error(`Hyp HTTP ${response.status}`);
  return (await response.text()).trim();
}

// Hyp returns the signed parameters; appended to the base URL they form the
// payment page. Card details are entered there and never reach this site.
export async function createPaymentPage({ order, amount, lang, bid }) {
  const [firstName, ...lastName] = bid.fullName.split(/\s+/);
  const query = new URLSearchParams({
    action: "APISign",
    What: "SIGN",
    Sign: "True",
    ...credentials(),
    Amount: String(amount),
    Coin: "1",
    Tash: "1",
    Order: order,
    Info: "דמי רישום למכרז על שם בית המדרש",
    PageLang: lang === "en" ? "ENG" : "HEB",
    UserId: bid.nationalId,
    ClientName: firstName,
    ClientLName: lastName.join(" "),
    email: bid.email,
    cell: bid.phone.replace(/\D/g, ""),
    UTF8: "True",
    UTF8out: "True",
  });
  const signed = await call(query);
  if (signed.startsWith("<")) {
    const text = signed.replace(/<(style|script)[\s\S]*?<\/\1>/gi, "").replace(/<[^>]+>/g, " ");
    throw new Error(`Hyp returned an error page: ${text.replace(/[^\x20-\x7e]+/g, " ").replace(/\s+/g, " ").trim()}`);
  }
  const result = new URLSearchParams(signed);
  if (!result.get("signature")) throw new Error(`Hyp signing failed: CCode=${result.get("CCode")}`);
  return `${BASE_URL}?${signed}`;
}

// `rawQuery` is the query string of the redirect exactly as received: Hyp
// checks its signature over the parameters in their original order.
export async function verifyPayment(rawQuery) {
  const creds = new URLSearchParams({ action: "APISign", What: "VERIFY", ...credentials() });
  const answer = new URLSearchParams(await call(`${creds}&${rawQuery}`));
  return answer.get("CCode") === "0";
}

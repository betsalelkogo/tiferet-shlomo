// Checks the Cardcom credentials without charging anything or printing them:
//   node --env-file=.env scripts/cardcom-check.mjs
// It asks Cardcom to create a 1 ₪ payment page; getting a page link back means
// the terminal number and ApiName are accepted. The page is never opened.
import { createPaymentPage } from "../api/_cardcom.js";

for (const name of ["CARDCOM_TERMINAL", "CARDCOM_API_NAME", "SITE_URL"]) {
  console.log(`${process.env[name] ? "✓" : "✗"} ${name}`);
}

const site = (process.env.SITE_URL || "https://example.org").replace(/\/$/, "");
try {
  await createPaymentPage({
    order: "credentials-check",
    amount: 1,
    lang: "he",
    bid: { fullName: "בדיקה", nationalId: "000000000", email: "check@example.com", phone: "0500000000" },
    returnUrl: `${site}/api/payment-return`,
    webhookUrl: `${site}/api/payment-notify`,
    receipt: false,
  });
  console.log("✓ Cardcom accepted the credentials and created a test page (nothing was charged)");
} catch (error) {
  console.error("✗", error.message);
  process.exitCode = 1;
}

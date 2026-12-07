// Checks the Hyp Pay credentials without charging anything or printing them:
//   node --env-file=.env scripts/hyp-check.mjs
// It asks Hyp to sign a payment page; a signature means the terminal, API key
// and PassP are accepted. The page itself is never opened.
import { createPaymentPage } from "../api/_hyp.js";

for (const name of ["HYP_TERMINAL", "HYP_API_KEY", "HYP_PASSP"]) {
  console.log(`${process.env[name] ? "✓" : "✗"} ${name}`);
}
const terminal = process.env.HYP_TERMINAL || "";
if (terminal && !/^\d{10}$/.test(terminal)) {
  console.log(`✗ HYP_TERMINAL has ${terminal.length} characters; a Hyp Pay terminal (Masof) is 10 digits, e.g. 0010345518`);
}

try {
  await createPaymentPage({
    order: "credentials-check",
    amount: 1,
    lang: "he",
    bid: { fullName: "בדיקה", nationalId: "000000000", email: "check@example.com", phone: "0500000000" },
  });
  console.log("✓ Hyp accepted the credentials and signed a test page (nothing was charged)");
} catch (error) {
  console.error("✗", error.message);
  process.exitCode = 1;
}

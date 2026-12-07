import { ensureSchema } from "./_db.js";
import { settlePayment } from "./_auction.js";

// Hyp sends the donor here after the payment page (set as both the success and
// the error page in the Hyp portal). The bid is settled only after Hyp confirms
// the redirect's signature, then the donor goes back to the site with the outcome.
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const rawQuery = (req.url || "").split("?")[1] || "";
  let outcome = { payment: "failed" };
  try {
    await ensureSchema();
    outcome = await settlePayment(rawQuery);
  } catch (error) {
    console.error("payment return failed", error);
  }
  const query = new URLSearchParams(
    Object.entries(outcome).map(([key, value]) => [key, String(value ?? "")]),
  );
  res.setHeader("Location", `/?${query}#bid`);
  return res.status(303).end();
}

import { ensureSchema } from "./_db.js";
import { settlePayment } from "./_auction.js";

// Cardcom sends the donor here after the payment page (success or failure).
// The bid is settled from Cardcom's own record, then the donor goes back to
// the site with the outcome in the query string.
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  let outcome = { payment: "failed" };
  try {
    await ensureSchema();
    outcome = await settlePayment(req.query?.bid);
  } catch (error) {
    console.error("payment return failed", error);
  }
  const query = new URLSearchParams(
    Object.entries(outcome).map(([key, value]) => [key, String(value ?? "")]),
  );
  res.setHeader("Location", `/?${query}#bid`);
  return res.status(303).end();
}

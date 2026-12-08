import { ensureSchema } from "./_db.js";
import { bidIdFromOrder, settlePayment } from "./_auction.js";

// Cardcom's webhook: reports the payment server to server, so a bid is
// recorded even if the donor closes the browser before returning to the site.
// The report itself is not trusted; settlePayment() asks Cardcom again.
// Anything but HTTP 200 makes Cardcom retry later.
export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).end();
  }
  let body = req.body || {};
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch (err) {
      body = Object.fromEntries(new URLSearchParams(body));
    }
  }
  try {
    await ensureSchema();
    await settlePayment(bidIdFromOrder(body.ReturnValue));
  } catch (error) {
    console.error("payment notify failed", error);
    return res.status(500).end();
  }
  return res.status(200).send("OK");
}

import { createPaymentPage } from "./_cardcom.js";
import { ensureSchema } from "./_db.js";
import {
  confirmBid,
  feeAlreadyPaid,
  insertPending,
  isClosed,
  leadingAmount,
  minimumAfter,
  paymentOrder,
  readBid,
  rules,
  savePaymentTx,
} from "./_auction.js";

// SITE_URL pins the return addresses in production; otherwise they follow the request.
function siteUrl(req) {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/$/, "");
  const proto = req.headers["x-forwarded-proto"] || "https";
  return `${proto}://${req.headers["x-forwarded-host"] || req.headers.host}`;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ reason: "method" });
  }
  res.setHeader("Cache-Control", "no-store");

  const bid = readBid(typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body);
  if (!bid) return res.status(400).json({ reason: "invalid" });
  if (isClosed()) return res.status(409).json({ reason: "closed" });

  try {
    await ensureSchema();
    const min = minimumAfter(await leadingAmount());
    if (bid.amount < min) return res.status(409).json({ reason: "outbid", min });

    const feeWaived = await feeAlreadyPaid(bid.nationalId);
    const id = await insertPending(bid);

    if (feeWaived) {
      const result = await confirmBid(id, "fee-paid-earlier");
      if (!result.ok) return res.status(409).json({ reason: result.reason, min: result.min });
      return res.status(200).json({ ok: true, confirmed: true, feeWaived, amount: bid.amount, previous: result.previous });
    }

    if (rules.payment === "mock") {
      const result = await confirmBid(id, "mock");
      if (!result.ok) return res.status(409).json({ reason: result.reason, min: result.min });
      return res.status(200).json({ ok: true, confirmed: true, amount: bid.amount, previous: result.previous });
    }

    if (rules.payment === "cardcom") {
      const site = siteUrl(req);
      const page = await createPaymentPage({
        order: paymentOrder(id),
        amount: rules.registrationFee,
        lang: bid.lang,
        bid,
        returnUrl: `${site}/api/payment-return?bid=${id}`,
        webhookUrl: `${site}/api/payment-notify`,
        receipt: rules.donationReceipt,
      });
      await savePaymentTx(id, page.lowProfileId);
      return res.status(200).json({ ok: true, paymentUrl: page.url });
    }

    return res.status(501).json({ reason: "payment-not-configured" });
  } catch (error) {
    console.error("bid failed", error);
    return res.status(500).json({ reason: "server" });
  }
}

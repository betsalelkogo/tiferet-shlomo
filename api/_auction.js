import "../config.js";
import { paymentResult } from "./_cardcom.js";
import { query, transaction } from "./_db.js";

const config = globalThis.AUCTION_CONFIG;

export const rules = {
  startPrice: config.startPrice,
  minIncrement: config.minIncrement,
  registrationFee: config.registrationFee,
  donationReceipt: Boolean(config.donationReceipt),
  endsAt: Date.parse(config.endsAt),
  payment: config.payment,
};

// Guards against typos like an extra zero; far above any realistic bid.
const MAX_BID = 100_000_000;
// Serializes confirmations so two payments cannot both take the same step.
const CONFIRM_LOCK = 4224;

export function isClosed(now = Date.now()) {
  return now >= rules.endsAt;
}

export async function leadingAmount() {
  const [row] = await query("select max(amount) as top from bids where status = 'confirmed'");
  return row && row.top !== null ? Number(row.top) : null;
}

export function minimumAfter(top) {
  return top === null ? rules.startPrice : top + rules.minIncrement;
}

export async function publicBids() {
  const rows = await query(
    `select amount, (extract(epoch from confirmed_at) * 1000)::bigint as at
     from bids where status = 'confirmed' order by amount desc`,
  );
  return rows.map((row) => ({ amount: Number(row.amount), at: Number(row.at) }));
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

export function readBid(body) {
  const text = (value, max) => String(value ?? "").trim().slice(0, max);
  const bid = {
    amount: Number(body?.amount),
    chosenName: text(body?.chosenName, 40),
    fullName: text(body?.fullName, 120),
    phone: text(body?.phone, 30),
    email: text(body?.email, 200),
    nationalId: text(body?.nationalId, 12),
    lang: body?.lang === "en" ? "en" : "he",
  };
  const valid =
    Number.isInteger(bid.amount) &&
    bid.amount > 0 &&
    bid.amount <= MAX_BID &&
    bid.chosenName.length >= 2 &&
    bid.fullName.length >= 2 &&
    bid.phone.replace(/\D/g, "").length >= 9 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(bid.email) &&
    validIsraeliId(bid.nationalId);
  if (!valid) return null;
  return { ...bid, nationalId: bid.nationalId.replace(/\D/g, "").padStart(9, "0") };
}

// A bidder pays the registration fee once; an earlier bid paid through the
// current payment method (confirmed or outbid after paying) covers later bids.
// With real payments, simulated "mock" payments from testing never count.
export async function feeAlreadyPaid(nationalId) {
  const paidRef = rules.payment === "mock" ? "%" : `${rules.payment}:%`;
  const [row] = await query(
    `select exists (
       select 1 from bids
       where payment_ref like $2
         and lpad(regexp_replace(national_id, '[^0-9]', '', 'g'), 9, '0') = $1
     ) as paid`,
    [nationalId, paidRef],
  );
  return Boolean(row && row.paid);
}

export async function insertPending(bid) {
  const [row] = await query(
    `insert into bids (amount, chosen_name, full_name, phone, email, national_id, lang)
     values ($1, $2, $3, $4, $5, $6, $7) returning id`,
    [bid.amount, bid.chosenName, bid.fullName, bid.phone, bid.email, bid.nationalId, bid.lang],
  );
  return row.id;
}

// Called once the payment for a pending bid is confirmed. The amount is
// checked again here, under a lock, against the bids confirmed so far.
export async function confirmBid(id, paymentRef) {
  const [, before, updated] = await transaction([
    ["select pg_advisory_xact_lock($1::bigint)", [CONFIRM_LOCK]],
    ["select max(amount) as top from bids where status = 'confirmed'"],
    [
      `update bids set status = 'confirmed', payment_ref = $2, confirmed_at = now()
       where id = $1::bigint and status = 'pending' and now() < $3::timestamptz
         and amount >= coalesce(
           (select max(amount) from bids where status = 'confirmed') + $4::int,
           $5::int)
       returning amount`,
      [id, paymentRef, new Date(rules.endsAt).toISOString(), rules.minIncrement, rules.startPrice],
    ],
  ]);
  const previous = before[0] && before[0].top !== null ? Number(before[0].top) : null;
  if (updated.length > 0) return { ok: true, previous };

  await query(
    "update bids set status = 'rejected', payment_ref = $2 where id = $1::bigint and status = 'pending'",
    [id, paymentRef],
  );
  const top = await leadingAmount();
  return { ok: false, reason: isClosed() ? "closed" : "outbid", min: minimumAfter(top) };
}

export function paymentOrder(id) {
  return `bid-${id}`;
}

export function bidIdFromOrder(order) {
  return /^bid-(\d+)$/.exec(String(order || ""))?.[1] || null;
}

export async function savePaymentTx(id, txId) {
  await query("update bids set payment_tx = $2 where id = $1::bigint", [id, txId]);
}

async function bidStatus(id) {
  const [row] = await query("select amount, lang, status, payment_tx from bids where id = $1::bigint", [id]);
  return row || null;
}

// Settles a bid that went to the Cardcom page. Called from the donor's return
// and from Cardcom's webhook, possibly both at once or more than once.
// Returns the outcome for the donor: success, outbid, closed or failed.
export async function settlePayment(id) {
  if (!/^\d+$/.test(String(id || ""))) return { payment: "failed" };
  const bid = await bidStatus(id);
  if (!bid || !bid.payment_tx) return { payment: "failed" };
  const base = { lang: bid.lang, amount: Number(bid.amount) };
  if (bid.status === "confirmed") return { ...base, payment: "success" };
  if (bid.status === "rejected") return { ...base, payment: isClosed() ? "closed" : "outbid" };

  const status = await paymentResult(bid.payment_tx);
  const valid = status.paid && status.order === paymentOrder(id) && status.amount === rules.registrationFee;
  if (!valid) return { ...base, payment: "failed" };

  const result = await confirmBid(id, `cardcom:${status.transactionId || bid.payment_tx}`);
  if (result.ok) return { ...base, payment: "success", previous: result.previous ?? "" };
  const after = await bidStatus(id);
  if (after && after.status === "confirmed") return { ...base, payment: "success" };
  return { ...base, payment: result.reason };
}

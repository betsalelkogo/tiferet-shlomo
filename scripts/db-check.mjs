// Checks the Neon connection without writing any bids:
//   node --env-file=.env scripts/db-check.mjs
import { ensureSchema, query } from "../api/_db.js";
import { leadingAmount, minimumAfter, publicBids, rules } from "../api/_auction.js";

try {
  await ensureSchema();
  console.log("✓ connected, table \"bids\" is ready");

  const bids = await publicBids();
  const top = await leadingAmount();
  console.log(`✓ ${bids.length} confirmed bids, leading: ${top ?? "none"}, next minimum: ${minimumAfter(top)}`);
  console.log(`  auction closes ${new Date(rules.endsAt).toISOString()}, payment: ${rules.payment}`);

  await query(
    `explain insert into bids (amount, chosen_name, full_name, phone, email, national_id, lang)
     values ($1, $2, $3, $4, $5, $6, $7)`,
    [700000, "test", "test", "0500000000", "a@b.co", "123456782", "he"],
  );
  await query(
    `explain update bids set status = 'confirmed', payment_ref = $2, confirmed_at = now()
     where id = $1::bigint and status = 'pending' and now() < $3::timestamptz
       and amount >= coalesce((select max(amount) from bids where status = 'confirmed') + $4::int, $5::int)`,
    [1, "check", new Date(rules.endsAt).toISOString(), rules.minIncrement, rules.startPrice],
  );
  console.log("✓ insert and confirm queries are valid (checked with EXPLAIN, nothing written)");
} catch (error) {
  console.error("✗", error.message);
  process.exitCode = 1;
}

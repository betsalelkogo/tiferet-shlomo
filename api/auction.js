import { ensureSchema } from "./_db.js";
import { publicBids, rules } from "./_auction.js";

// Public auction state: amounts and times only, never bidder details.
export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ reason: "method" });
  }
  try {
    await ensureSchema();
    const bids = await publicBids();
    res.setHeader("Cache-Control", "public, s-maxage=5, stale-while-revalidate=10");
    return res.status(200).json({ bids, endsAt: new Date(rules.endsAt).toISOString() });
  } catch (error) {
    console.error("auction state failed", error);
    return res.status(500).json({ reason: "server" });
  }
}

// Auction state. In "demo" mode bids live in localStorage; in "live" mode the
// server is the only source of truth and the browser just reads and redirects.
const Auction = (() => {
  const config = window.AUCTION_CONFIG || {};
  const DEMO_KEY = "tsh-auction-demo";
  const POLL_MS = 15000;
  const listeners = new Set();
  let live = config.mode === "live";
  let state = { bids: [], endsAt: Date.parse(config.endsAt) || null };

  function minimumBid() {
    const top = leading();
    return top ? top.amount + config.minIncrement : config.startPrice;
  }

  function leading() {
    return state.bids.reduce((best, bid) => (!best || bid.amount > best.amount ? bid : best), null);
  }

  function isClosed(now = Date.now()) {
    return Boolean(state.endsAt) && now >= state.endsAt;
  }

  function emit() {
    listeners.forEach((fn) => fn(state));
  }

  function demoSeed() {
    const hour = 3600 * 1000;
    const now = Date.now();
    return {
      bids: [
        { amount: 650000, at: now - 52 * hour },
        { amount: 675000, at: now - 30 * hour },
        { amount: 725000, at: now - 5 * hour },
      ],
      endsAt: Date.parse(config.endsAt) || null,
    };
  }

  function demoLoad() {
    try {
      const saved = JSON.parse(localStorage.getItem(DEMO_KEY));
      if (saved && Array.isArray(saved.bids)) return { bids: saved.bids, endsAt: Date.parse(config.endsAt) || null };
    } catch (err) {
      /* fall through to seed */
    }
    return demoSeed();
  }

  function demoSave() {
    try {
      localStorage.setItem(DEMO_KEY, JSON.stringify(state));
    } catch (err) {
      /* private mode */
    }
  }

  // `fresh` skips the few seconds of CDN caching on the state endpoint.
  async function liveLoad(fresh) {
    const url = `${config.apiBase}/auction${fresh ? `?t=${Date.now()}` : ""}`;
    const response = await fetch(url, { headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error("auction-load-failed");
    const data = await response.json();
    return {
      bids: (data.bids || []).map((bid) => ({ amount: Number(bid.amount), at: Number(bid.at) })),
      endsAt: Date.parse(data.endsAt) || null,
    };
  }

  async function refresh(fresh = false) {
    state = live ? await liveLoad(fresh) : demoLoad();
    emit();
  }

  // Demo: the caller has already confirmed the (simulated) payment.
  function placeDemoBid(amount) {
    const now = Date.now();
    if (isClosed(now)) return { ok: false, reason: "closed" };
    if (amount < minimumBid()) return { ok: false, reason: "outbid" };
    state.bids.push({ amount, at: now });
    demoSave();
    emit();
    return { ok: true };
  }

  // Live: the server re-checks the amount when the payment is confirmed,
  // so two people paying at once cannot both win the same step.
  async function startLiveBid(details) {
    const response = await fetch(`${config.apiBase}/bids`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(details),
    });
    const data = await response.json().catch(() => ({}));
    if (response.ok && data.paymentUrl) {
      window.location.assign(data.paymentUrl);
      return { ok: true, redirecting: true };
    }
    await refresh(true).catch(() => {});
    if (response.ok && data.confirmed) {
      return { ok: true, confirmed: true, previous: data.previous ?? null, feeWaived: Boolean(data.feeWaived) };
    }
    return { ok: false, reason: data.reason || "send" };
  }

  function resetDemo() {
    try {
      localStorage.removeItem(DEMO_KEY);
    } catch (err) {
      /* private mode */
    }
    state = demoSeed();
    emit();
  }

  function watchDemoStorage() {
    window.addEventListener("storage", (event) => {
      if (event.key === DEMO_KEY) refresh();
    });
  }

  // Without a reachable server (e.g. a plain local static server) the page
  // falls back to the in-browser demo instead of showing an empty auction.
  async function start() {
    if (!live) {
      watchDemoStorage();
      return refresh();
    }
    try {
      await refresh();
      window.setInterval(() => refresh().catch(() => {}), POLL_MS);
    } catch (err) {
      console.warn("Auction server unavailable, using the in-browser demo.", err);
      live = false;
      watchDemoStorage();
      await refresh();
    }
  }

  return {
    config,
    get state() {
      return state;
    },
    get isDemo() {
      return !live;
    },
    leading,
    minimumBid,
    isClosed,
    placeDemoBid,
    startLiveBid,
    resetDemo,
    start,
    subscribe(fn) {
      listeners.add(fn);
    },
  };
})();

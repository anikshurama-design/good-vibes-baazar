(async () => {
  const show = (t, p, b = "") => { document.getElementById("t-title").textContent = t; document.getElementById("t-text").textContent = p; document.getElementById("t-bag").textContent = b; };
  const id = new URLSearchParams(location.search).get("session_id");
  if (!id) return show("No order to show here.", "If you placed an order and need help, message @goodvibesbazaar on WhatsApp.");
  try {
    const r = await fetch("/api/order-status?session_id=" + encodeURIComponent(id));
    const o = await r.json();
    if (r.ok && o.paid) { try { localStorage.removeItem(KEY); } catch {}
      return show("Thank you!", (o.test ? "This was a test order, so no money was taken. " : "Your payment went through. ") + "We'll get your good vibes ready.", `Your goodies: ${o.goodies}. Gift bag: ${o.style}.`); }
    if (r.ok) return show("Your payment isn't finished.", "You haven't been charged yet. Go back to checkout to try again, or message @goodvibesbazaar on WhatsApp.");
  } catch {}
  show("We couldn't check your order.", "Please don't pay again yet. Message @goodvibesbazaar on WhatsApp and we'll look it up for you.");
})();

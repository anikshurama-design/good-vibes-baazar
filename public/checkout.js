const $ = id => document.getElementById(id);
const bag = loadBag(), ready = isComplete(bag), sub = subtotal(bag);

function item(x, title, note) {
  return el("div", { className: "item" }, x ? el("img", { src: `images/${x.id}.jpg`, alt: "" }) : el("i"),
    el("p", {}, el("b", { textContent: title }), el("span", { textContent: note })));
}
const style = GVB.styles.find(s => s.id === bag.style), picked = GVB.goodies.filter(g => bag.items[g.id]);
$("c-name").textContent = plural(countItems(bag));
$("c-price").textContent = $("c-sub").textContent = money(sub);
$("c-inc").textContent = `${money(GVB.goodiePrice)} each · gift bag included free`;
$("c-items").append(...picked.map(g => item(g, g.name, `${bag.items[g.id]} × ${money(GVB.goodiePrice)} = ${money(bag.items[g.id] * GVB.goodiePrice)}`)),
  item(style, style ? style.name : "Gift bag", style ? "Gift bag · Free" : "Not chosen yet"));

const fee = GVB.deliveryFee, tbc = "To be confirmed";
$("c-del").textContent = fee === null ? tbc : fee === 0 ? "Free" : money(fee);
$("c-tax").textContent = GVB.tax === "none" ? "$0" : GVB.tax === "stripe" ? "Added at payment" : tbc;
const known = fee !== null && GVB.tax !== "undecided";
$("c-total").textContent = known ? money(sub + fee) : tbc;
if (GVB.tax === "stripe") $("c-total-l").textContent = "Total before tax";
$("clar").hidden = known;
if (!ready) { $("pay").firstElementChild.textContent = "Choose items first"; $("pay").type = "button"; $("pay").onclick = () => location.href = "build.html"; }

const fail = m => { $("err").textContent = m; $("err").hidden = false; };
$("form").onsubmit = async e => {
  e.preventDefault();
  if (!ready) return;
  const btn = $("pay"), text = btn.firstElementChild;
  btn.disabled = true; text.textContent = "One moment…"; $("err").hidden = true;
  try {
    const r = await fetch("/api/create-checkout", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bag, details: Object.fromEntries(new FormData(e.target)) }) });
    const out = await r.json().catch(() => ({}));
    if (r.ok && out.url) { location.href = out.url; return; }
    fail(out.error || "Checkout isn't connected yet. Please message @goodvibesbazaar on WhatsApp to order.");
  } catch { fail("We couldn't reach checkout. Check your connection and try again, or message @goodvibesbazaar on WhatsApp."); }
  btn.disabled = false; text.textContent = "Continue to payment";
};
// If the customer presses Back from Stripe, make the button work again.
addEventListener("pageshow", e => { if (e.persisted) location.reload(); });

// Shared helpers: remembers the customer's bag in their own browser.
const KEY = "gvb-bag-2";
const money = n => "$" + (Number.isInteger(n) ? n : n.toFixed(2));
const plural = n => n === 1 ? "1 goodie" : n + " goodies";

function loadBag() {
  let b = {};
  try { b = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}
  return cleanBag(b);
}
// Drops anything that isn't for sale and keeps amounts sensible.
function cleanBag(b) {
  const items = {};
  for (const [id, q] of Object.entries(b.items || {}))
    if (GVB.goodies.some(g => g.id === id && !g.soldOut) && Number.isInteger(q) && q > 0) items[id] = Math.min(q, GVB.maxOfEach);
  return { items, style: GVB.styles.some(s => s.id === b.style && !s.soldOut) ? b.style : null };
}
function saveBag(b) { try { localStorage.setItem(KEY, JSON.stringify(b)); } catch {} }
const countItems = b => Object.values(b.items).reduce((a, n) => a + n, 0);
const subtotal = b => countItems(b) * GVB.goodiePrice;
const isComplete = b => countItems(b) > 0 && !!b.style;
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };

document.querySelectorAll(".test-note").forEach(n => n.hidden = GVB.readyToSell);

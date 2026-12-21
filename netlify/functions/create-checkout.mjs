// Makes a Stripe payment page for the goodies in the customer's bag.
// Prices and rules come from catalog.js, never from the customer's browser.
import "../../public/catalog.js";
const { GVB } = globalThis;
const API = process.env.STRIPE_API_BASE || "https://api.stripe.com";
const reply = (status, body) => Response.json(body, { status });
const cents = n => String(Math.round(n * 100));

async function stripe(path, params, key) {
  const r = await fetch(`${API}/v1/${path}`, { method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(params) });
  const out = await r.json();
  if (!r.ok) throw new Error(out.error?.message || "Stripe error");
  return out;
}

export default async (req) => {
  if (req.method !== "POST") return reply(405, { error: "Not allowed" });
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return reply(503, { error: "Checkout isn't connected yet. Please message @goodvibesbazaar on WhatsApp to order." });
  const live = !key.includes("_test_");
  if (live && (!GVB.readyToSell || GVB.deliveryFee === null || GVB.tax === "undecided"))
    return reply(503, { error: "The shop isn't open for orders yet. Please message @goodvibesbazaar on WhatsApp." });

  let body;
  try { body = await req.json(); } catch { return reply(400, { error: "Something was missing. Please try again." }); }
  const want = body?.bag?.items && typeof body.bag.items === "object" ? Object.entries(body.bag.items) : [];
  const find = (list, id) => list.find(x => x.id === id && !x.soldOut);
  const items = want.map(([id, qty]) => ({ g: find(GVB.goodies, id), qty })), style = find(GVB.styles, body?.bag?.style);
  if (!items.length || !style || items.some(i => !i.g || !Number.isInteger(i.qty) || i.qty < 1 || i.qty > GVB.maxOfEach))
    return reply(400, { error: "Something in your bag isn't available anymore. Please go back and check your choices." });

  const d = {}; const raw = body.details || {};
  for (const [k, max] of Object.entries({ email: 200, phone: 30, first: 60, last: 60, line1: 150, line2: 100, city: 80, state: 2, zip: 10, message: 400 }))
    d[k] = String(raw[k] ?? "").trim().slice(0, max);
  if (!/^\S+@\S+\.\S+$/.test(d.email) || !d.first || !d.last || !d.line1 || !d.city || !/^[A-Z]{2}$/.test(d.state) || !/^\d{5}(-\d{4})?$/.test(d.zip))
    return reply(400, { error: "Please check your email and delivery address." });

  const total = items.reduce((n, i) => n + i.qty, 0);
  const meta = { total_goodies: String(total), bag_style: style.name, customer_phone: d.phone, gift_message: d.message };
  // Stripe allows 500 characters per note, so long lists are split up.
  let part = 1;
  for (const { g, qty } of items) {
    const text = `${qty} x ${g.name}`, k = () => "goodies" + (part > 1 ? "_" + part : "");
    if (meta[k()] && meta[k()].length + text.length > 480) part++;
    meta[k()] = meta[k()] ? `${meta[k()]}, ${text}` : text;
  }
  const ship = { "[name]": `${d.first} ${d.last}`, "[address][line1]": d.line1, "[address][line2]": d.line2, "[address][city]": d.city,
    "[address][state]": d.state, "[address][postal_code]": d.zip, "[address][country]": "US" };
  const origin = new URL(req.url).origin;
  const p = {
    mode: "payment",
    success_url: `${origin}/thank-you.html?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/checkout.html`,
    "payment_intent_data[receipt_email]": d.email,
  };
  const lines = items.map(({ g, qty }) => [g.name, qty, GVB.goodiePrice]);
  lines.push([`Gift bag: ${style.name}`, 1, 0]);
  lines.forEach(([name, qty, price], i) => {
    const l = `line_items[${i}]`;
    p[`${l}[quantity]`] = String(qty);
    p[`${l}[price_data][currency]`] = "usd";
    p[`${l}[price_data][unit_amount]`] = cents(price);
    p[`${l}[price_data][product_data][name]`] = name;
    if (GVB.tax === "stripe") p[`${l}[price_data][tax_behavior]`] = "exclusive";
  });
  for (const [k, v] of Object.entries(meta)) if (v) { p[`metadata[${k}]`] = v; p[`payment_intent_data[metadata][${k}]`] = v; }
  for (const [k, v] of Object.entries(ship)) if (v) p[`payment_intent_data[shipping]${k}`] = v;
  if (GVB.deliveryFee > 0) Object.assign(p, {
    "shipping_options[0][shipping_rate_data][type]": "fixed_amount",
    "shipping_options[0][shipping_rate_data][display_name]": "Delivery",
    "shipping_options[0][shipping_rate_data][fixed_amount][amount]": cents(GVB.deliveryFee),
    "shipping_options[0][shipping_rate_data][fixed_amount][currency]": "usd" });
  try {
    if (GVB.tax === "stripe") {
      const c = { email: d.email, name: ship["[name]"] };
      for (const [k, v] of Object.entries(ship)) if (v) { c[`shipping${k}`] = v; if (k.startsWith("[address]")) c[`address${k.slice(9)}`] = v; }
      p.customer = (await stripe("customers", c, key)).id;
      p["automatic_tax[enabled]"] = "true";
      if (GVB.deliveryFee > 0) p["shipping_options[0][shipping_rate_data][tax_behavior]"] = "exclusive";
    } else p.customer_email = d.email;
    return reply(200, { url: (await stripe("checkout/sessions", p, key)).url });
  } catch (e) {
    console.error("Stripe:", e.message);
    return reply(502, { error: "Payment couldn't start. You haven't been charged. Please try again or message @goodvibesbazaar on WhatsApp." });
  }
};
export const config = { path: "/api/create-checkout" };

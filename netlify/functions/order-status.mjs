// Lets the thank-you page check with Stripe that an order was really paid.
const API = process.env.STRIPE_API_BASE || "https://api.stripe.com";
export default async (req) => {
  const id = new URL(req.url).searchParams.get("session_id") || "";
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key || !/^cs_[A-Za-z0-9_]+$/.test(id)) return Response.json({ error: "Not found" }, { status: 404 });
  const r = await fetch(`${API}/v1/checkout/sessions/${id}`, { headers: { Authorization: `Bearer ${key}` } });
  if (!r.ok) return Response.json({ error: "Not found" }, { status: 404 });
  const s = await r.json(), m = s.metadata || {};
  return Response.json({ paid: s.payment_status === "paid", test: !s.livemode, goodies: Object.keys(m).filter(k => /^goodies(_\d+)?$/.test(k)).sort((a, b) => (+a.slice(8) || 1) - (+b.slice(8) || 1)).map(k => m[k]).join(", "), style: m.bag_style });
};
export const config = { path: "/api/order-status" };

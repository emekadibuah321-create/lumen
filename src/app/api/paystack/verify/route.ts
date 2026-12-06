// Confirms a payment with Paystack using the secret key, which never reaches the browser
export async function GET(req: Request) {
  const ref = new URL(req.url).searchParams.get("reference");
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!ref || !secret) return Response.json({ ok: false }, { status: 400 });
  const r = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(ref)}`, { headers: { Authorization: `Bearer ${secret}` }, cache: "no-store" });
  const j = await r.json();
  return Response.json({ ok: Boolean(j.status && j.data?.status === "success" && j.data.amount >= 150000) });
}

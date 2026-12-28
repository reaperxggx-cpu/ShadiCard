import { randomBytes } from "node:crypto";
const json = (d, s = 200) => Response.json(d, { status: s, headers: { "cache-control": "no-store" } });
const clean = (v, n = 300) => String(v ?? "").slice(0, n).trim();

async function redis(...cmd) {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) throw new Error("Database not connected. Add Upstash Redis in Vercel Storage, then redeploy.");
  const r = await fetch(url, { method: "POST", headers: { authorization: "Bearer " + token }, body: JSON.stringify(cmd) });
  const d = await r.json();
  if (d.error) throw new Error(d.error);
  return d.result;
}
const parse = v => v ? JSON.parse(v) : null;
const getGuest = async id => parse(await redis("HGET", "guests", id));
const putGuest = g => redis("HSET", "guests", g.code, JSON.stringify(g));
const getCard = async () => parse(await redis("GET", "card"));

async function handle(req) {
  const url = new URL(req.url);
  const body = req.method === "POST" ? await req.json().catch(() => ({})) : {};
  const action = body.action || url.searchParams.get("action");
  const code = clean(body.code || url.searchParams.get("code"), 20);

  if (action === "invite" || action === "doors") {
    const g = code && await getGuest(code);
    if (!g) return json({ error: "Invitation not found" }, 404);
    if (!body.preview) {
      const now = new Date().toISOString();
      if (action === "invite") { g.opens++; g.firstOpen ||= now; g.lastOpen = now; }
      else g.doors = now;
      await putGuest(g);
    }
    return json({ names: g.names, card: await getCard() });
  }

  const pass = process.env.ADMIN_PASSWORD;
  if (!pass || req.headers.get("x-admin") !== encodeURIComponent(pass)) return json({ error: "Wrong password" }, 401);

  if (action === "saveCard") { await redis("SET", "card", JSON.stringify(body.card)); return json({ ok: true }); }
  if (action === "saveGuest") {
    const id = code || randomBytes(5).toString("hex");
    const old = (await getGuest(id)) || { opens: 0 };
    const g = { ...old, code: id, names: (body.names || []).map(n => clean(n, 80)).filter(Boolean).slice(0, 4),
      count: Math.max(1, Number(body.count) || 1), phone: clean(body.phone, 20).replace(/\D/g, "") };
    if (!g.names.length) return json({ error: "Add at least one name" }, 400);
    await putGuest(g);
    return json(g);
  }
  if (action === "remove") { await redis("HDEL", "guests", code); return json({ ok: true }); }
  const guests = (await redis("HVALS", "guests")).map(parse);
  return json({ guests, card: await getCard() });
}

export default {
  async fetch(req) {
    try { return await handle(req); }
    catch (e) { console.error(e); return json({ error: e.message }, 500); }
  }
};

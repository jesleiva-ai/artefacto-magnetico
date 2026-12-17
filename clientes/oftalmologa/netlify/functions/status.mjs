// GET  /api/status          -> { minutes, message }   (público; vence solo al terminar el día)
// POST /api/status {minutes,message}  con header x-admin-token = ADMIN_TOKEN
import { getStore } from "@netlify/blobs";

const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
const today = () => new Intl.DateTimeFormat("sv-SE", { timeZone: process.env.TZ_CLINIC || "America/Argentina/Buenos_Aires" }).format(new Date());

export default async (req) => {
  const store = getStore("estado");
  if (req.method === "GET") {
    const st = await store.get("demora", { type: "json" });
    if (!st || st.date !== today()) return json({ minutes: 0 });
    return json({ minutes: st.minutes, message: st.message || "" });
  }
  if (req.method !== "POST") return json({ error: "método no permitido" }, 405);
  if (!process.env.ADMIN_TOKEN || req.headers.get("x-admin-token") !== process.env.ADMIN_TOKEN) return json({ error: "no autorizado" }, 401);
  let b; try { b = await req.json(); } catch { return json({ error: "json inválido" }, 400); }
  const minutes = Math.max(0, Math.min(480, parseInt(b.minutes, 10) || 0));
  await store.setJSON("demora", { date: today(), minutes, message: String(b.message || "").slice(0, 200), at: new Date().toISOString() });
  return json({ ok: true, minutes });
};

export const config = { path: "/api/status" };

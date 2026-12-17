// GET  /api/book?date=YYYY-MM-DD  -> { taken: ["09:00", ...] }
// POST /api/book {date,time,name,phone,email,...} -> guarda el turno y envía emails
import { getStore } from "@netlify/blobs";
import { sendMail, patientEmail, esc, prettyDate } from "./_lib.mjs";

const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "Content-Type": "application/json" } });
const DATE = /^\d{4}-\d{2}-\d{2}$/, TIME = /^\d{2}:\d{2}$/;

export default async (req) => {
  const store = getStore("turnos");

  if (req.method === "GET") {
    const q = new URL(req.url).searchParams;
    const date = q.get("date") || "";
    // listado completo del día (para la secretaria): requiere token
    if (q.get("list")) {
      if (!process.env.ADMIN_TOKEN || req.headers.get("x-admin-token") !== process.env.ADMIN_TOKEN) return json({ error: "no autorizado" }, 401);
      const { blobs } = await store.list({ prefix: `${q.get("list")}/` });
      const items = await Promise.all(blobs.map(b => store.get(b.key, { type: "json" })));
      return json({ items: items.filter(Boolean).sort((a, b) => a.time.localeCompare(b.time)) });
    }
    if (!DATE.test(date)) return json({ error: "fecha inválida" }, 400);
    const { blobs } = await store.list({ prefix: `${date}/` });
    return json({ taken: blobs.map(b => b.key.split("/")[1]) });
  }

  if (req.method !== "POST") return json({ error: "método no permitido" }, 405);

  let a; try { a = await req.json(); } catch { return json({ error: "json inválido" }, 400); }
  const ok = DATE.test(a.date) && TIME.test(a.time) && a.name?.length >= 3 && a.name.length < 120
    && /^\S+@\S+\.\S+$/.test(a.email || "") && (a.phone || "").length >= 6;
  if (!ok) return json({ error: "datos inválidos" }, 400);

  const key = `${a.date}/${a.time}`;
  if (await store.get(key)) return json({ error: "horario ocupado" }, 409);

  const appt = {
    date: a.date, time: a.time, service: String(a.service || "").slice(0, 80),
    name: a.name.trim(), phone: String(a.phone).slice(0, 40), email: a.email.trim(),
    coverage: String(a.coverage || "").slice(0, 80), first: String(a.first || "").slice(0, 40),
    notes: String(a.notes || "").slice(0, 500), reminded: false, createdAt: new Date().toISOString(),
  };
  await store.setJSON(key, appt);

  // emails: paciente + aviso a la doctora (no bloquean la reserva si fallan)
  await Promise.allSettled([
    sendMail({ to: appt.email, subject: `Turno confirmado · ${prettyDate(appt.date)} ${appt.time} h`, html: patientEmail(appt, "confirm") }),
    process.env.DOCTOR_EMAIL && sendMail({
      to: process.env.DOCTOR_EMAIL, subject: `Nuevo turno: ${appt.name} · ${prettyDate(appt.date)} ${appt.time}`,
      html: `<p><b>${esc(appt.name)}</b> · ${esc(appt.phone)} · ${esc(appt.email)}<br>${esc(prettyDate(appt.date))} ${esc(appt.time)} h · ${esc(appt.service)}<br>Cobertura: ${esc(appt.coverage) || "—"} · ${esc(appt.first)}<br>${esc(appt.notes)}</p>` }),
  ]);
  return json({ ok: true });
};

export const config = { path: "/api/book" };

// Corre solo una vez por día y avisa a los pacientes con turno MAÑANA.
import { getStore } from "@netlify/blobs";
import { sendMail, patientEmail } from "./_lib.mjs";

export default async () => {
  const tz = process.env.TZ_CLINIC || "America/Argentina/Buenos_Aires";
  const tomorrow = new Date(Date.now() + 24 * 3600e3);
  const date = new Intl.DateTimeFormat("sv-SE", { timeZone: tz }).format(tomorrow); // YYYY-MM-DD
  const store = getStore("turnos");
  const { blobs } = await store.list({ prefix: `${date}/` });
  let sent = 0;
  for (const b of blobs) {
    const a = await store.get(b.key, { type: "json" });
    if (!a || a.reminded) continue;
    if (await sendMail({ to: a.email, subject: `Recordatorio: mañana ${a.time} h con ${process.env.DOCTOR_NAME || "tu oftalmóloga"}`, html: patientEmail(a, "reminder") })) {
      await store.setJSON(b.key, { ...a, reminded: true }); sent++;
    }
  }
  console.log(`Recordatorios para ${date}: ${sent}/${blobs.length}`);
};

// todos los días a las 13:00 UTC (10:00 en Argentina)
export const config = { schedule: "0 13 * * *" };

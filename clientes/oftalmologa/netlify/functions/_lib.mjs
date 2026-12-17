// Utilidades compartidas: envío de emails con Resend y plantillas.
export const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));

export async function sendMail({ to, subject, html }) {
  const key = process.env.RESEND_API_KEY;
  if (!key) { console.warn("RESEND_API_KEY no configurada: no se envía email."); return false; }
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: process.env.FROM_EMAIL, to, subject, html }),
  });
  if (!r.ok) console.error("Resend error", r.status, await r.text());
  return r.ok;
}

const DIAS = ["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
const MESES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
export const prettyDate = d => { const x = new Date(d + "T12:00:00"); return `${DIAS[x.getDay()]} ${x.getDate()} de ${MESES[x.getMonth()]}`; };

export function patientEmail(a, kind) {
  const doc = esc(process.env.DOCTOR_NAME || "el consultorio");
  const addr = esc(process.env.CLINIC_ADDRESS || "");
  const head = kind === "reminder" ? "Te recordamos tu turno de mañana" : "Tu turno está confirmado";
  return `<div style="font-family:Arial,sans-serif;max-width:520px;margin:auto;color:#0e2a2f">
  <h2 style="color:#0b3b40">${head}</h2>
  <p>Hola ${esc(a.name.split(" ")[0])},</p>
  <p style="background:#f6f4ef;padding:16px;border-radius:12px;line-height:1.7">
    <b>${esc(prettyDate(a.date))}</b> a las <b>${esc(a.time)} h</b><br>
    ${esc(a.service)}<br>${doc}<br>${addr}</p>
  <p>${kind === "reminder" ? `Si no podés venir, avisanos al ${esc(process.env.CLINIC_PHONE || "consultorio")} así liberamos el horario. El día del turno, si la agenda se demora, lo publicamos en ${esc(process.env.SITE_URL || "nuestra web")}.` : "Te vamos a enviar un recordatorio el día anterior. Si necesitás cambiarlo, avisanos con 24 h de anticipación. Llegá unos minutos antes."}</p>
  <p style="font-size:12px;color:#5d7377">Llevá tus anteojos actuales y estudios previos, si los tenés.</p></div>`;
}

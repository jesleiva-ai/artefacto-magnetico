# Web de oftalmóloga — turnos online + recordatorios

## Qué incluye
- `index.html`: sitio completo (hero con ojo animado, servicios, sobre mí, agenda de 3 pasos, FAQ, ubicación, WhatsApp flotante, SEO local).
- `netlify/functions/book.mjs`: guarda turnos, evita dobles reservas, envía confirmación al paciente y aviso a la doctora.
- `netlify/functions/reminders.mjs`: cada día envía el recordatorio a quienes tienen turno mañana.

## Personalizar (5 minutos)
1. En `index.html`, bloque `CONFIG`: nombre, dirección, WhatsApp, horarios, servicios.
2. Reemplazar textos entre [corchetes], foto (`foto-doctora.jpg`), mapa y opiniones **reales**.
3. Cambiar colores en `:root`.

## Activar emails reales (gratis hasta 3.000/mes)
1. Crear cuenta en resend.com y verificar el dominio de la doctora.
2. En Netlify → Site settings → Environment variables:
   `RESEND_API_KEY`, `FROM_EMAIL` (ej. `Dra. Apellido <turnos@dominio.com>`), `DOCTOR_EMAIL`,
   `DOCTOR_NAME`, `CLINIC_ADDRESS`, `CLINIC_PHONE`, `SITE_URL`, `ADMIN_TOKEN` (clave para el panel /admin.html), `TZ_CLINIC` (ej. `America/Argentina/Buenos_Aires`).
3. Publicar (el sitio debe desplegarse con Netlify, no arrastrando solo el HTML).

Sin esas variables el sitio sigue funcionando en **modo demo** (guarda en el navegador, no envía mails).

## Para ver al paciente al instante
Los turnos quedan en Netlify Blobs (store `turnos`) y le llegan por mail a la doctora.

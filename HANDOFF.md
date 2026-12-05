# Handoff · Claude Trabaja por Ti (1/12/2026)

Leé este archivo primero en una sesión nueva. Dueña: Jesica (habla en voseo; el producto se vende en español neutro con "tú").

## Qué es
Infoproducto low ticket para mayores de 40: aprender a usar Claude en 7 días. Se vende fuera de Argentina con Hotmart y anuncios de Meta (estrategia Cash Trap / CBO del mentor, hyperflujo).

## Dónde está todo
| Pieza | Dónde |
|---|---|
| Landing | https://claude-trabaja-por-ti.netlify.app/ (fuente: `sitio/index.html` = `claude-7-dias.html`) |
| Portal del comprador | https://claude-trabaja-por-ti.netlify.app/portal/ (`sitio/portal/index.html`) |
| Bumps y upsell (páginas privadas) | `/portal/tutor-ia-8k3p/`, `/portal/plantillas-5q7w/`, `/portal/celular-2m9x/`, `/portal/servicio-ia-6t4r/` |
| Página de upsell (embudo Hotmart, con widget) | https://claude-trabaja-por-ti.netlify.app/oferta-especial/ |
| Creativos de anuncios | `anuncios/` (textos en `anuncios/TEXTOS.md`), también en `sitio/creativos-9h2v/` |
| Entregables Hotmart (PDF de acceso + imagen 600) | `entregables/` y `entregables/extras/` |
| Correos de recuperación de carritos | `entregables/RECUPERACION-CARRITOS.md` |
| Publicaciones orgánicas Facebook | `organico/` |
| Scripts generadores | `herramientas/` (entregables, mockup, anuncios, extras, orgánico) |
| Repo / rama | `jesleiva-ai/artefacto-magnetico`, rama `claude/intelligent-hopper-01titi` (PR draft #3) |

Netlify: sitio `claude-trabaja-por-ti` (id `a460fafc-b896-4bc5-af5f-4a12cf6cf858`). Deploy = zip de `sitio/` por API; el token está guardado como credencial del entorno "Default" (host api.netlify.com), no en el repo.

## Hotmart (USD, garantía 7 días, país principal EE. UU.)
| Producto | Rol | Precio | Checkout |
|---|---|---|---|
| Claude Trabaja por Ti · Método 7 Días | Principal | 19,99 | https://pay.hotmart.com/M108713999P?checkoutMode=10 |
| Tutor Personal IA | Bump | 9,99 | https://pay.hotmart.com/S108715611D |
| 50 Plantillas Listas | Bump | 9,99 | https://pay.hotmart.com/Q108715635J |
| Claude en tu Celular | Bump | 9,99 | https://pay.hotmart.com/L108715651I |
| Tu Primer Servicio con IA | Upsell (embudo 1 clic) | 34,90 | https://pay.hotmart.com/D108715668I |

- Los 3 bumps están en el checkout (verificado). Embudo de upsell armado con widget en `/oferta-especial/`.
- Recuperación de carritos: automatización en Hotmart Send (1 h, 1 día, 48 h) armada por Jesica.
- Ojo: "TU PRIMER SERVICIO CON IA" aparece duplicado en Hotmart, falta revisar cuál está en el embudo.
- Soporte: jesicanoelialeiva@gmail.com · WhatsApp +54 9 3496 46-0829 (botón en landing y portal).

## Meta
- Cuenta publicitaria: CUENTA PUBLICITARIA 01 (`2043795862912893`, USD). Página: "Claude para +40" (`1485245444670680`), sin Instagram propio.
- Píxel: "Claude Trabaja por Ti" `1012941831874693` (web en la landing + en Hotmart con API de conversiones y token configurado).
- Campaña: "CTPT · Cash Trap CBO · Ventas" `120250381434450491`, **PAUSADA el 3/12 con ok de Jesica**, presupuesto quedó en US$ 50/día CBO (bajarlo antes de reactivar), objetivo Compra.
- Conjunto `120250381435170491`: Advantage+ abierto, edad 40-65 sugerida, 13 países LATAM + EE. UU. (España sacada).
- 6 anuncios: A1 Inventario (el que más gasta), A2 Edad (muy buen CTR el 1/12), A3 Ritmo, A4 Rol, A5 Ingresos, A6 Carrusel.

## Resultados al 1/12
Total: US$ 54,45 gastados · 82 clics · 68 visitas a la landing · 26 inicios de pago · **1 venta** (Guatemala).
Diagnóstico: anuncios y landing andan muy bien (38% de visitas inician pago); se pierde casi todo en el checkout. Casi nadie deja su correo → se van al ver el checkout.

## Estado 5/12: migrado a Overmart (cobro con Whop)
- Público nuevo: hispanos con ingresos en dólares. Productos cargados por Jesica en Overmart; textos en `overmart/PRODUCTOS-OVERMART.md`.
- Píxel 1012941831874693 + token de API de conversiones cargados en Overmart.
- Checkout principal: https://whop.com/checkout/ch_oMthLGterpbqie7/ (sin `?session=`).
- Landing sin menciones a Hotmart, publicada en Netlify (misma URL de los anuncios) y en Overmart (`overmart/landing/index.html`).
- Meta: conjunto renombrado "CTPT · Abierto 40+ · Español US + CA" (US + CA, idioma español, 40-65 sugerido, Advantage+). Presupuesto US$ 35/día. A1 Inventario pausado. Activación programada para 00:00 ART del 6/12 (pedido por Jesica).
- Pendiente: bumps y upsell en Overmart (links para el portal `sitio/portal/` y `sitio/oferta-especial/`, que aún apuntan a Hotmart), compra de prueba, Instagram + 5 posts de `organico/`, Microsoft Clarity.

## Decisión 3/12: mudar de plataforma
Jesica decide dejar Hotmart y mudar "Claude Trabaja por Ti" a otra plataforma de checkout (el mentor señaló el checkout de Hotmart como el problema). Nombre de la plataforma por confirmar ("Overmart" según ella; no se encontró con ese nombre, pedir link).
Checklist para elegirla: cobro en MX/CO/CL/PE/US con medios locales y PayPal; precio final sin impuestos sorpresa; order bumps + upsell 1 clic; píxel Meta con API de conversiones; entrega automática; pago a Argentina y comisión; recuperación de carritos.
Al mudar: crear los 5 productos (textos en `entregables/extras/COPY-HOTMART.txt`), cambiar links de checkout en `sitio/index.html`, `sitio/portal/` y `sitio/oferta-especial/`, redeploy en Netlify, verificar píxel, bajar presupuesto a US$ 20 y reactivar priorizando A4 Rol / A2 Edad (solo con ok de Jesica).

## Actualización 3/12
- "Incluir impuesto" activado en los 5 productos (verificado IVA incluido en MX y CL).
- 2/12 se subió a US$ 50: 52 visitas, 7 inicios de pago, 1 venta con bump (EE. UU., vino de A4 Rol). A1 Inventario gastó US$ 50 sin ventas.
- Total 29/11–3/12: US$ 115 gastados, 2 ventas (~US$ 50 brutos), ~35 inicios de pago. Cuello de botella: de inicio de pago a compra (~6%).
- Campaña pausada. Próximo: revisar "Dinero Perdido" en Hotmart, hacer opcional el celular del checkout, reactivar luego con US$ 20 priorizando A4 Rol.

## Pendiente inmediato (en este orden, versión 1/12)
1. **Activar "Incluir impuesto"** en los 5 productos de Hotmart (Fijación de precios → ⋮ → Editar). Hotmart sumaba impuestos al precio y el comprador veía más que US$ 19,99. Es la sospecha principal del abandono.
2. Revisar en Hotmart → Ventas → **"Dinero Perdido"** (rechazados / pendientes / abandonos) y ver el checkout desde el celular.
3. Decisión de campaña: si no hay otra venta para la mañana del 2/12, proponer pausar hasta arreglar el checkout (regla del hyperflujo: 2 días en pérdida → revisar). No pausar sin su ok.
4. Revisar el producto duplicado "Tu Primer Servicio con IA".
5. Activar "Hotmart vende de nuevo" (recomendaciones automáticas) y la herramienta de pagos híbridos.
6. Más adelante: automatización de bienvenida para compradores con oferta de bumps; firma de correo de empresa (falta nombre, foto y logo); conectar MCP de Hotmart y Gmail en claude.ai/customize/connectors.

## Próximo proyecto
Nicho relaciones: "kit de traducción de conversación" + "traductor de hombres" (mini app). Definir subnicho, oferta a modelar y mercado. Hay en Hotmart un producto "Traductor de hombres - Sole".

## Reglas que pidió la dueña
- No gastar créditos de Higgsfield sin mostrarle antes qué se va a generar.
- No activar ni pausar campañas sin su ok explícito.
- Ir paso a paso y con capturas cuando la guiamos en Hotmart o Meta; se satura fácil.
- Nada de prueba social inventada ni promesas de ingresos.

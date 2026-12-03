---
name: contenido-claude40
description: Crea publicaciones para la página de Facebook "Claude para +40" (producto "Claude trabaja para ti") con su estilo visual propio, en formatos interactivos que generan comentarios (encuesta, quiz con respuesta, bingo, "¿cuántas te pasan?", chat con Claude, esto o aquello, mito o verdad, completa la frase, pedidos para copiar). Usar siempre que la dueña pida un post, carrusel, contenido, ideas para publicar, calendario o copys para su página, aunque no nombre la skill.
---

# Contenido "Claude para +40"

## Público y tono
- Personas de más de 40 años, emprendedoras o trabajadoras, que sienten que "llegaron tarde" a la tecnología.
- Tono cálido, cercano y sin tecnicismos. Se tutea ("tú"). Nunca condescendiente.
- Mensaje central: **la IA premia al que sabe qué pedir, y eso lo da la experiencia.**
- Sin promesas de dinero, cifras inventadas ni testimonios falsos. No usar el logo ni la marca de Anthropic: la página es independiente.

## Estrategia
- 80 % valor y 20 % invitación. Cada post termina con una **acción fácil**: comentar una letra, un número, un emoji o una palabra.
- Para vender: "Comenta **CLAUDE**" y la dueña envía el enlace de *Claude trabaja para ti* por Messenger.
- Alternar formatos y colores para que el feed no se vea repetido: no repetir tema de color en dos posts seguidos.

## Cómo generar las imágenes
1. Escribir un archivo JSON con una lista de posts (ver `ejemplos/interactivos.json`).
2. Ejecutar desde la raíz del proyecto:
   ```bash
   node .claude/skills/contenido-claude40/scripts/render.js <archivo.json> contenido-claude40/<carpeta>
   ```
3. Revisar las imágenes (contact sheet) y corregir cualquier texto que se salga. Imágenes de 1080×1350 (4:5, ideal para el feed del celular).
4. Escribir los copys (texto de la publicación) en un `.md` junto a las imágenes: gancho en la 1.ª línea, desarrollo corto con emojis moderados y una llamada a la acción.

## Formato del JSON
Cada post: `{ "id": "nombre-archivo", "tema": "noche|crema|durazno", "slides": [ ... ] }`.
Cada slide puede llevar `tema` (para cambiar de color), `tag` (etiqueta tipo sticker), `ask` (botón de acción abajo), `swipe: true` ("Desliza →") y `f` (frase al pie).
`*texto*` = resaltado en color de acento.

| `t` | Campos | Uso |
|---|---|---|
| `cover` | `h`, `s`, `hand` (letra manuscrita) | Portada / frase impactante |
| `poll` | `h`, `opts[]` (A, B, C…) | Encuesta o pregunta de quiz |
| `reveal` | `ans` (letra grande), `h`, `b` | Respuesta del quiz |
| `check` | `h`, `items[]` | "¿Cuántas te pasan?" |
| `chat` | `user`, `claude` (opcional) | Conversación simulada con Claude |
| `versus` | `h`, `left{t,b}`, `right{t,b}` | Esto o aquello |
| `bingo` | `h`, `cells[9]` (usar `"LIBRE"` en el centro) | Bingo |
| `myth` | `stamp` ("MITO"/"VERDAD"), `h`, `b` | Mito o verdad |
| `blank` | `h`, `hand` | Completa la frase |
| `prompt` | `n`, `h`, `p` (`[campos]` resaltados) | Pedido para copiar y pegar |
| `text` | `n`, `h`, `b` | Explicación |
| `cta` | `h`, `s` | Cierre con llamada a la acción |

## Ideas de formatos interactivos
- **Quiz con revelación** (portada, pregunta A/B, respuesta, "¿acertaste?"): el que más comentarios genera.
- **Encuesta** de una imagen: "Comenta tu letra".
- **Bingo** y **¿cuántas te pasan?**: identificación, la gente comenta números.
- **Chat**: "Le pedí a Claude…", prueba concreta del valor.
- **Mito o verdad**: rompe objeciones.
- **Completa la frase**: comentarios largos y muy personales, que además sirven como investigación de mercado.

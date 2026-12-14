# MEMORY.md — TheCubeWorld

Project memory across sessions. Maximum ~50 lines: summarize or remove what is no longer useful.

## Current status
- **Estado actual:** sitio Astro 7 SSR para los restaurantes The Cube (Tarragona), con reservas, cancelación, menús por idioma y ruleta. La Home `/` ya usa el nuevo shell modular inspirado en `thecubeday`; `npm run build` pasa. Desde dic-2026 las reservas vuelven a aceptar martes y miércoles. No hay tests, lint, typecheck ni CI.
- **Stack/entorno:** Astro 7.3.3 (`output: "server"` + adaptador Vercel), Node >=22.12, npm. Auth con `auth-astro`/Google, datos en Supabase y correo con Nodemailer/Resend.
- **Rutas principales:** `/`, `/frontPage`, `/choose`, `/thecubeday|fusion|delafont`, `/cancel`, menús `/carta`, `/en/menu`, `/cat/carta`, `/fr/menu`, `/al/speisekarte`, `/it/menu`.

## Decisions (and why)
- **SSR con Vercel:** la ruleta usa `getSession(Astro.request)` y hay endpoints POST para reservas/correo; el adaptador configurado es Vercel (`@astrojs/netlify` está instalado pero sin uso).
- **Remodelación solo de `/`:** `src/pages/index.astro` ensambla `src/components/Home/Home.astro`; las páginas secundarias no se rediseñaron.
- **Assets de referencia aislados:** los recursos de `thecubeday` se copiaron a `public/thecubeday/` para servirlos desde Astro sin modificar la carpeta de referencia.
- **Modelo de menú estable:** `src/lib/menu/{types,normalize}.ts`, `src/data/home-menu.ts` y `src/data/thecubeday-menu.json` usan IDs estables; se conserva `cube_mesa` y se reconoce el carrito legacy `dishes`.
- **Home runtime:** la navegación, loader, overlays, FAQ, búsqueda, mesa y fallback visual están en el Home modular; la Home monta las variantes desktop y móvil de la ruleta existentes, ocultándolas según viewport.
- **Animaciones Home:** se replican las versiones de referencia GSAP 3.12.5 + ScrollTrigger, Lenis 1.1.13, Three 0.149.0, Matter 0.19.0 y canvas-confetti 1.9.3 desde CDN, con degradación si un CDN falla.
- **Cubo WebGL:** `src/components/Home/Cube/Cube.astro` usa `RoundedBoxGeometry(2, 2, 2, 8, .26)`, copiada a `public/thecubeday/rounded-box.js`, con materiales de logos, partículas, arrastre y poses por scroll/local.
- **Animación física:** la sección de contacto usa Matter.js al entrar en viewport; si no está disponible o hay reduced motion, usa arrastre simple. La masa usa frames extraídos del vídeo y se sincroniza con el scroll.
- **Reservas en `Reservation.astro` + `/api/reservation.json` y `/api/cancelation.json`:** centraliza validación, persistencia en Supabase y envío de correo en el flujo existente.
- **Traducciones manuales por ruta/JSON:** cada menú usa su JSON en `src/data` y comparte `components/Carta`; `astro-i18next` está instalado pero no configurado.
- **Componentes desktop y móvil separados:** el diseño actual duplica árboles (`components/*` y `components/Mobile/*`), incluida la ruleta; los cambios funcionales deben replicarse en ambos.
- **Ruleta: elección de restaurante antes del primer giro:** `RestaurantPopup.astro` (desktop y móvil) guarda la elección en `localStorage["wheelRestaurant"]` con valores `DAY|FUSION|DE LA FONT`. Un listener en captura intercepta el primer clic en `#spin`/`#m-spin` y, al elegir, relanza el clic para continuar el flujo existente (login, error, tiempo o premio). El popup de restaurantes tiene X para cerrar; el popup de login **no tiene X**, solo la flecha de retroceso que limpia la selección y vuelve al de restaurantes.
- **"Poner reseña" directo:** con `wheelRestaurant` en localStorage, el enlace se cambia en cliente por el de Google Maps de ese restaurante (mismos links que `/select`); sin selección cae a `/select`. Aplicado en `Popup.astro` (solo con sesión; si no, se mantiene `not-allowed`) y en `ErrorPopup.astro` (que es el que se muestra realmente cuando ya hay sesión y falta la reseña), en desktop y móvil.
- **Reset al elegir restaurante:** seleccionar cualquiera (incluso el mismo) guarda `wheelFlowRestart=true`; el listener en captura sobre `#spin`/`#m-spin` muestra `Popup.astro` (paso 1) y consume el flag aunque haya sesión y reseña. `Popup.astro` muestra abajo el restaurante elegido (`popup__selected-restaurant` / `m-popup__selected-restaurant`). La flecha de volver está en `Popup.astro`, `ErrorPopup.astro` y `CongratulationPopup.astro` (desktop y móvil): limpia la selección, activa el reset y vuelve al popup de restaurantes. `ErrorPopup` ya no tiene X (era lo que se veía tras iniciar sesión).

## Learnings and mistakes to avoid
- `npm run build` no typechequea ni valida los `<script is:inline>`; probar los flujos en el navegador.
- No hay tests/lint/CI; no existe un comando para ejecutar un test único.
- Hay credenciales hardcodeadas (Supabase en wheel/cancel; Resend en ambas APIs). No copiar el patrón; si cambian, actualizar todas las copias.
- El JSON de menús es posicional (`Object.values(data)[id]`) y el script de carrito está duplicado en las 6 páginas de menú.
- Las APIs son `.json`, `cancelation` lleva una sola "l" y exigen `Content-Type: application/json` exacto; `reservation.json.ts` responde 200 antes de comprobar el error de Supabase.
- Las reglas de reserva están repartidas entre los handlers de cambio de fecha y submit; mantenerlas sincronizadas (horarios 12:00–16:00 y 19:00–24:00, De La Font también 00:30–04:00, máximo 25 personas, teléfono español, código de 14 caracteres). Ya no hay cierre semanal por martes/miércoles.
- El `restaurant` enviado es el texto del subtítulo (`DAY`, `FUSION`, `DE LA FONT`), no la prop `restaurant="1|2|3"` que solo estiliza.
- Los menús son solo móvil por diseño; el desktop muestra "Disponible en móvil". `/menu` es una pantalla aparte y no el menú vivo.
- Astro 7 solo permite un dev server por proyecto; si ya hay uno, `npm run dev` falla con "Dev server already running". Usar `npm run astro -- dev status`, `dev stop` o `dev logs` (los logs solo están disponibles si se arrancó con `--background`).
- En `Wheel/SpeenWheel.astro` los contenedores de popups son `position: absolute` con `height: 100vh` y sin `top`: su posición estática los centraba sobre la ruleta y dejaba la parte superior (iconos de cerrar/volver) fuera del documento. Con `top: 0` los popups quedan dentro de la ruleta y los iconos son visibles/clicables.
- `Mobile/Wheel/CongratulationsPopup.astro`: con la flecha de retroceso hace falta `padding-top` en el header (55px) y alto 475px para que el título no se solape con la flecha y el contenido no desborde.

## Next steps
- Probar la Home en navegador real a desktop y móvil; `agent-browser` funciona con Edge del sistema (`--executable-path "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"`).
- Validar la ruleta actual dentro del nuevo layout, el flujo de `dishes`/`cube_mesa`, los overlays y la navegación a `/carta`.
- Revisar si se desea reemplazar el placeholder visual de la sección de contacto por física Matter.js.

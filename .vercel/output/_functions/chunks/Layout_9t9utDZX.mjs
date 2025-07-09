import { c as createComponent, a as createAstro, r as renderTemplate, e as renderComponent, f as renderScript, g as renderSlot, d as renderHead, b as addAttribute } from './astro/server_EpEa6Xce.mjs';
import 'kleur/colors';
/* empty css                         */
/* empty css                               */
/* empty css                               */
/* empty css                               */
import { S as Sticker3 } from './sticker-3_BBZjulXT.mjs';

const $$Astro$1 = createAstro();
const $$Index = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$Index;
  const propsStr = JSON.stringify(Astro2.props);
  const paramsStr = JSON.stringify(Astro2.params);
  return renderTemplate`${renderComponent($$result, "vercel-analytics", "vercel-analytics", { "data-props": propsStr, "data-params": paramsStr, "data-pathname": Astro2.url.pathname })} ${renderScript($$result, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/node_modules/@vercel/analytics/dist/astro/index.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/node_modules/@vercel/analytics/dist/astro/index.astro", undefined);

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro();
const $$Layout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Layout;
  const { title } = Astro2.props;
  return renderTemplate(_a || (_a = __template(['<html lang="en"> <head><meta charset="UTF-8"><meta name="description" content="Comida venezolana en Tarragona | The Cube"><meta name="keywords" content="TheCubeWorld, TheCubeDay, TheCubeFusion, TheCubeDeLaFont, Comida Venezolana"><meta name="viewport" content="width=device-width, initial-scale=1.0"><link rel="canonical" href="https://thecubeworld.net"><meta property="og:locale" content="es_ES"><meta property="og:title" content="TheCubeWorld"><meta property="og:site_name" content="TheCubeWorld"><link rel="icon"', ' type="image/x-icon"><meta name="generator"', "><title>", '</title><script src="https://kit.fontawesome.com/a1618bce8f.js" crossorigin="anonymous"><\/script><link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossorigin="">', "", "</head> <body> ", " ", '  <script>\n	let isScrolling = false;\n\n	const scrollHandler = function (e) {\n		const width = window.innerWidth;\n		if (width <= 954) return;\n\n		e.preventDefault();\n\n		if (Math.abs(e.deltaY) >= Math.abs(e.deltaX)) {\n			document.documentElement.scrollLeft += e.deltaY * 5;\n		} else {\n			document.documentElement.scrollLeft -= e.deltaX * 5;\n		}\n	};\n\n	// Funci\xF3n que aplica throttling para el evento de desplazamiento\n	const throttledScroll = function (e) {\n		if (!isScrolling) {\n			isScrolling = true;\n			scrollHandler(e);\n\n			setTimeout(() => {\n				isScrolling = false;\n			}, 200); // Ajusta este valor seg\xFAn lo suave que quieras el desplazamiento\n		}\n	};\n\n	// Escucha el evento de rueda\n	document.documentElement.addEventListener("wheel", throttledScroll, {\n		passive: false,\n	});\n<\/script></body></html>'])), addAttribute(Sticker3.src, "href"), addAttribute(Astro2.generator, "content"), title, renderScript($$result, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/layouts/Layout.astro?astro&type=script&index=0&lang.ts"), renderHead(), renderSlot($$result, $$slots["default"]), renderComponent($$result, "Analytics", $$Index, {}));
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/layouts/Layout.astro", undefined);

export { $$Layout as $ };

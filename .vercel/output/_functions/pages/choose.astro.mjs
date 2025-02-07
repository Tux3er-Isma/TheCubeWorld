import { c as createComponent, a as createAstro, r as renderTemplate, m as maybeRenderHead, b as addAttribute, f as renderComponent } from '../chunks/astro/server_ColQffN1.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_CIq5DyL6.mjs';
import 'clsx';
/* empty css                                  */
export { renderers } from '../renderers.mjs';

const $$Astro = createAstro();
const $$Restaurant = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Restaurant;
  const { src, videoSrc, title, title2, color, location, link } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<a${addAttribute(`${link}`, "href")} target="_blank" data-astro-cid-cflnydyn><div class="card" data-astro-cid-cflnydyn> <img${addAttribute(src.src, "src")}${addAttribute(title, "alt")} class="card__img" data-astro-cid-cflnydyn> <video autoplay muted loop playsinline class="card__video" data-astro-cid-cflnydyn> <source${addAttribute(videoSrc, "src")} data-astro-cid-cflnydyn> </video> <h1 class="card__title" data-astro-cid-cflnydyn> ${title} <span class="card__title--color"${addAttribute(`color: ${color};`, "style")} data-astro-cid-cflnydyn>${title2}</span> </h1> <h2 class="card__location" data-astro-cid-cflnydyn>${location}</h2> </div> </a> `;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Choose/Restaurant.astro", undefined);

const day = new Proxy({"src":"/_astro/day.DSjUkCXs.png","width":359,"height":342,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Choose/day.png";
							}
							
							return target[name];
						}
					});

const fusion = new Proxy({"src":"/_astro/fusion.DfMOlNPv.png","width":360,"height":342,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Choose/fusion.png";
							}
							
							return target[name];
						}
					});

const font = new Proxy({"src":"/_astro/font.CX9qIB3q.png","width":359,"height":342,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Choose/font.png";
							}
							
							return target[name];
						}
					});

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Choose = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate(_a || (_a = __template(["", `  <script>
    const videosRutes = ["/thecubeday.mp4", "/thecubefusion.mp4", "/thecubedelafont.mp4"];
    const cards = document.querySelectorAll('.card');
    for (let i = 0; i < 3; i++){
        let img = cards[i].children[0];
        let video = cards[i].children[1];

        img.addEventListener('mouseover', () =>{
            img.style.display = 'none';
            video.style.display = 'inline-block'
        })

        video.addEventListener('mouseleave', () =>{
            video.style.display = 'none';
            img.style.display = 'inline-block';
        })
    }
<\/script>`])), renderComponent($$result, "Layout", $$Layout, { "title": "Escoge un restaurante | TheCubeWorld", "data-astro-cid-xjyl7e2w": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<a href="/" data-astro-cid-xjyl7e2w><i class="fa-solid fa-arrow-left return" data-astro-cid-xjyl7e2w></i></a> <h1 class="title" data-astro-cid-xjyl7e2w>ESCOGE UN RESTAURANTE</h1> <main class="main" data-astro-cid-xjyl7e2w> ${renderComponent($$result2, "Restaurant", $$Restaurant, { "src": day, "videoSrc": "/thecubeday.mp4", "title": "The Cube ", "title2": "Day", "color": "#FF4800", "location": "Carrer dels Castellers de Tarragona, 1, local 3, 43002 Tarragona", "link": "/thecubeday", "data-astro-cid-xjyl7e2w": true })} ${renderComponent($$result2, "Restaurant", $$Restaurant, { "src": fusion, "videoSrc": "/thecubefusion.mp4", "title": "The Cube ", "title2": "Fusion", "color": "#AF0000", "location": "Calle Mayor 30, 43002 Tarragona", "link": "/thecubefusion", "data-astro-cid-xjyl7e2w": true })} ${renderComponent($$result2, "Restaurant", $$Restaurant, { "src": font, "videoSrc": "/thecubedelafont.mp4", "title": "The Cube ", "title2": "De La Font", "color": "#FF9500", "location": "Pla\xE7a de la Font, 31, 43003 Tarragona", "link": "/thecubedelafont", "data-astro-cid-xjyl7e2w": true })} </main> <button class="tel" onclick="window.location.href='tel:+34657063825';" data-astro-cid-xjyl7e2w> <i class="fa-solid fa-phone tel__icon" data-astro-cid-xjyl7e2w></i> <p class="tel__txt" data-astro-cid-xjyl7e2w>657 06 38 25</p> </button>  ` }));
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/pages/choose.astro", undefined);

const $$file = "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/pages/choose.astro";
const $$url = "/choose";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Choose,
    file: $$file,
    url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };

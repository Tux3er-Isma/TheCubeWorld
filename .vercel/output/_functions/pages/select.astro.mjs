import { c as createComponent, a as createAstro, r as renderTemplate, m as maybeRenderHead, b as addAttribute, e as renderComponent } from '../chunks/astro/server_EpEa6Xce.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_9t9utDZX.mjs';
import 'clsx';
/* empty css                                  */
import { d as day, f as fusion, a as font } from '../chunks/font_BQMQCIwm.mjs';
export { renderers } from '../renderers.mjs';

const $$Astro = createAstro();
const $$Restaurant = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Restaurant;
  const { src, videoSrc, title, title2, color, location, link } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<a${addAttribute(`${link}`, "href")} target="_blank" data-astro-cid-zxzjhxl5><div class="card" data-astro-cid-zxzjhxl5> <img${addAttribute(src.src, "src")}${addAttribute(title, "alt")} class="card__img" data-astro-cid-zxzjhxl5> <video autoplay muted loop playsinline class="card__video" data-astro-cid-zxzjhxl5> <source${addAttribute(videoSrc, "src")} data-astro-cid-zxzjhxl5> </video> <h1 class="card__title" data-astro-cid-zxzjhxl5> ${title} <span class="card__title--color"${addAttribute(`color: ${color};`, "style")} data-astro-cid-zxzjhxl5>${title2}</span> </h1> <h2 class="card__location" data-astro-cid-zxzjhxl5>${location}</h2> </div> </a> `;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Select/Restaurant.astro", undefined);

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Select = createComponent(($$result, $$props, $$slots) => {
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
<\/script>`])), renderComponent($$result, "Layout", $$Layout, { "title": "Escoge un restaurante | TheCubeWorld", "data-astro-cid-ehuguugu": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<a href="/" data-astro-cid-ehuguugu><i class="fa-solid fa-arrow-left return" data-astro-cid-ehuguugu></i></a> <h1 class="title" data-astro-cid-ehuguugu>DÓNDE TE UBICAS</h1> <main class="main" data-astro-cid-ehuguugu> ${renderComponent($$result2, "Restaurant", $$Restaurant, { "src": day, "videoSrc": "/thecubeday.mp4", "title": "The Cube ", "title2": "Day", "color": "#FF4800", "location": "Carrer dels Castellers de Tarragona, 1, local 3, 43002 Tarragona", "link": "https://maps.app.goo.gl/thE1gnR4mmZEnYzs9", "data-astro-cid-ehuguugu": true })} ${renderComponent($$result2, "Restaurant", $$Restaurant, { "src": fusion, "videoSrc": "/thecubefusion.mp4", "title": "The Cube ", "title2": "Fusion", "color": "#AF0000", "location": "Calle Mayor 30, 43002 Tarragona", "link": "https://maps.app.goo.gl/EJFtdtZgTqdnXWpz6", "data-astro-cid-ehuguugu": true })} ${renderComponent($$result2, "Restaurant", $$Restaurant, { "src": font, "videoSrc": "/thecubedelafont.mp4", "title": "The Cube ", "title2": "De La Font", "color": "#FF9500", "location": "Pla\xE7a de la Font, 31, 43003 Tarragona", "link": "https://maps.app.goo.gl/HGGgru3QdDsf3XfX7", "data-astro-cid-ehuguugu": true })} </main> ` }));
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/pages/select.astro", undefined);

const $$file = "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/pages/select.astro";
const $$url = "/select";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Select,
    file: $$file,
    url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };

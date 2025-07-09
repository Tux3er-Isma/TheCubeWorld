import { c as createComponent, r as renderTemplate, e as renderComponent, m as maybeRenderHead } from '../chunks/astro/server_EpEa6Xce.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_9t9utDZX.mjs';
import { $ as $$Header, a as $$Main } from '../chunks/Main_Cgq4CpQb.mjs';
import { d as data } from '../chunks/menu_DoAQo1eM.mjs';
/* empty css                                 */
export { renderers } from '../renderers.mjs';

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Carta = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate(_a || (_a = __template(["", `  <script>
    console.log(localStorage.getItem("dishes"));
    if (localStorage.getItem("dishes") == null) {
        const dishArr = [];
        localStorage.setItem("dishes", JSON.stringify(dishArr));
    }
    // console.log(JSON.parse(localStorage.getItem('dishes')))
<\/script>`])), renderComponent($$result, "Layout", $$Layout, { "title": "La Carta", "data-astro-cid-f2vctvlz": true }, { "default": ($$result2) => renderTemplate`  ${renderComponent($$result2, "Header", $$Header, { "title": "\xBFQUE ES UNA AREPA?", "txt": "B\xFAsca comida (sabrosa)", "asideTitle": "BOMBA CARNIVORA", "asideTxt": "Si te gusta la carn\xEDvora, pero quieres subir el nivel. Carne mechada, queso rallado, pl\xE1tano frito y huevo frito. \xBFPodr\xE1s con ella?", "itemsArr": [
    //Entrantes
    ["Entrantes", "1"],
    // ["Nachos", "1-1"],
    // ["Bravas", "1-2"],
    // ["Salchipapa", "1-3"],
    //Aperitivos Venezolanos
    ["Aperitivos Venezolanos", "2"],
    // ["Tequeños", "2-1"],
    // ["Platano Frito", "2-2"],
    // ["Patacones", "2-3"],
    // ["Platanitos", "2-4"],
    // ["Yuka Frita", "2-5"],
    //Arepas
    ["Arepas y Crepes", "3"],
    // ["Arepas", "3-1"],
    //Entrantes Venezolanos
    ["Otros Platos Principales", "4"],
    // ["Ensaladas", "4-1"],
    // ["Empanadas y Pastelitos", "4-2"],
    // ["Sopas", "4-3"],
    // ["Mini Arepas Gourmet", "4-4"],
    //Postres
    ["Postres", "5"],
    // ["Creps y Gofres", "5-1"],
    // ["Tequeños Dulces", "5-2"],
    // ["Banofee", "5-3"],
    ["Bebidas", "6"]
    // ["Cocteleria", "6-1"],
    // ["Vinos", "6-2"],
    // ["Cervezas", "6-3"],
    // ["Refresco", "6-4"],
    // ["Zumos", "6-5"],
    // ["Papelón con Limon", "6-6"]
  ], "titlePlate": "Vas a Comer", "data-astro-cid-f2vctvlz": true })} ${renderComponent($$result2, "Main", $$Main, { "data": data, "data-astro-cid-f2vctvlz": true })} ${maybeRenderHead()}<h1 class="cs" data-astro-cid-f2vctvlz> Cooming S🫓🫓n ... <br data-astro-cid-f2vctvlz> 🚀 Disponible en móvil 🚀</h1> ` }));
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/pages/carta.astro", undefined);

const $$file = "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/pages/carta.astro";
const $$url = "/carta";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Carta,
    file: $$file,
    url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };

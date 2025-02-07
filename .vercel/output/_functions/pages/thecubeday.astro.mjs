import { c as createComponent, r as renderTemplate, f as renderComponent } from '../chunks/astro/server_ColQffN1.mjs';
import 'kleur/colors';
import { $ as $$Reservation } from '../chunks/Reservation_BszrlAIT.mjs';
import { S as Sticker1 } from '../chunks/sticker-1_ChKXfeXf.mjs';
export { renderers } from '../renderers.mjs';

const $$Thecubeday = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Reservation", $$Reservation, { "title": "TheCubeDay", "restaurant": "1", "name": "day", "subtitle": "DAY", "src": "/thecubeday.mp4", "logo": Sticker1 })}`;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/pages/thecubeday.astro", undefined);

const $$file = "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/pages/thecubeday.astro";
const $$url = "/thecubeday";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Thecubeday,
    file: $$file,
    url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };

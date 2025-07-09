import { c as createComponent, r as renderTemplate, e as renderComponent } from '../chunks/astro/server_EpEa6Xce.mjs';
import 'kleur/colors';
import { $ as $$Reservation } from '../chunks/Reservation_Nfv5de8b.mjs';
import { S as Sticker2 } from '../chunks/sticker-2_BSp3gKg1.mjs';
export { renderers } from '../renderers.mjs';

const $$Thecubefusion = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Reservation", $$Reservation, { "title": "THE CUBE FUSION", "restaurant": "2", "name": "fusion", "subtitle": "FUSION", "src": "/thecubefusion.mp4", "logo": Sticker2 })}`;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/pages/thecubefusion.astro", undefined);

const $$file = "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/pages/thecubefusion.astro";
const $$url = "/thecubefusion";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Thecubefusion,
    file: $$file,
    url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };

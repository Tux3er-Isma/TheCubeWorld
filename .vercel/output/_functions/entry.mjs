import { renderers } from './renderers.mjs';
import { c as createExports } from './chunks/entrypoint_DXryJWMv.mjs';
import { manifest } from './manifest_CyjpA4gR.mjs';

const serverIslandMap = new Map();;

const _page0 = () => import('./pages/_image.astro.mjs');
const _page1 = () => import('./pages/api/reservation.json.astro.mjs');
const _page2 = () => import('./pages/choose.astro.mjs');
const _page3 = () => import('./pages/menu.astro.mjs');
const _page4 = () => import('./pages/thecubeday.astro.mjs');
const _page5 = () => import('./pages/thecubedelafont.astro.mjs');
const _page6 = () => import('./pages/thecubefusion.astro.mjs');
const _page7 = () => import('./pages/index.astro.mjs');
const pageMap = new Map([
    ["node_modules/astro/dist/assets/endpoint/generic.js", _page0],
    ["src/pages/api/reservation.json.ts", _page1],
    ["src/pages/choose.astro", _page2],
    ["src/pages/menu.astro", _page3],
    ["src/pages/thecubeday.astro", _page4],
    ["src/pages/thecubedelafont.astro", _page5],
    ["src/pages/thecubefusion.astro", _page6],
    ["src/pages/index.astro", _page7]
]);

const _manifest = Object.assign(manifest, {
    pageMap,
    serverIslandMap,
    renderers,
    middleware: () => import('./_noop-middleware.mjs')
});
const _args = {
    "middlewareSecret": "fbf0cf9c-4413-4acd-87fe-0fda145794c6",
    "skewProtection": false
};
const _exports = createExports(_manifest, _args);
const __astrojsSsrVirtualEntry = _exports.default;

export { __astrojsSsrVirtualEntry as default, pageMap };

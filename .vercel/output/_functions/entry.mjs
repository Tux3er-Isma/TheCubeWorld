import { renderers } from './renderers.mjs';
import { c as createExports } from './chunks/entrypoint_Ru2ZMIXB.mjs';
import { manifest } from './manifest_BXzKv1lf.mjs';

const serverIslandMap = new Map();;

const _page0 = () => import('./pages/_image.astro.mjs');
const _page1 = () => import('./pages/al/speisekarte.astro.mjs');
const _page2 = () => import('./pages/api/auth/_---auth_.astro.mjs');
const _page3 = () => import('./pages/api/cancelation.json.astro.mjs');
const _page4 = () => import('./pages/api/reservation.json.astro.mjs');
const _page5 = () => import('./pages/cancel.astro.mjs');
const _page6 = () => import('./pages/carta.astro.mjs');
const _page7 = () => import('./pages/cat/carta.astro.mjs');
const _page8 = () => import('./pages/choose.astro.mjs');
const _page9 = () => import('./pages/en/menu.astro.mjs');
const _page10 = () => import('./pages/fr/menu.astro.mjs');
const _page11 = () => import('./pages/frontpage.astro.mjs');
const _page12 = () => import('./pages/it/menu.astro.mjs');
const _page13 = () => import('./pages/menu.astro.mjs');
const _page14 = () => import('./pages/select.astro.mjs');
const _page15 = () => import('./pages/thecubeday.astro.mjs');
const _page16 = () => import('./pages/thecubedelafont.astro.mjs');
const _page17 = () => import('./pages/thecubefusion.astro.mjs');
const _page18 = () => import('./pages/index.astro.mjs');
const pageMap = new Map([
    ["node_modules/astro/dist/assets/endpoint/generic.js", _page0],
    ["src/pages/al/speisekarte.astro", _page1],
    ["node_modules/auth-astro/src/api/[...auth].ts", _page2],
    ["src/pages/api/cancelation.json.ts", _page3],
    ["src/pages/api/reservation.json.ts", _page4],
    ["src/pages/cancel.astro", _page5],
    ["src/pages/carta.astro", _page6],
    ["src/pages/cat/carta.astro", _page7],
    ["src/pages/choose.astro", _page8],
    ["src/pages/en/menu.astro", _page9],
    ["src/pages/fr/menu.astro", _page10],
    ["src/pages/frontPage.astro", _page11],
    ["src/pages/it/menu.astro", _page12],
    ["src/pages/menu.astro", _page13],
    ["src/pages/select.astro", _page14],
    ["src/pages/thecubeday.astro", _page15],
    ["src/pages/thecubedelafont.astro", _page16],
    ["src/pages/thecubefusion.astro", _page17],
    ["src/pages/index.astro", _page18]
]);

const _manifest = Object.assign(manifest, {
    pageMap,
    serverIslandMap,
    renderers,
    middleware: () => import('./_noop-middleware.mjs')
});
const _args = {
    "middlewareSecret": "54146431-55a6-44c9-8324-166caa1609f1",
    "skewProtection": false
};
const _exports = createExports(_manifest, _args);
const __astrojsSsrVirtualEntry = _exports.default;

export { __astrojsSsrVirtualEntry as default, pageMap };

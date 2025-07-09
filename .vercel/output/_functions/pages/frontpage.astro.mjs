import { c as createComponent, a as createAstro, r as renderTemplate, m as maybeRenderHead, b as addAttribute, e as renderComponent } from '../chunks/astro/server_EpEa6Xce.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_9t9utDZX.mjs';
import 'clsx';
/* empty css                                     */
import { H as HeroImg } from '../chunks/hero-img_Ce5cDUI9.mjs';
export { renderers } from '../renderers.mjs';

const bg = new Proxy({"src":"/_astro/repeat-bg.CJyIyh3w.png","width":1002,"height":1334,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/FrontPage/repeat-bg.png";
							}
							
							return target[name];
						}
					});

const $$Astro = createAstro();
const $$Languages = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Languages;
  const { flag, link } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<a data-astro-cid-2pyptava> <div class="container language" data-astro-cid-2pyptava> <img${addAttribute(flag, "src")} class="container__img"${addAttribute(link, "alt")} data-astro-cid-2pyptava> </div> </a> `;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/FrontPage/Languages.astro", undefined);

const Wheel = new Proxy({"src":"/_astro/wheel.BgLNJO7U.png","width":1511,"height":1517,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/FrontPage/wheel.png";
							}
							
							return target[name];
						}
					});

const $$Popup = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<div class="popup-container" data-astro-cid-3ljzq63r> <aside class="popup-container__part popup-container__part--1" data-astro-cid-3ljzq63r> <h1 class="popup-container__part__title" data-astro-cid-3ljzq63r>¡GIRA LA RULETA!</h1> <p class="popup-container__part__txt" data-astro-cid-3ljzq63r>¿Te atreves a probar suerte? Gira la ruleta y descubre qué sorpresa tenemos para ti.</p> <span class="popup-container__part__subtitle" data-astro-cid-3ljzq63r>¡CADA GIRO CUENTA!</span> </aside> <aside class="popup-container__part popup-container__part--2" data-astro-cid-3ljzq63r> <img${addAttribute(Wheel.src, "src")} alt="TheCubeWorld" class="popup-container__part__img" data-astro-cid-3ljzq63r> <button type="button" class="popup-container__part__btn" data-astro-cid-3ljzq63r>¡GIRAR!</button> </aside> <div class="popup-container__close" data-astro-cid-3ljzq63r>X</div> </div> `;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/FrontPage/Popup.astro", undefined);

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$FrontPage = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate(_a || (_a = __template(["", '  <script>\n    const languages = document.querySelectorAll(".language");\n    const popup = document.querySelector(".popup-ultra-container");\n    const closeBtn = document.querySelector(".popup-container__close");\n    const title = document.querySelector(".popup-container__part__title");\n    const txt = document.querySelector(".popup-container__part__txt");\n    const subtitle = document.querySelector(".popup-container__part__subtitle");\n    const btn = document.querySelector(".popup-container__part__btn");\n    let redirect;\n    languages.forEach((lang) => {\n        lang.addEventListener(\n            "click",\n            (evt) => {\n                popup.style.animation = "popup 1s forwards";\n                popup.style.zIndex = "2";\n                redirect = evt.target.alt;\n                console.log(evt.target.alt);\n                if (redirect == "/carta") {\n                    title.textContent = "\xA1GIRA LA RULETA!";\n                    txt.textContent =\n                        "\xBFTe atreves a probar suerte? Gira la ruleta y descubre qu\xE9 sorpresa tenemos para ti.";\n                    subtitle.textContent = "\xA1CADA GIRO CUENTA!";\n                    btn.textContent = "\xA1GIRAR!";\n                } else if (redirect == "/en/menu") {\n                    title.textContent = "SPIN THE WHEEL!";\n                    txt.textContent =\n                        "Do you dare to try your luck? Spin the wheel and discover what surprise we have for you.";\n                    subtitle.textContent = "EVERY SPIN COUNTS!";\n                    btn.textContent = "SPIN!";\n                } else if (redirect == "/cat/carta") {\n                    title.textContent = "GIRA LA RULETA!";\n                    txt.textContent =\n                        "T\u2019atreveixes a provar sort? Gira la ruleta i descobreix quina sorpresa tenim per a tu.";\n                    subtitle.textContent = "CADA GIRA COMPTA!";\n                    btn.textContent = "GIRAR!";\n                } else if (redirect == "/fr/menu") {\n                    title.textContent = "FAIS TOURNER LA ROUE !";\n                    txt.textContent =\n                        "Tu oses tenter ta chance ? Fais tourner la roue et d\xE9couvre quelle surprise nous avons pour toi.";\n                    subtitle.textContent = "CHAQUE TOUR COMPTE !";\n                    btn.textContent = "TOURNER !";\n                } else if (redirect == "/al/speisekarte") {\n                    title.textContent = "DREH DAS RAD!";\n                    txt.textContent =\n                        "Traust du dich, dein Gl\xFCck zu versuchen? Dreh das Rad und entdecke, welche \xDCberraschung wir f\xFCr dich haben.";\n                    subtitle.textContent = "JEDER DREH Z\xC4HLT!";\n                    btn.textContent = "DREHEN!";\n                } else if (redirect == "/it/menu") {\n                    title.textContent = "GIRA LA RUOTA!";\n                    txt.textContent =\n                        "Hai il coraggio di tentare la fortuna? Gira la ruota e scopri quale sorpresa abbiamo per te.";\n                    subtitle.textContent = "OGNI GIRO CONTA!";\n                    btn.textContent = "GIRARE!";\n                }\n            },\n            { once: true },\n        );\n    });\n    closeBtn.addEventListener("click", () => {\n        window.location.href = window.location.origin + redirect;\n    });\n<\/script>'])), renderComponent($$result, "Layout", $$Layout, { "title": "Escoge un idioma", "data-astro-cid-topj4beg": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="popup-ultra-container" data-astro-cid-topj4beg> ${renderComponent($$result2, "Popup", $$Popup, { "data-astro-cid-topj4beg": true })} </div> <img${addAttribute(bg.src, "src")} alt="TheCubeWorld" class="bg" data-astro-cid-topj4beg> <header class="header" data-astro-cid-topj4beg> <h1 class="header__title" data-astro-cid-topj4beg>LA CARTA</h1> <p class="header__subtitle" data-astro-cid-topj4beg>Escoge un idioma</p> </header> <main class="main" data-astro-cid-topj4beg> <div class="main__container" data-astro-cid-topj4beg> ${renderComponent($$result2, "Languages", $$Languages, { "flag": "https://upload.wikimedia.org/wikipedia/commons/8/89/Bandera_de_Espa%C3%B1a.svg", "link": "/carta", "data-astro-cid-topj4beg": true })} ${renderComponent($$result2, "Languages", $$Languages, { "flag": "https://upload.wikimedia.org/wikipedia/commons/a/a5/Flag_of_the_United_Kingdom_%281-2%29.svg", "link": "/en/menu", "data-astro-cid-topj4beg": true })} ${renderComponent($$result2, "Languages", $$Languages, { "flag": "https://upload.wikimedia.org/wikipedia/commons/c/ce/Flag_of_Catalonia.svg", "link": "/cat/carta", "data-astro-cid-topj4beg": true })} </div> <div class="main__container" data-astro-cid-topj4beg> ${renderComponent($$result2, "Languages", $$Languages, { "flag": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Flag_of_France.svg/255px-Flag_of_France.svg.png", "link": "/fr/menu", "data-astro-cid-topj4beg": true })} ${renderComponent($$result2, "Languages", $$Languages, { "flag": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Flag_of_Germany.svg/255px-Flag_of_Germany.svg.png", "link": "/al/speisekarte", "data-astro-cid-topj4beg": true })} ${renderComponent($$result2, "Languages", $$Languages, { "flag": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Flag_of_Italy.svg/1200px-Flag_of_Italy.svg.png", "link": "/it/menu", "data-astro-cid-topj4beg": true })} </div> </main> <footer class="footer" data-astro-cid-topj4beg> <div class="footer__bg" data-astro-cid-topj4beg></div> <img${addAttribute(HeroImg.src, "src")} alt="TheCubeWorld" class="footer__img" data-astro-cid-topj4beg> </footer> ` }));
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/pages/frontPage.astro", undefined);

const $$file = "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/pages/frontPage.astro";
const $$url = "/frontPage";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$FrontPage,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };

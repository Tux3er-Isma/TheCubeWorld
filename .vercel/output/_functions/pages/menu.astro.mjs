import { c as createComponent, a as createAstro, r as renderTemplate, g as renderSlot, d as renderHead, b as addAttribute, m as maybeRenderHead, e as renderComponent } from '../chunks/astro/server_EpEa6Xce.mjs';
import 'kleur/colors';
import 'clsx';
/* empty css                                 */
/* empty css                                       */
/* empty css                                       */
/* empty css                                */
import { S as Sticker3 } from '../chunks/sticker-3_BBZjulXT.mjs';
import { d as data } from '../chunks/menu_DoAQo1eM.mjs';
export { renderers } from '../renderers.mjs';

var __freeze$2 = Object.freeze;
var __defProp$2 = Object.defineProperty;
var __template$2 = (cooked, raw) => __freeze$2(__defProp$2(cooked, "raw", { value: __freeze$2(cooked.slice()) }));
var _a$2;
const $$Astro$3 = createAstro();
const $$MenuLayout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$3, $$props, $$slots);
  Astro2.self = $$MenuLayout;
  const { title } = Astro2.props;
  return renderTemplate(_a$2 || (_a$2 = __template$2(['<html lang="en"> <head><meta charset="UTF-8"><meta name="description" content="Comida venezolana en Tarragona | The Cube"><meta name="keywords" content="TheCubeWorld, TheCubeDay, TheCubeFusion, TheCubeDeLaFont, Comida Venezolana"><meta name="viewport" content="width=device-width, initial-scale=1.0"><link rel="canonical" href="https://thecubeworld.net"><meta property="og:locale" content="es_ES"><meta property="og:title" content="TheCubeWorld"><meta property="og:site_name" content="TheCubeWorld"><link rel="icon"', ' type="image/x-icon"><meta name="generator"', "><title>", '</title><script src="https://kit.fontawesome.com/a1618bce8f.js" crossorigin="anonymous"><\/script><link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossorigin="">', "</head> <body> ", " </body></html>"])), addAttribute(Sticker3.src, "href"), addAttribute(Astro2.generator, "content"), title, renderHead(), renderSlot($$result, $$slots["default"]));
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/layouts/MenuLayout.astro", undefined);

var __freeze$1 = Object.freeze;
var __defProp$1 = Object.defineProperty;
var __template$1 = (cooked, raw) => __freeze$1(__defProp$1(cooked, "raw", { value: __freeze$1(cooked.slice()) }));
var _a$1;
const $$SearchBar = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate(_a$1 || (_a$1 = __template$1(["", `<div class="search-bar" data-astro-cid-32tefnl6> <h1 class="search-bar__title" data-astro-cid-32tefnl6>\xBFQU\xC9 TE <br data-astro-cid-32tefnl6>APETECE COMER?</h1> <div class="search-bar__inpt-container" data-astro-cid-32tefnl6> <i class="fa-solid fa-magnifying-glass search-bar__inpt-container__icon" data-astro-cid-32tefnl6></i> <input type="text" placeholder="B\xFAsca comida (sabrosa) aqu\xED..." class="search-bar__inpt-container__inpt" data-astro-cid-32tefnl6> </div> </div>  <script>
    document.addEventListener("DOMContentLoaded", () => {
        const searchBarTitle = document.querySelector(".search-bar__title");
        const searchBarContainer = document.querySelector(".search-bar");
        const searchBar = document.querySelector(".search-bar__inpt-container__inpt");
        const sections = document.querySelectorAll(".section"); // Seleccionamos todas las secciones

        searchBar.addEventListener("keyup", (evt) => {
            const searchText = evt.target.value.toLowerCase();

            // Recorremos todas las secciones
            sections.forEach((section) => {
                const foodContainers = section.querySelectorAll(
                    ".section__main__food-container",
                );
                let sectionHasVisibleCards = false; // Para saber si hay tarjetas visibles en esta secci\xF3n

                // Recorremos todas las categor\xEDas (foodContainers)
                foodContainers.forEach((foodContainer) => {
                    const cardContainer = foodContainer.querySelector(
                        ".section__main__food-container__card-container",
                    );
                    const cards = cardContainer.querySelectorAll(".dish-card"); // Tarjetas dentro de la secci\xF3n

                    let categoryHasVisibleCards = false;

                    // Recorremos las tarjetas y las mostramos u ocultamos
                    cards.forEach((card) => {
                        const sectionTitle =
                            card.parentNode.parentNode.parentNode.parentNode.children[0].children[0].textContent.toLowerCase();
                        const cardTitle =
                            card.parentNode.parentNode.children[0].textContent.toLowerCase();
                        const cardText = card.textContent.toLowerCase();
                        if (
                            sectionTitle.includes(searchText) ||
                            cardTitle.includes(searchText) ||
                            cardText.includes(searchText)
                        ) {
                            card.style.display = "flex"; // Mostrar tarjeta si contiene el texto buscado
                            categoryHasVisibleCards = true;
                        } else {
                            card.style.display = "none"; // Ocultar tarjeta si no contiene el texto
                        }
                    });

                    // Si la categor\xEDa tiene alguna tarjeta visible, dejamos la secci\xF3n visible
                    if (categoryHasVisibleCards) {
                        foodContainer.style.display = "block";
                    } else {
                        foodContainer.style.display = "none";
                    }

                    // Si alguna categor\xEDa dentro de la secci\xF3n tiene tarjetas visibles, marcamos la secci\xF3n como visible
                    if (categoryHasVisibleCards) {
                        sectionHasVisibleCards = true;
                    }
                });

                // Si la secci\xF3n no tiene tarjetas visibles, la ocultamos
                if (sectionHasVisibleCards) {
                    section.style.display = "block";
                } else {
                    section.style.display = "none";
                }
            });
        });
        
        window.addEventListener('scroll', () =>{
            const scrollPosition = window.scrollY;
            let treshold = 400;

            if (scrollPosition > treshold){
                searchBarTitle.style.display = 'none';
                searchBarContainer.classList.add('fixed');
                searchBarContainer.style.animation = 'appear-f .5s forwards';
            } else {
                if (document.querySelector('.fixed')){
                    document.querySelector('.fixed').style.animation = 'none';
                }
                searchBarTitle.style.display = 'block';
                searchBarContainer.classList.remove('fixed');
            }
        })
    });
<\/script>`])), maybeRenderHead());
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Menu/Header/SearchBar.astro", undefined);

const $$Astro$2 = createAstro();
const $$Card$1 = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$Card$1;
  const { icon, title, section } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<a class="card"${addAttribute(`#${section}`, "href")}${addAttribute(title, "data-card")} data-astro-cid-segnlkxm> <img${addAttribute(icon.src, "src")}${addAttribute(title, "alt")} class="card__icon" data-astro-cid-segnlkxm> </a> `;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Menu/Header/Card.astro", undefined);

const aperitivosImg = new Proxy({"src":"/_astro/aperitivos.DF2dH9RX.png","width":388,"height":388,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Menu/Icons/aperitivos.png";
							}
							
							return target[name];
						}
					});

const arepasImg = new Proxy({"src":"/_astro/arepa.Ct0RsT4s.png","width":344,"height":344,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Menu/Icons/arepa.png";
							}
							
							return target[name];
						}
					});

const bebidasImg = new Proxy({"src":"/_astro/bebidas.BFy_I4us.png","width":416,"height":416,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Menu/Icons/bebidas.png";
							}
							
							return target[name];
						}
					});

const postre = new Proxy({"src":"/_astro/postre.BhvWU_c0.png","width":512,"height":512,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Menu/Icons/postre.png";
							}
							
							return target[name];
						}
					});

const $$Nav = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<nav class="nav" data-astro-cid-gxvcrovl> <!-- <Card icon={masVendido} title="Más Vendido" section="mas-vendido" /> --> ${renderComponent($$result, "Card", $$Card$1, { "icon": arepasImg, "title": "Arepas", "section": "arepas", "data-astro-cid-gxvcrovl": true })} ${renderComponent($$result, "Card", $$Card$1, { "icon": aperitivosImg, "title": "Aperitivos", "section": "aperitivos", "data-astro-cid-gxvcrovl": true })} ${renderComponent($$result, "Card", $$Card$1, { "icon": bebidasImg, "title": "Bebidas", "section": "bebidas", "data-astro-cid-gxvcrovl": true })} ${renderComponent($$result, "Card", $$Card$1, { "icon": postre, "title": "Postres", "section": "postres", "data-astro-cid-gxvcrovl": true })} </nav> `;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Menu/Header/Nav.astro", undefined);

const $$Header = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<header class="header" data-astro-cid-5tadm5nk> <div class="header__title-container" data-astro-cid-5tadm5nk> <h1 class="header__title-container__title" data-astro-cid-5tadm5nk>THE CUBE</h1> <div class="header__title-container__underlined" data-astro-cid-5tadm5nk></div> </div> ${renderComponent($$result, "SearchBar", $$SearchBar, { "data-astro-cid-5tadm5nk": true })} ${renderComponent($$result, "Nav", $$Nav, { "data-astro-cid-5tadm5nk": true })} </header> `;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Menu/Header/Header.astro", undefined);

const $$Astro$1 = createAstro();
const $$Card = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$Card;
  const { section, title, description, price, img, img2 } = Astro2.props;
  let imgClass = "card__part__img";
  if (img == "") {
    imgClass = "card__part__img--none";
  }
  return renderTemplate`${maybeRenderHead()}<div class="card dish-card"${addAttribute(section, "data-card")}${addAttribute(section + title, "data-arepa")} data-astro-cid-wmcxowrw> <div class="card__part card__part--1" data-astro-cid-wmcxowrw> <h1 class="card__part__title" data-astro-cid-wmcxowrw>${title}</h1> <p class="card__part__description" data-astro-cid-wmcxowrw>${description}</p> <p class="card__part__price" data-astro-cid-wmcxowrw>${price}</p> </div> <div class="card__part card__part--2" data-astro-cid-wmcxowrw> <img${addAttribute(img, "src")}${addAttribute(title, "alt")}${addAttribute(imgClass, "class")} data-astro-cid-wmcxowrw> </div> ${img2 && renderTemplate`<img${addAttribute(img2, "src")} alt="TheCubeWorld" class="card__img"${addAttribute(`${title}-img2`, "data-img2")} data-astro-cid-wmcxowrw>`} </div> `;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Menu/Main/Card.astro", undefined);

const $$Astro = createAstro();
const $$Section = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Section;
  const { title, icon, id } = Astro2.props;
  let domData;
  let aperitivos = data.aperitivos;
  let arepas = data.arepas;
  let postres = data.postres;
  let bebidas = data.bebidas;
  if (title == "Aperitivos") {
    domData = aperitivos;
  } else if (title == "Arepas") {
    domData = arepas;
  } else if (title == "Postres") {
    domData = postres;
  } else if (title == "Bebidas") {
    domData = bebidas;
  } else if (title == "Lo M\xE1s Vendido") {
    domData = data["mas-vendido"];
  }
  let categoryArr = [];
  Object.keys(domData).map((i) => categoryArr.push(i));
  categoryArr.map((category) => {
    console.log(category);
  });
  return renderTemplate`${maybeRenderHead()}<section class="section"${addAttribute(id, "id")} data-astro-cid-scikiazz> <header class="section__title-container" data-astro-cid-scikiazz> <!-- <img
            src={domImg?.src}
            alt={title}
            class="section__title-container__icon"
        /> --> <h1 class="section__title-container__title"${addAttribute(title, "data-title")} data-astro-cid-scikiazz>${title}</h1> </header> <main class="section__main" data-astro-cid-scikiazz> ${categoryArr.map((category) => renderTemplate`<div class="section__main__food-container" data-astro-cid-scikiazz> <h1 class="section__main__food-container__title" data-astro-cid-scikiazz> ${category} </h1> <div class="section__main__food-container__card-container" data-astro-cid-scikiazz> ${domData[category].map((i) => renderTemplate`${renderComponent($$result, "Card", $$Card, { "section": category, "title": i.name, "description": i.description, "price": i.price, "img": i.img, "img2": i.img2, "data-astro-cid-scikiazz": true })}`)} </div> </div>`)} </main> </section> `;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Menu/Main/Section.astro", undefined);

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Main = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate(_a || (_a = __template(["", '<main class="main" data-astro-cid-2thu2kxy> <!-- <Section title="Lo M\xE1s Vendido" icon={masVendidoImg} id="mas-vendido" /> --> ', " ", " ", " ", ' <!-- <Aperitivos title="Aperitivos"></Aperitivos>\n    <Arepas title="Arepas"></Arepas> --> <!-- <Postres title="Postres"></Postres>\n    <Bebidas title="Bebidas"></Bebidas> --> <!-- {data.aperitivos.nachos.map((i) => <li>{i.description}</li>)} --> </main>  <script>\n    const main = document.querySelectorAll(".section__main");\n    let cards;\n\n    const verifyVisibility = (evt) => {\n        for (let i = 0; i < evt.length; i++) {\n            if (evt[i].isIntersecting) {\n                evt[i].target.style.opacity = 1;\n                evt[i].target.style.animation = "appear 1s forwards";\n            }\n        }\n    };\n\n    const observer = new IntersectionObserver(verifyVisibility);\n\n    main.forEach((container) => {\n        cards = container.children;\n        console.log(cards);\n        for (let i = 0; i < cards.length; i++) {\n            observer.observe(cards[i]);\n        }\n    });\n<\/script>'])), maybeRenderHead(), renderComponent($$result, "Section", $$Section, { "title": "Arepas", "icon": arepasImg, "id": "arepas", "data-astro-cid-2thu2kxy": true }), renderComponent($$result, "Section", $$Section, { "title": "Aperitivos", "icon": aperitivosImg, "id": "aperitivos", "data-astro-cid-2thu2kxy": true }), renderComponent($$result, "Section", $$Section, { "title": "Bebidas", "icon": bebidasImg, "id": "bebidas", "data-astro-cid-2thu2kxy": true }), renderComponent($$result, "Section", $$Section, { "title": "Postres", "icon": aperitivosImg, "id": "postres", "data-astro-cid-2thu2kxy": true }));
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Menu/Main/Main.astro", undefined);

const $$Menu = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$MenuLayout, { "title": "La Carta | TheCubeWorld", "data-astro-cid-o5xiawde": true }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "Header", $$Header, { "data-astro-cid-o5xiawde": true })} ${renderComponent($$result2, "Main", $$Main, { "data-astro-cid-o5xiawde": true })} ${maybeRenderHead()}<h1 class="cs" data-astro-cid-o5xiawde> Cooming S🫓🫓n ... <br data-astro-cid-o5xiawde> 🚀 Disponible en móvil 🚀</h1> ` })} `;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/pages/menu.astro", undefined);

const $$file = "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/pages/menu.astro";
const $$url = "/menu";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$Menu,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };

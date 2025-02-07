import { c as createComponent, r as renderTemplate, m as maybeRenderHead, b as addAttribute, f as renderComponent, a as createAstro, ae as renderTransition } from '../chunks/astro/server_ColQffN1.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_CIq5DyL6.mjs';
import 'clsx';
/* empty css                                 */
import { $ as $$Image } from '../chunks/_astro_assets_BG21jMRD.mjs';
import { S as Sticker1 } from '../chunks/sticker-1_ChKXfeXf.mjs';
import { S as Sticker2 } from '../chunks/sticker-2_BSp3gKg1.mjs';
import { S as Sticker3 } from '../chunks/sticker-3_BBZjulXT.mjs';
export { renderers } from '../renderers.mjs';

const Img1$1 = new Proxy({"src":"/_astro/arepa.o-h2fP2u.png","width":2500,"height":2500,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Header/arepa.png";
							}
							
							return target[name];
						}
					});

const $$PreLoader = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<div class="loader" data-astro-cid-xn3zsytr> <img${addAttribute(Img1$1.src, "src")} alt="TheCubeDay" class="loader__img" data-astro-cid-xn3zsytr> </div> `;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Loaders/PreLoader.astro", undefined);

var __freeze$9 = Object.freeze;
var __defProp$9 = Object.defineProperty;
var __template$9 = (cooked, raw) => __freeze$9(__defProp$9(cooked, "raw", { value: __freeze$9(cooked.slice()) }));
var _a$9;
const $$Nav$1 = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate(_a$9 || (_a$9 = __template$9(["", `<nav class="nav" data-astro-cid-ij45lgix> <div class="nav__container" data-astro-cid-ij45lgix> <ul class="nav__container__items-container" data-astro-cid-ij45lgix> <a href="#inicio" data-astro-cid-ij45lgix><li class="nav__container__items-container__item" data-astro-cid-ij45lgix>
INICIO
</li></a> <a href="#carta" data-astro-cid-ij45lgix><li class="nav__container__items-container__item" data-astro-cid-ij45lgix>CARTA</li></a> <a href="#restaurantes" data-astro-cid-ij45lgix><li class="nav__container__items-container__item" data-astro-cid-ij45lgix>
RESTAURANTES
</li></a> <a href="#nuestra-historia" data-astro-cid-ij45lgix><li class="nav__container__items-container__item" data-astro-cid-ij45lgix>
NUESTRA HISTORIA
</li></a> </ul> </div> <hr class="nav__mark" data-astro-cid-ij45lgix> </nav>  <script>
    if (location.pathname == "/") {
        const nav = document.querySelector(".nav");
        const ul = document.querySelector(".nav__container__items-container");
        const items = document.querySelectorAll(
            ".nav__container__items-container__item",
        );
        const mark = document.querySelector(".nav__mark");
        const container = document.querySelector(".nav__container");

        window.addEventListener("scroll", () => {
            const scrollPosition = window.scrollX;
            let threshold = 1000; // Cambia esto seg\xFAn la cantidad de scroll requerida
            if (window.screen.availWidth <= 1280) {
                threshold = 500;
            } else {
                threshold = 1000;
            }

            if (scrollPosition > threshold) {
                nav.classList.add("fixed");
                ul.classList.add("ul-fixed");
                mark.style.display = "none";
                items.forEach((item) => {
                    item.classList.add("fixed-item");
                });
                if (document.querySelector('.fixed') != null) {
                    document.querySelector(".fixed").style.animation =
                    "appear 1s forwards";
                }
                container.classList.add("fixed-container");
            } else {
                if (document.querySelector(".fixed")){
                    document.querySelector(".fixed").style.animation = "none";
                }
                nav.classList.remove("fixed");
                ul.classList.remove("ul-fixed");
                mark.style.display = "block";
                items.forEach((item) => {
                    item.classList.remove("fixed-item");
                });
                container.classList.remove("fixed-container");
            }
        });
    }
<\/script>`])), maybeRenderHead());
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Header/Nav.astro", undefined);

var __freeze$8 = Object.freeze;
var __defProp$8 = Object.defineProperty;
var __template$8 = (cooked, raw) => __freeze$8(__defProp$8(cooked, "raw", { value: __freeze$8(raw || cooked.slice()) }));
var _a$8;
const $$Slider = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate(_a$8 || (_a$8 = __template$8(["", '<div class="slider-container" data-astro-cid-raabsxhx> <div class="slider-container__wrapper" data-astro-cid-raabsxhx> <video class="slider-container__wrapper__img" autoplay muted loop data-astro-cid-raabsxhx> <source src="/thecubeday.mp4" type="video/mp4" data-astro-cid-raabsxhx> </video> <!-- \n        <img\n            src="https://www.shutterstock.com/image-photo/empty-coffee-table-over-defocused-600nw-1810878547.jpg"\n            alt="TheCubeDay"\n            class="slider-container__wrapper__img"\n        />\n        <img\n            src="https://i.pinimg.com/736x/90/f5/4e/90f54ea794aed078324ddb4abd1100c3.jpg"\n            alt="CubeDay"\n            class="slider-container__wrapper__img"\n        /> --> </div> <a class="slider-container__wrapper__btn-container" href="/choose" data-astro-cid-raabsxhx> <button type="button" class="slider-container__wrapper__btn-container__btn" data-astro-cid-raabsxhx><p class="slider-container__wrapper__btn-container__btn__txt" data-astro-cid-raabsxhx>\nRESERVAR MESA\n</p></button> </a> <a class="slider-container__wrapper__arrow-container" href="#nuestra-historia" data-astro-cid-raabsxhx> <div class="slider-container__wrapper__arrow-container__arrow" data-astro-cid-raabsxhx></div> </a> </div>  <!-- <script is:inline>\n    let currentSlide = 0;\n    const slider = document.querySelector(".slider-container__wrapper");\n    const slides = document.querySelectorAll(".slider-container__wrapper__img");\n    const dots = document.querySelectorAll(\n        ".slider-container__dots-container__dot",\n    );\n    const totalSlides = slides.length;\n\n    function showSlide(index) {\n        slider.style.transform = `translateX(-${index * 100}%)`;\n        dots.forEach((dot) => dot.classList.remove("active"));\n        dots[index].classList.add("active");\n        currentSlide = index;\n    }\n\n    // Navegaci\xF3n autom\xE1tica\n    function autoSlide() {\n        currentSlide = (currentSlide + 1) % totalSlides;\n        showSlide(currentSlide);\n    }\n\n    let slideInterval = setInterval(autoSlide, 3000); // Cambiar cada 3 segundos\n\n    // Permitir que los usuarios hagan clic en los puntitos\n    dots.forEach((dot, index) => {\n        dot.addEventListener("click", () => {\n            clearInterval(slideInterval); // Detener el deslizamiento autom\xE1tico\n            showSlide(index); // Mostrar la imagen seleccionada\n            slideInterval = setInterval(autoSlide, 3000); // Reiniciar el intervalo\n        });\n    });\n<\/script> --> <script>\n    let currentSlide = 0;\n    const slider = document.querySelector(".slider-container__wrapper");\n    const slides = document.querySelectorAll(".slider-container__wrapper__img");\n    const dots = document.querySelectorAll(".slider-container__dots-container__dot");\n    const totalSlides = slides.length;\n\n    function showSlide(index) {\n        slider.style.transform = `translateX(-${index * 100}%)`;\n        dots.forEach((dot) => dot.classList.remove("active"));\n        dots[index].classList.add("active");\n        currentSlide = index;\n    }\n\n    // Navegaci\xF3n autom\xE1tica\n    function autoSlide() {\n        currentSlide = (currentSlide + 1) % totalSlides;\n        showSlide(currentSlide);\n    }\n\n    let slideInterval = setInterval(autoSlide, 3000); // Cambiar cada 3 segundos\n\n    // Permitir que los usuarios hagan clic en los puntitos\n    dots.forEach((dot, index) => {\n        dot.addEventListener("click", () => {\n            clearInterval(slideInterval); // Detener el deslizamiento autom\xE1tico\n            showSlide(index); // Mostrar el video seleccionado\n            slideInterval = setInterval(autoSlide, 3000); // Reiniciar el intervalo\n        });\n    });\n<\/script>'], ["", '<div class="slider-container" data-astro-cid-raabsxhx> <div class="slider-container__wrapper" data-astro-cid-raabsxhx> <video class="slider-container__wrapper__img" autoplay muted loop data-astro-cid-raabsxhx> <source src="/thecubeday.mp4" type="video/mp4" data-astro-cid-raabsxhx> </video> <!-- \n        <img\n            src="https://www.shutterstock.com/image-photo/empty-coffee-table-over-defocused-600nw-1810878547.jpg"\n            alt="TheCubeDay"\n            class="slider-container__wrapper__img"\n        />\n        <img\n            src="https://i.pinimg.com/736x/90/f5/4e/90f54ea794aed078324ddb4abd1100c3.jpg"\n            alt="CubeDay"\n            class="slider-container__wrapper__img"\n        /> --> </div> <a class="slider-container__wrapper__btn-container" href="/choose" data-astro-cid-raabsxhx> <button type="button" class="slider-container__wrapper__btn-container__btn" data-astro-cid-raabsxhx><p class="slider-container__wrapper__btn-container__btn__txt" data-astro-cid-raabsxhx>\nRESERVAR MESA\n</p></button> </a> <a class="slider-container__wrapper__arrow-container" href="#nuestra-historia" data-astro-cid-raabsxhx> <div class="slider-container__wrapper__arrow-container__arrow" data-astro-cid-raabsxhx></div> </a> </div>  <!-- <script is:inline>\n    let currentSlide = 0;\n    const slider = document.querySelector(".slider-container__wrapper");\n    const slides = document.querySelectorAll(".slider-container__wrapper__img");\n    const dots = document.querySelectorAll(\n        ".slider-container__dots-container__dot",\n    );\n    const totalSlides = slides.length;\n\n    function showSlide(index) {\n        slider.style.transform = \\`translateX(-\\${index * 100}%)\\`;\n        dots.forEach((dot) => dot.classList.remove("active"));\n        dots[index].classList.add("active");\n        currentSlide = index;\n    }\n\n    // Navegaci\xF3n autom\xE1tica\n    function autoSlide() {\n        currentSlide = (currentSlide + 1) % totalSlides;\n        showSlide(currentSlide);\n    }\n\n    let slideInterval = setInterval(autoSlide, 3000); // Cambiar cada 3 segundos\n\n    // Permitir que los usuarios hagan clic en los puntitos\n    dots.forEach((dot, index) => {\n        dot.addEventListener("click", () => {\n            clearInterval(slideInterval); // Detener el deslizamiento autom\xE1tico\n            showSlide(index); // Mostrar la imagen seleccionada\n            slideInterval = setInterval(autoSlide, 3000); // Reiniciar el intervalo\n        });\n    });\n<\/script> --> <script>\n    let currentSlide = 0;\n    const slider = document.querySelector(".slider-container__wrapper");\n    const slides = document.querySelectorAll(".slider-container__wrapper__img");\n    const dots = document.querySelectorAll(".slider-container__dots-container__dot");\n    const totalSlides = slides.length;\n\n    function showSlide(index) {\n        slider.style.transform = \\`translateX(-\\${index * 100}%)\\`;\n        dots.forEach((dot) => dot.classList.remove("active"));\n        dots[index].classList.add("active");\n        currentSlide = index;\n    }\n\n    // Navegaci\xF3n autom\xE1tica\n    function autoSlide() {\n        currentSlide = (currentSlide + 1) % totalSlides;\n        showSlide(currentSlide);\n    }\n\n    let slideInterval = setInterval(autoSlide, 3000); // Cambiar cada 3 segundos\n\n    // Permitir que los usuarios hagan clic en los puntitos\n    dots.forEach((dot, index) => {\n        dot.addEventListener("click", () => {\n            clearInterval(slideInterval); // Detener el deslizamiento autom\xE1tico\n            showSlide(index); // Mostrar el video seleccionado\n            slideInterval = setInterval(autoSlide, 3000); // Reiniciar el intervalo\n        });\n    });\n<\/script>'])), maybeRenderHead());
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Header/Slider.astro", undefined);

const HeroImg = new Proxy({"src":"/_astro/hero-img.DuIiaDOc.png","width":1652,"height":1652,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Header/hero-img.png";
							}
							
							return target[name];
						}
					});

const Arrow = new Proxy({"src":"/_astro/arrow.B1FuHuAL.png","width":313,"height":397,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Header/arrow.png";
							}
							
							return target[name];
						}
					});

var __freeze$7 = Object.freeze;
var __defProp$7 = Object.defineProperty;
var __template$7 = (cooked, raw) => __freeze$7(__defProp$7(cooked, "raw", { value: __freeze$7(cooked.slice()) }));
var _a$7;
const $$Header$1 = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate(_a$7 || (_a$7 = __template$7(["", '<section class="header" id="inicio" data-astro-cid-2w66rqv5> <aside class="header__banner" data-astro-cid-2w66rqv5>THE CUBE</aside> <main class="header__main" data-astro-cid-2w66rqv5> <div class="header__main__rectangle" data-astro-cid-2w66rqv5> <img', ' alt="Arrow" class="header__main__rectangle__arrow" data-astro-cid-2w66rqv5> <img', ' alt="Quim Rosas" class="header__main__rectangle__img" data-astro-cid-2w66rqv5> <div class="header__main__rectangle__toggle" data-astro-cid-2w66rqv5> <p class="header__main__rectangle__toggle__txt" data-astro-cid-2w66rqv5>\n\xA1Disfruta de nuestra\n</p> <div class="header__main__rectangle__toggle__container" data-astro-cid-2w66rqv5>\ncomida\n<span class="header__main__rectangle__toggle--blue" data-astro-cid-2w66rqv5>ven</span><span class="header__main__rectangle__toggle--orange" data-astro-cid-2w66rqv5>ezol</span><span class="header__main__rectangle__toggle--red" data-astro-cid-2w66rqv5>ana!</span> </div> </div> </div> </main> ', " ", ' <!-- <Aside /> --> </section>  <script>\n    document.addEventListener("DOMContentLoaded", () => {\n        const banner = document.querySelector(".header__banner");\n        if (banner) {\n            banner.classList.add("fade-in");\n        }\n    });\n<\/script>'])), maybeRenderHead(), addAttribute(Arrow.src, "src"), addAttribute(HeroImg.src, "src"), renderComponent($$result, "Nav", $$Nav$1, { "data-astro-cid-2w66rqv5": true }), renderComponent($$result, "Slider", $$Slider, { "data-astro-cid-2w66rqv5": true }));
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Header/Header.astro", undefined);

const $$ResponsiveNav = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<nav class="nav responsive-nav" data-astro-cid-4c6s7rku> <h1 class="nav__title" data-astro-cid-4c6s7rku>THE CUBE</h1> <hr class="nav__mark" data-astro-cid-4c6s7rku> <div class="nav__container" data-astro-cid-4c6s7rku> <ul class="nav__container__items-container" data-astro-cid-4c6s7rku> <a href="#inicio" data-astro-cid-4c6s7rku><li class="nav__container__items-container__item" data-astro-cid-4c6s7rku>INICIO</li></a> <a href="#carta" data-astro-cid-4c6s7rku><li class="nav__container__items-container__item" data-astro-cid-4c6s7rku>CARTA</li></a> <a href="#restaurantes" data-astro-cid-4c6s7rku><li class="nav__container__items-container__item" data-astro-cid-4c6s7rku>RESTAURANTES</li></a> <a href="#nuestra-historia" data-astro-cid-4c6s7rku><li class="nav__container__items-container__item" data-astro-cid-4c6s7rku>NUESTRA HISTORIA</li></a> </ul> </div> </nav> `;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/ResponsiveNav.astro", undefined);

const Img$2 = new Proxy({"src":"/_astro/interactive.BORFPVwV.png","width":600,"height":400,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Main/interactive.png";
							}
							
							return target[name];
						}
					});

var __freeze$6 = Object.freeze;
var __defProp$6 = Object.defineProperty;
var __template$6 = (cooked, raw) => __freeze$6(__defProp$6(cooked, "raw", { value: __freeze$6(raw || cooked.slice()) }));
var _a$6;
const $$Article1 = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate(_a$6 || (_a$6 = __template$6(["", '<article class="article" data-astro-cid-fisyys5h> <div class="article__title-container" data-astro-cid-fisyys5h> <a href="https://visionary-pie-e794e8.netlify.app/carta?fbclid=PAZXh0bgNhZW0CMTEAAaZlhUU_nsy98pwXBBfz2_l3AnjGRMDnxaKzJdDEY84gwaXhpFJDkLf-47c_aem_IvGuSDbU151WV5QPswWcHQ" target="_blank" data-astro-cid-fisyys5h><h1 class="article__title-container__title" data-astro-cid-fisyys5h> <img', ' class="article__title-container__title__img article__title-container__title__img--1" data-astro-cid-fisyys5h> <img', ' class="article__title-container__title__img article__title-container__title__img--2" data-astro-cid-fisyys5h> <img', ' class="article__title-container__title__img article__title-container__title__img--3" data-astro-cid-fisyys5h> <img', ' class="article__title-container__title__img article__title-container__title__img--4" data-astro-cid-fisyys5h> <img', ' class="article__title-container__title__img article__title-container__title__img--5" data-astro-cid-fisyys5h> <span class="article__title-container__title__span article__title-container__title__span--1" data-astro-cid-fisyys5h>LA CARTA</span><span class="article__title-container__title__span article__title-container__title__span--2" data-astro-cid-fisyys5h>LA CARTA</span> </h1></a> <h2 class="article__title-container__subtitle" data-astro-cid-fisyys5h>\nAREPAS, BRAVAS Y SALCHIPAPAS <br class="bd" data-astro-cid-fisyys5h> CON <br class="bm" data-astro-cid-fisyys5h>SUS TOPPINGS, APERITIVOS\n<br class="bd" data-astro-cid-fisyys5h> VENEZOLANOS...\n</h2> </div> </article>  <!-- <script is:inline>\n    const arepitasArr = document.querySelectorAll(\'.article__title-container__title__img\');\n    console.log(arepitasArr);\n    arepitasArr.forEach(arepita =>{\n        arepita.style.left = `${Math.floor(Math.random()*400)}px`\n    })\n<\/script> -->'], ["", '<article class="article" data-astro-cid-fisyys5h> <div class="article__title-container" data-astro-cid-fisyys5h> <a href="https://visionary-pie-e794e8.netlify.app/carta?fbclid=PAZXh0bgNhZW0CMTEAAaZlhUU_nsy98pwXBBfz2_l3AnjGRMDnxaKzJdDEY84gwaXhpFJDkLf-47c_aem_IvGuSDbU151WV5QPswWcHQ" target="_blank" data-astro-cid-fisyys5h><h1 class="article__title-container__title" data-astro-cid-fisyys5h> <img', ' class="article__title-container__title__img article__title-container__title__img--1" data-astro-cid-fisyys5h> <img', ' class="article__title-container__title__img article__title-container__title__img--2" data-astro-cid-fisyys5h> <img', ' class="article__title-container__title__img article__title-container__title__img--3" data-astro-cid-fisyys5h> <img', ' class="article__title-container__title__img article__title-container__title__img--4" data-astro-cid-fisyys5h> <img', ' class="article__title-container__title__img article__title-container__title__img--5" data-astro-cid-fisyys5h> <span class="article__title-container__title__span article__title-container__title__span--1" data-astro-cid-fisyys5h>LA CARTA</span><span class="article__title-container__title__span article__title-container__title__span--2" data-astro-cid-fisyys5h>LA CARTA</span> </h1></a> <h2 class="article__title-container__subtitle" data-astro-cid-fisyys5h>\nAREPAS, BRAVAS Y SALCHIPAPAS <br class="bd" data-astro-cid-fisyys5h> CON <br class="bm" data-astro-cid-fisyys5h>SUS TOPPINGS, APERITIVOS\n<br class="bd" data-astro-cid-fisyys5h> VENEZOLANOS...\n</h2> </div> </article>  <!-- <script is:inline>\n    const arepitasArr = document.querySelectorAll(\'.article__title-container__title__img\');\n    console.log(arepitasArr);\n    arepitasArr.forEach(arepita =>{\n        arepita.style.left = \\`\\${Math.floor(Math.random()*400)}px\\`\n    })\n<\/script> -->'])), maybeRenderHead(), addAttribute(Img$2.src, "src"), addAttribute(Img$2.src, "src"), addAttribute(Img$2.src, "src"), addAttribute(Img$2.src, "src"), addAttribute(Img$2.src, "src"));
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Main/Article1.astro", undefined);

const Img3 = new Proxy({"src":"/_astro/Img1.BPK0_t_L.png","width":1600,"height":1279,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Main/Img1.png";
							}
							
							return target[name];
						}
					});

const Img2 = new Proxy({"src":"/_astro/Img2.DJBsmBLo.png","width":1280,"height":769,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Main/Img2.png";
							}
							
							return target[name];
						}
					});

const $$ImgLoader = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<span class="loader" data-astro-cid-bw6qogcc></span> `;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Loaders/ImgLoader.astro", undefined);

const $$Article2 = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<article class="article" data-astro-cid-3ux6wwo7> <div class="article__img-container" data-astro-cid-3ux6wwo7> <div class="article__img-container__container" data-astro-cid-3ux6wwo7> ${renderComponent($$result, "ImgLoader", $$ImgLoader, { "data-astro-cid-3ux6wwo7": true })} ${renderComponent($$result, "Image", $$Image, { "src": Img3, "alt": "TheCubeDay", "width": 206, "class": "article__img-container__container__img article__img-container__container__img--1", "quality": "high", "format": "avif", "aria-hidden": true, "data-astro-cid-3ux6wwo7": true })} </div> <div class="article__img-container__container" data-astro-cid-3ux6wwo7> ${renderComponent($$result, "ImgLoader", $$ImgLoader, { "data-astro-cid-3ux6wwo7": true })} ${renderComponent($$result, "Image", $$Image, { "src": Img2, "alt": "TheCubeDay", "width": 792, "class": "article__img-container__container__img article__img-container__container__img--2", "quality": "high", "format": "avif", "aria-hidden": true, "data-astro-cid-3ux6wwo7": true })} </div> </div> </article> `;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Main/Article2.astro", undefined);

const Img1 = new Proxy({"src":"/_astro/Img3.BICoqh3P.png","width":1280,"height":1024,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Main/Img3.png";
							}
							
							return target[name];
						}
					});

const Img4 = new Proxy({"src":"/_astro/Img4.cEIEI4nU.png","width":1280,"height":1024,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Main/Img4.png";
							}
							
							return target[name];
						}
					});

const $$Article3 = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<article class="article" data-astro-cid-sori7h6z> <div class="article__img-container" data-astro-cid-sori7h6z> <div class="article__img-container__container" data-astro-cid-sori7h6z> ${renderComponent($$result, "ImgLoader", $$ImgLoader, { "data-astro-cid-sori7h6z": true })} ${renderComponent($$result, "Image", $$Image, { "src": Img1, "alt": "TheCubeDay", "width": 206, "class": "article__img-container__container__img article__img-container__container__img--3", "quality": "high", "format": "avif", "aria-hidden": true, "data-astro-cid-sori7h6z": true })} </div> <div class="article__img-container__container" data-astro-cid-sori7h6z> ${renderComponent($$result, "ImgLoader", $$ImgLoader, { "data-astro-cid-sori7h6z": true })} ${renderComponent($$result, "Image", $$Image, { "src": Img4, "alt": "TheCubeDay", "width": 414, "class": "article__img-container__container__img article__img-container__container__img--4", "quality": "high", "format": "avif", "aria-hidden": true, "data-astro-cid-sori7h6z": true })} </div> </div> </article> `;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Main/Article3.astro", undefined);

const $$Article4 = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<article class="article" data-astro-cid-6jcpiroh> <h2 class="article__subtitle" data-astro-cid-6jcpiroh>
THE CUBE DAY, THE CUBE FUSION, THE CUBE DE LA FONT.
</h2> <h1 class="article__title" data-astro-cid-6jcpiroh>
NUESTROS <a class="article__title--big" href="#restaurantes " data-astro-cid-6jcpiroh> <img${addAttribute(Sticker1.src, "src")} alt="TheCubeDay" class="article__title--big__img article__title--big__img--1" data-astro-cid-6jcpiroh> <img${addAttribute(Sticker2.src, "src")} alt="TheCubeDay" class="article__title--big__img article__title--big__img--2" data-astro-cid-6jcpiroh> <img${addAttribute(Sticker3.src, "src")} alt="TheCubeDay" class="article__title--big__img article__title--big__img--3" data-astro-cid-6jcpiroh> <span class="article__title--big__1" data-astro-cid-6jcpiroh>RESTAURANTES:</span><span class="article__title--big__2" data-astro-cid-6jcpiroh>RESTAURANTES:</span></a> </h1> </article> `;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Main/Article4.astro", undefined);

const $$Gallery$1 = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<div class="gallery" data-astro-cid-zhirm3bo> <div class="gallery__part" data-astro-cid-zhirm3bo> <img${addAttribute(Img1.src, "src")} class="gallery__part__img" height="151" data-astro-cid-zhirm3bo> <img${addAttribute(Img2.src, "src")} class="gallery__part__img" height="293" data-astro-cid-zhirm3bo> </div> <div class="gallery__part" data-astro-cid-zhirm3bo> <img${addAttribute(Img3.src, "src")} class="gallery__part__img" height="277" data-astro-cid-zhirm3bo> <img${addAttribute(Img4.src, "src")} class="gallery__part__img" height="164" data-astro-cid-zhirm3bo> </div> </div> `;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Main/Gallery.astro", undefined);

var __freeze$5 = Object.freeze;
var __defProp$5 = Object.defineProperty;
var __template$5 = (cooked, raw) => __freeze$5(__defProp$5(cooked, "raw", { value: __freeze$5(raw || cooked.slice()) }));
var _a$5;
const $$Main$1 = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate(_a$5 || (_a$5 = __template$5(["", '<section class="main" id="carta" data-astro-cid-7ka4wai2> <div class="main__part" data-astro-cid-7ka4wai2> ', " ", ' </div> <div class="main__part main__part--2" data-astro-cid-7ka4wai2> ', ' </div> <div class="main__part" data-astro-cid-7ka4wai2> <div class="main__part__img-container" data-astro-cid-7ka4wai2> <img', ' class="main__part__img-container__img" width="400" alt="TheCubeWorld" data-astro-cid-7ka4wai2> </div> ', " ", ' </div> <!-- <img src={Img2.src} class="main__interactive-img"> --> </section>  <!--Draggable Arepa --> <script>\n    document.addEventListener(\'DOMContentLoaded\', () =>{\n\n        if (location.pathname == "/") {\n        let newX = 0,\n            newY = 0,\n            startX = 0,\n            startY = 0;\n        let isDragging = false;\n\n            const card = document.querySelector(".main__part__img-container");\n\n            if (!card) {\n                console.error(\n                    "No se encontr\xF3 el elemento .main__part__img-container",\n                );\n                return;\n            }\n\n            card.addEventListener("mousedown", mouseDown);\n\n            function mouseDown(e) {\n                e.preventDefault(); // Previene comportamiento predeterminado del navegador\n                startX = e.clientX;\n                startY = e.clientY;\n                isDragging = true;\n\n                // A\xF1ade eventos globales mientras arrastras\n                document.addEventListener("mousemove", mouseMove);\n                document.addEventListener("mouseup", mouseUp);\n            }\n\n            function mouseMove(e) {\n                if (!isDragging) return;\n\n                // Calcula la nueva posici\xF3n\n                newX = e.clientX - startX;\n                newY = e.clientY - startY;\n\n                // Actualiza las posiciones iniciales para la siguiente iteraci\xF3n\n                startX = e.clientX;\n                startY = e.clientY;\n\n                // Mueve la tarjeta\n                const top = card.offsetTop + newY;\n                const left = card.offsetLeft + newX;\n\n                card.style.top = `${top}px`;\n                card.style.left = `${left}px`;\n                card.style.cursor = "grabbing";\n            }\n\n            function mouseUp() {\n                isDragging = false;\n                card.style.cursor = "grab";\n\n                // Quita los eventos globales una vez se suelta el mouse\n                document.removeEventListener("mousemove", mouseMove);\n                document.removeEventListener("mouseup", mouseUp);\n            }\n    }\n    })\n\n<\/script> <!--Loader --> <script>\n    const imgContainerContainerArr = document.querySelectorAll(\'.article__img-container__container\');\n\n    imgContainerContainerArr.forEach((container) =>{\n        let loader = container.children[0];\n        let img = container.children[1];\n\n        \n        if (img.complete){\n            loader.style.display = "none";\n        } else {\n            img.addEventListener("load", () => {\n                loader.style.display = "none";\n            })\n        }\n    })\n<\/script>'], ["", '<section class="main" id="carta" data-astro-cid-7ka4wai2> <div class="main__part" data-astro-cid-7ka4wai2> ', " ", ' </div> <div class="main__part main__part--2" data-astro-cid-7ka4wai2> ', ' </div> <div class="main__part" data-astro-cid-7ka4wai2> <div class="main__part__img-container" data-astro-cid-7ka4wai2> <img', ' class="main__part__img-container__img" width="400" alt="TheCubeWorld" data-astro-cid-7ka4wai2> </div> ', " ", ' </div> <!-- <img src={Img2.src} class="main__interactive-img"> --> </section>  <!--Draggable Arepa --> <script>\n    document.addEventListener(\'DOMContentLoaded\', () =>{\n\n        if (location.pathname == "/") {\n        let newX = 0,\n            newY = 0,\n            startX = 0,\n            startY = 0;\n        let isDragging = false;\n\n            const card = document.querySelector(".main__part__img-container");\n\n            if (!card) {\n                console.error(\n                    "No se encontr\xF3 el elemento .main__part__img-container",\n                );\n                return;\n            }\n\n            card.addEventListener("mousedown", mouseDown);\n\n            function mouseDown(e) {\n                e.preventDefault(); // Previene comportamiento predeterminado del navegador\n                startX = e.clientX;\n                startY = e.clientY;\n                isDragging = true;\n\n                // A\xF1ade eventos globales mientras arrastras\n                document.addEventListener("mousemove", mouseMove);\n                document.addEventListener("mouseup", mouseUp);\n            }\n\n            function mouseMove(e) {\n                if (!isDragging) return;\n\n                // Calcula la nueva posici\xF3n\n                newX = e.clientX - startX;\n                newY = e.clientY - startY;\n\n                // Actualiza las posiciones iniciales para la siguiente iteraci\xF3n\n                startX = e.clientX;\n                startY = e.clientY;\n\n                // Mueve la tarjeta\n                const top = card.offsetTop + newY;\n                const left = card.offsetLeft + newX;\n\n                card.style.top = \\`\\${top}px\\`;\n                card.style.left = \\`\\${left}px\\`;\n                card.style.cursor = "grabbing";\n            }\n\n            function mouseUp() {\n                isDragging = false;\n                card.style.cursor = "grab";\n\n                // Quita los eventos globales una vez se suelta el mouse\n                document.removeEventListener("mousemove", mouseMove);\n                document.removeEventListener("mouseup", mouseUp);\n            }\n    }\n    })\n\n<\/script> <!--Loader --> <script>\n    const imgContainerContainerArr = document.querySelectorAll(\'.article__img-container__container\');\n\n    imgContainerContainerArr.forEach((container) =>{\n        let loader = container.children[0];\n        let img = container.children[1];\n\n        \n        if (img.complete){\n            loader.style.display = "none";\n        } else {\n            img.addEventListener("load", () => {\n                loader.style.display = "none";\n            })\n        }\n    })\n<\/script>'])), maybeRenderHead(), renderComponent($$result, "Article1", $$Article1, { "data-astro-cid-7ka4wai2": true }), renderComponent($$result, "Article2", $$Article2, { "data-astro-cid-7ka4wai2": true }), renderComponent($$result, "Gallery", $$Gallery$1, { "data-astro-cid-7ka4wai2": true }), addAttribute(Img1$1.src, "src"), renderComponent($$result, "Article3", $$Article3, { "data-astro-cid-7ka4wai2": true }), renderComponent($$result, "Article4", $$Article4, { "data-astro-cid-7ka4wai2": true }));
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Main/Main.astro", undefined);

const Img$1 = new Proxy({"src":"/_astro/robot.BA53JCet.png","width":1504,"height":2792,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Mid/robot.png";
							}
							
							return target[name];
						}
					});

const $$Mid$1 = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<div class="mid" data-astro-cid-zuurr6jb> <div class="mid__content" data-astro-cid-zuurr6jb> <h1 class="mid__title" data-astro-cid-zuurr6jb>
AUTÉNTICO SABOR <br data-astro-cid-zuurr6jb> <span class="mid__title--venezolan" data-astro-cid-zuurr6jb>VENEZOLANO</span> </h1> <p class="mid__content__txt" data-astro-cid-zuurr6jb> <span data-astro-cid-zuurr6jb>
Los restaurantes <b class="mid__content__txt--bold" data-astro-cid-zuurr6jb>The Cube</b>
son el lugar ideal para disfrutar de la auténtica comida venezolana
                en Tarragona, con tres restaurantes que combinan tradición y sabor
                en un ambiente acogedor.
</span> <br data-astro-cid-zuurr6jb> <br data-astro-cid-zuurr6jb> <span data-astro-cid-zuurr6jb>
Ofrecemos una amplia variedad de platos caseros, desde <b class="mid__content__txt--bold" data-astro-cid-zuurr6jb>arepas hasta pabellón criollo, adaptándonos a todas las
                    necesidades con opciones veganas, vegetarianas y sin gluten.</b> Nuestras terrazas son perfectas para relajarte y disfrutar del
                sol mientras saboreas lo mejor de Venezuela.
</span> <br data-astro-cid-zuurr6jb> <br data-astro-cid-zuurr6jb> <span class="mid__content__txt--brown" data-astro-cid-zuurr6jb>
¡Ven y vive una experiencia gastronómica única que te
                transportará al corazón de nuestra cultura!
</span> </p> </div> <img${addAttribute(Img$1.src, "src")} class="mid__img" alt="TheCubeWorld" data-astro-cid-zuurr6jb> </div> `;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Mid/Mid.astro", undefined);

const Leaf1 = new Proxy({"src":"/_astro/leafs-1.D74Y75bJ.png","width":1426,"height":512,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Restaurants/Map/r-1/leafs-1.png";
							}
							
							return target[name];
						}
					});

const Leaf2 = new Proxy({"src":"/_astro/leafs-2.BtfuzkZi.png","width":1719,"height":512,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Restaurants/Map/r-1/leafs-2.png";
							}
							
							return target[name];
						}
					});

const Coctail = new Proxy({"src":"/_astro/coctail.DJS242GR.png","width":600,"height":441,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Restaurants/Map/r-2/coctail.png";
							}
							
							return target[name];
						}
					});

const Statue = new Proxy({"src":"/_astro/statue.D_OtWrEs.png","width":2278,"height":1272,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Restaurants/Map/r-3/statue.png";
							}
							
							return target[name];
						}
					});

const $$Astro$4 = createAstro();
const $$Map = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$4, $$props, $$slots);
  Astro2.self = $$Map;
  let {
    bC1,
    bR,
    bRM,
    mapLink,
    tC,
    color1,
    color2,
    leafs = false,
    coctail = false,
    statue = false,
    restaurant,
    link
  } = Astro2.props;
  let leafClass;
  let coctailClass;
  let statueClass;
  if (leafs == true) {
    leafClass = "flex";
  } else {
    leafClass = "none";
  }
  if (coctail == true) {
    coctailClass = "flex";
  } else {
    coctailClass = "none";
  }
  if (statue == true) {
    statueClass = "flex";
  } else {
    statueClass = "none";
  }
  return renderTemplate`${maybeRenderHead()}<section class="container"${addAttribute(`background: linear-gradient(to right, ${color1} 50%, ${color2} 50%);`, "style")} data-astro-cid-4jwmqrcf> <div class="container__map-container"${addAttribute(`border: 17px solid ${bC1}; border-radius: 0px 0px ${bR} ${bR};`, "style")} data-astro-cid-4jwmqrcf> <iframe class="container__map-container__map"${addAttribute(`border-radius: 0px 0px ${bRM} ${bRM}`, "style")} frameborder="0" scrolling="no" marginheight="0" marginwidth="0"${addAttribute(mapLink, "src")} title="THECUBE" data-astro-cid-4jwmqrcf></iframe> <!-- <img src="https://staticmapmaker.com/img/google-placeholder.png" alt="" class="container__map-container__img"> --> </div> <a${addAttribute(link, "href")} type="button" class="container__btn"${addAttribute(`color: ${tC}; border-radius: ${bR} ${bR} 0px 0px`, "style")}${addAttribute(restaurant, "data-restaurant")} data-astro-cid-4jwmqrcf> <div class="container__leafs" data-astro-cid-4jwmqrcf> <img${addAttribute(Leaf1.src, "src")}${addAttribute(`display: ${leafClass}`, "style")} class="container__leafs__img container__leafs__img--1" data-astro-cid-4jwmqrcf> <img${addAttribute(Leaf2.src, "src")}${addAttribute(`display: ${leafClass}`, "style")} class="container__leafs__img container__leafs__img--2" data-astro-cid-4jwmqrcf> </div> <div class="container__coctail" data-astro-cid-4jwmqrcf> <img${addAttribute(Coctail.src, "src")}${addAttribute(`display: ${coctailClass}`, "style")} class="container__coctail__img" data-astro-cid-4jwmqrcf> </div> <div class="container__statue" data-astro-cid-4jwmqrcf> <img${addAttribute(Statue.src, "src")}${addAttribute(`display: ${statueClass}`, "style")} class="container__statue__img" data-astro-cid-4jwmqrcf> </div> <p class="container__btn__txt" data-astro-cid-4jwmqrcf>RESERVAR MESA</p> </a> </section> `;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Restaurants/Map.astro", undefined);

const $$Astro$3 = createAstro();
const $$Tags = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$3, $$props, $$slots);
  Astro2.self = $$Tags;
  const { icon, txt, bG, iC, tC } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<div class="tag"${addAttribute(`background-color: ${bG}`, "style")} data-astro-cid-nu5udqmg> <i${addAttribute(`fa-solid fa-${icon} tag__icon`, "class")}${addAttribute(`color: ${iC}`, "style")} data-astro-cid-nu5udqmg></i> <p class="tag__txt"${addAttribute(`color: ${tC}`, "style")} data-astro-cid-nu5udqmg>${txt}</p> </div> `;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Restaurants/Tags.astro", undefined);

const $$Astro$2 = createAstro();
const $$Gallery = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$Gallery;
  const { src1, src2, src3, src4, restaurant, bR, text1, text2, text3, text4 } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<div class="gallery"${addAttribute(restaurant, "data-restaurant")} data-astro-cid-h7p7vtst> <div class="gallery__container gallery__container--1"${addAttribute(`border-radius: ${bR};`, "style")} data-astro-cid-h7p7vtst> ${renderComponent($$result, "ImgLoader", $$ImgLoader, { "data-astro-cid-h7p7vtst": true })} ${renderComponent($$result, "Image", $$Image, { "src": src1, "alt": text1, "class": "gallery__img gallery__img--1", "style": `border-radius: ${bR};`, "data-astro-cid-h7p7vtst": true })} <div class="gallery__overlay" data-astro-cid-h7p7vtst> <div class="gallery__info" data-astro-cid-h7p7vtst> <p data-astro-cid-h7p7vtst>${text1}</p> </div> </div> </div> <div class="gallery__container gallery__container--2"${addAttribute(`border-radius: ${bR};`, "style")} data-astro-cid-h7p7vtst> ${renderComponent($$result, "ImgLoader", $$ImgLoader, { "data-astro-cid-h7p7vtst": true })} ${renderComponent($$result, "Image", $$Image, { "src": src2, "alt": text2, "class": "gallery__img gallery__img--2", "style": `border-radius: ${bR};`, "data-astro-cid-h7p7vtst": true })} <div class="gallery__overlay" data-astro-cid-h7p7vtst> <div class="gallery__info" data-astro-cid-h7p7vtst> <p data-astro-cid-h7p7vtst>${text2}</p> </div> </div> </div> <div class="gallery__container gallery__container--3"${addAttribute(`border-radius: ${bR};`, "style")} data-astro-cid-h7p7vtst> ${renderComponent($$result, "ImgLoader", $$ImgLoader, { "data-astro-cid-h7p7vtst": true })} ${renderComponent($$result, "Image", $$Image, { "src": src3, "alt": text3, "class": "gallery__img gallery__img--3", "style": `border-radius: ${bR};`, "data-astro-cid-h7p7vtst": true })} <div class="gallery__overlay" data-astro-cid-h7p7vtst> <div class="gallery__info" data-astro-cid-h7p7vtst> <p data-astro-cid-h7p7vtst>${text3}</p> </div> </div> </div> <div class="gallery__container gallery__container--4"${addAttribute(`border-radius: ${bR};`, "style")} data-astro-cid-h7p7vtst> ${renderComponent($$result, "ImgLoader", $$ImgLoader, { "data-astro-cid-h7p7vtst": true })} ${renderComponent($$result, "Image", $$Image, { "src": src4, "alt": text4, "class": "gallery__img gallery__img--4", "style": `border-radius: ${bR};`, "data-astro-cid-h7p7vtst": true })} <div class="gallery__overlay" data-astro-cid-h7p7vtst> <div class="gallery__info" data-astro-cid-h7p7vtst> <p data-astro-cid-h7p7vtst>${text4}</p> </div> </div> </div> </div> `;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Restaurants/Gallery.astro", undefined);

const $$Astro$1 = createAstro();
const $$Restaurant$1 = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$Restaurant$1;
  const {
    title,
    title2,
    tC1,
    tC2,
    bC,
    bR,
    src1,
    src2,
    bG,
    restaurant,
    tags,
    scrollAmmount,
    sourceArray,
    sticker
  } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<article class="container"${addAttribute(`background-color: ${bG}`, "style")}${addAttribute(restaurant, "data-restaurant")} data-astro-cid-ffdpmie4> <div class="container__sticker-container" data-astro-cid-ffdpmie4> <img${addAttribute(sticker.src, "src")} class="container__sticker" data-astro-cid-ffdpmie4> </div> <div class="container__part container__part--1" data-astro-cid-ffdpmie4> <h1 class="container__part__title"${addAttribute(`color: ${tC1};`, "style")} data-astro-cid-ffdpmie4${addAttribute(renderTransition($$result, "idqviebh", "", restaurant), "data-astro-transition-scope")}> ${title}<span class="container__part__title--color"${addAttribute(`color: ${tC2}`, "style")} data-astro-cid-ffdpmie4> ${title2}</span> </h1> </div> <div class="container__part container__part--2" data-astro-cid-ffdpmie4> <marquee class="container__part__marquee"${addAttribute(scrollAmmount, "scrollamount")} data-astro-cid-ffdpmie4> <div class="container__part__marquee__content" data-astro-cid-ffdpmie4> ${tags.map((tag) => renderTemplate`${renderComponent($$result, "Tags", $$Tags, { "icon": tag[0], "txt": tag[1], "bG": tag[2], "iC": tag[3], "tC": tag[4], "data-astro-cid-ffdpmie4": true })}`)} </div> </marquee> </div> <div class="container__part container__part--3" data-astro-cid-ffdpmie4> ${sourceArray.map((src, index) => renderTemplate`${renderComponent($$result, "Gallery", $$Gallery, { "key": index, "src1": src[0], "src2": src[1], "src3": src[2], "src4": src[3], "restaurant": src[4], "bR": src[5], "text1": src[6], "text2": src[7], "text3": src[8], "text4": src[9], "data-astro-cid-ffdpmie4": true })}`)} </div> </article> `;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Restaurants/Restaurant.astro", "self");

const r1Img1$1 = new Proxy({"src":"/_astro/img-1.ZM2RKdnR.png","width":550,"height":412,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Restaurants/r-1/img-1.png";
							}
							
							return target[name];
						}
					});

const r1Img2$1 = new Proxy({"src":"/_astro/img-2.Dz1xd3U-.png","width":680,"height":510,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Restaurants/r-1/img-2.png";
							}
							
							return target[name];
						}
					});

const r2Img1$1 = new Proxy({"src":"/_astro/img-1.I42a_Qxr.png","width":1200,"height":900,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Restaurants/r-2/img-1.png";
							}
							
							return target[name];
						}
					});

const r2Img2$1 = new Proxy({"src":"/_astro/img-2.Dn-JQsQo.png","width":983,"height":1311,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Restaurants/r-2/img-2.png";
							}
							
							return target[name];
						}
					});

const r3Img1$1 = new Proxy({"src":"/_astro/img-1.3wGG9x68.png","width":512,"height":288,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Restaurants/r-3/img-1.png";
							}
							
							return target[name];
						}
					});

const r3Img2$1 = new Proxy({"src":"/_astro/img-2.CjgangNP.png","width":384,"height":512,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Restaurants/r-3/img-2.png";
							}
							
							return target[name];
						}
					});

const r1Img1 = new Proxy({"src":"/_astro/img-1.DOkm_UP2.png","width":2880,"height":2304,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Restaurants/r-1/dishes/img-1.png";
							}
							
							return target[name];
						}
					});

const r1Img2 = new Proxy({"src":"/_astro/img-2.CZcil7W9.png","width":2161,"height":1440,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Restaurants/r-1/dishes/img-2.png";
							}
							
							return target[name];
						}
					});

const r1Img3 = new Proxy({"src":"/_astro/img-3.DBYf5jfi.png","width":2160,"height":1440,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Restaurants/r-1/dishes/img-3.png";
							}
							
							return target[name];
						}
					});

const r1Img4 = new Proxy({"src":"/_astro/img-4.BuJG0V2h.png","width":2160,"height":1440,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Restaurants/r-1/dishes/img-4.png";
							}
							
							return target[name];
						}
					});

const r2Img1 = new Proxy({"src":"/_astro/img-1.QY7wO2Og.jpeg","width":1440,"height":1800,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Restaurants/r-2/dishes/img-1.jpeg";
							}
							
							return target[name];
						}
					});

const r2Img2 = new Proxy({"src":"/_astro/img-2.DtME_gnR.jpeg","width":1440,"height":1800,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Restaurants/r-2/dishes/img-2.jpeg";
							}
							
							return target[name];
						}
					});

const r2Img3 = new Proxy({"src":"/_astro/img-3.C6QPkZko.jpeg","width":1440,"height":1440,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Restaurants/r-2/dishes/img-3.jpeg";
							}
							
							return target[name];
						}
					});

const r2Img4 = new Proxy({"src":"/_astro/img-4.BsWyNXBh.jpeg","width":1440,"height":1800,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Restaurants/r-2/dishes/img-4.jpeg";
							}
							
							return target[name];
						}
					});

const r3Img1 = new Proxy({"src":"/_astro/img-1.Puz0r-1A.jpeg","width":1024,"height":1280,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Restaurants/r-3/dishes/img-1.jpeg";
							}
							
							return target[name];
						}
					});

const r3Img2 = new Proxy({"src":"/_astro/img-2.CScf-f-o.jpeg","width":1024,"height":1280,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Restaurants/r-3/dishes/img-2.jpeg";
							}
							
							return target[name];
						}
					});

const r3Img3 = new Proxy({"src":"/_astro/img-3.BpOFbrlA.jpeg","width":1024,"height":1280,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Restaurants/r-3/dishes/img-3.jpeg";
							}
							
							return target[name];
						}
					});

const r3Img4 = new Proxy({"src":"/_astro/img-4.C1TaIfv3.jpeg","width":1024,"height":1280,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Restaurants/r-3/dishes/img-4.jpeg";
							}
							
							return target[name];
						}
					});

var __freeze$4 = Object.freeze;
var __defProp$4 = Object.defineProperty;
var __template$4 = (cooked, raw) => __freeze$4(__defProp$4(cooked, "raw", { value: __freeze$4(raw || cooked.slice()) }));
var _a$4;
const $$Restaurants = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate(_a$4 || (_a$4 = __template$4(["", '<section class="section" id="restaurantes" data-astro-cid-5n72imqq> <!-- <Stars\n        star1={70}\n        star2={100}\n        star3={100}\n        star4={100}\n        star5={100}\n        bG="#FF9500"\n    /> --> <div class="rectangle" data-astro-cid-5n72imqq></div> ', " ", ' <!-- <Stars\n        star1={70}\n        star2={100}\n        star3={100}\n        star4={100}\n        star5={100}\n        bG="#FFD3AC"\n    /> --> ', " ", ' <!-- <Stars\n        star1={40}\n        star2={100}\n        star3={100}\n        star4={100}\n        star5={100}\n        bG="#191A1C"\n    /> --> ', " ", ' </section>  <!--Sticker Dragging --> <script>\n    const stickers = document.querySelectorAll(".container__sticker-container");\n    console.log(stickers);\n\n    stickers.forEach((sticker) => {\n        let newX = 0,\n            newY = 0,\n            startX = 0,\n            startY = 0;\n        let isDragging = false;\n\n        document.addEventListener("DOMContentLoaded", () => {\n\n            if (!sticker) {\n                console.error(\n                    "No se encontr\xF3 el elemento .main__part__img-container",\n                );\n                return;\n            }\n\n            sticker.addEventListener("mousedown", mouseDown);\n\n            function mouseDown(e) {\n                e.preventDefault(); // Previene comportamiento predeterminado del navegador\n                startX = e.clientX;\n                startY = e.clientY;\n                isDragging = true;\n\n                // A\xF1ade eventos globales mientras arrastras\n                document.addEventListener("mousemove", mouseMove);\n                document.addEventListener("mouseup", mouseUp);\n            }\n\n            function mouseMove(e) {\n                if (!isDragging) return;\n\n                // Calcula la nueva posici\xF3n\n                newX = e.clientX - startX;\n                newY = e.clientY - startY;\n\n                // Actualiza las posiciones iniciales para la siguiente iteraci\xF3n\n                startX = e.clientX;\n                startY = e.clientY;\n\n                // Mueve la tarjeta\n                const top = sticker.offsetTop + newY;\n                const left = sticker.offsetLeft + newX;\n\n                sticker.style.top = `${top}px`;\n                sticker.style.left = `${left}px`;\n                sticker.style.cursor = "grabbing";\n            }\n\n            function mouseUp() {\n                isDragging = false;\n                sticker.style.cursor = "grab";\n\n                // Quita los eventos globales una vez se suelta el mouse\n                document.removeEventListener("mousemove", mouseMove);\n                document.removeEventListener("mouseup", mouseUp);\n            }\n        });\n    });\n<\/script> <!--Img Loading --> <script>\n    const galleryContainerArr = document.querySelectorAll(".gallery__container");\n\n    galleryContainerArr.forEach((container) => {\n        let loader = container.children[0];\n        let img = container.children[1];\n\n        if (img.complete) {\n            loader.style.display = \'none\'\n        } else {\n            img.addEventListener(\'load\', () => {\n                loader.style.display = \'none\'\n            })\n        }\n    });\n<\/script>'], ["", '<section class="section" id="restaurantes" data-astro-cid-5n72imqq> <!-- <Stars\n        star1={70}\n        star2={100}\n        star3={100}\n        star4={100}\n        star5={100}\n        bG="#FF9500"\n    /> --> <div class="rectangle" data-astro-cid-5n72imqq></div> ', " ", ' <!-- <Stars\n        star1={70}\n        star2={100}\n        star3={100}\n        star4={100}\n        star5={100}\n        bG="#FFD3AC"\n    /> --> ', " ", ' <!-- <Stars\n        star1={40}\n        star2={100}\n        star3={100}\n        star4={100}\n        star5={100}\n        bG="#191A1C"\n    /> --> ', " ", ' </section>  <!--Sticker Dragging --> <script>\n    const stickers = document.querySelectorAll(".container__sticker-container");\n    console.log(stickers);\n\n    stickers.forEach((sticker) => {\n        let newX = 0,\n            newY = 0,\n            startX = 0,\n            startY = 0;\n        let isDragging = false;\n\n        document.addEventListener("DOMContentLoaded", () => {\n\n            if (!sticker) {\n                console.error(\n                    "No se encontr\xF3 el elemento .main__part__img-container",\n                );\n                return;\n            }\n\n            sticker.addEventListener("mousedown", mouseDown);\n\n            function mouseDown(e) {\n                e.preventDefault(); // Previene comportamiento predeterminado del navegador\n                startX = e.clientX;\n                startY = e.clientY;\n                isDragging = true;\n\n                // A\xF1ade eventos globales mientras arrastras\n                document.addEventListener("mousemove", mouseMove);\n                document.addEventListener("mouseup", mouseUp);\n            }\n\n            function mouseMove(e) {\n                if (!isDragging) return;\n\n                // Calcula la nueva posici\xF3n\n                newX = e.clientX - startX;\n                newY = e.clientY - startY;\n\n                // Actualiza las posiciones iniciales para la siguiente iteraci\xF3n\n                startX = e.clientX;\n                startY = e.clientY;\n\n                // Mueve la tarjeta\n                const top = sticker.offsetTop + newY;\n                const left = sticker.offsetLeft + newX;\n\n                sticker.style.top = \\`\\${top}px\\`;\n                sticker.style.left = \\`\\${left}px\\`;\n                sticker.style.cursor = "grabbing";\n            }\n\n            function mouseUp() {\n                isDragging = false;\n                sticker.style.cursor = "grab";\n\n                // Quita los eventos globales una vez se suelta el mouse\n                document.removeEventListener("mousemove", mouseMove);\n                document.removeEventListener("mouseup", mouseUp);\n            }\n        });\n    });\n<\/script> <!--Img Loading --> <script>\n    const galleryContainerArr = document.querySelectorAll(".gallery__container");\n\n    galleryContainerArr.forEach((container) => {\n        let loader = container.children[0];\n        let img = container.children[1];\n\n        if (img.complete) {\n            loader.style.display = \'none\'\n        } else {\n            img.addEventListener(\'load\', () => {\n                loader.style.display = \'none\'\n            })\n        }\n    });\n<\/script>'])), maybeRenderHead(), renderComponent($$result, "Restaurant", $$Restaurant$1, { "title": "THE CUBE", "title2": "DAY", "tC1": "#fff", "tC2": "#592D00", "src1": r1Img1$1, "src2": r1Img2$1, "bG": "#FF9500", "bC": "#603B2A", "bR": "26px", "restaurant": "1", "tags": [
    ["wifi", "WI-FI", "#fff", "#000", "#000"],
    ["utensils", "RESERVAS ONLINE", "#fff", "#000", "#000"],
    ["umbrella", "Terraza", "#fff", "#000", "#000"],
    ["leaf", "Vegetariano", "#fff", "#000", "#000"],
    ["wheat-awn", "SIN GLUTEN", "#fff", "#000", "#000"],
    ["mars-double", "LGTBIQ+", "#fff", "#000", "#000"],
    ["bag-shopping", "Para Llevar", "#fff", "#000", "#000"],
    ["truck", "Pedidos", "#fff", "#000", "#000"]
  ], "scrollAmmount": 7, "sourceArray": [
    [r1Img1, r1Img2, r1Img3, r1Img4, "1", "26px", "Arepa de carne desmechada", "Teque\xF1os de harina rellenos de queso", "Teque\xF1os de harina rellenos de queso", "Arepas de carne"]
  ], "sticker": Sticker1, "data-astro-cid-5n72imqq": true }), renderComponent($$result, "Map", $$Map, { "bC1": "#3E1F1F", "bR": "38px", "bRM": "20px", "mapLink": "https://maps.google.com/maps?width=600&height=400&hl=en&q=The Cube Day&t=&z=14&ie=UTF8&iwloc=B&output=embed", "tC": "#fff", "color1": "#FF9500", "color2": "#FFD3AC", "leafs": true, "restaurant": "day", "link": "/thecubeday", "data-astro-cid-5n72imqq": true }), renderComponent($$result, "Restaurant", $$Restaurant$1, { "title": "THE CUBE", "title2": "FUSION", "tC1": "#000", "tC2": "#AF0000", "src1": r2Img1$1, "src2": r2Img2$1, "bG": "#FFD3AC", "bC": "#AF0000", "bR": "0px", "restaurant": "2", "tags": [
    ["clock", "Happy Hour", "#E21B1B", "#fff", "#fff"],
    ["wifi", "WI-FI", "#E21B1B", "#fff", "#fff"],
    ["utensils", "RESERVAS ONLINE", "#E21B1B", "#fff", "#fff"],
    ["umbrella", "Terraza", "#E21B1B", "#fff", "#fff"],
    ["leaf", "Vegetariano", "#E21B1B", "#fff", "#fff"],
    ["wheat-awn", "SIN GLUTEN", "#E21B1B", "#fff", "#fff"],
    ["mars-double", "LGTBIQ+", "#E21B1B", "#fff", "#fff"],
    ["bag-shopping", "Para Llevar", "#E21B1B", "#fff", "#fff"],
    ["truck", "Pedidos", "#E21B1B", "#fff", "#fff"]
  ], "scrollAmmount": 7, "sourceArray": [
    [r2Img1, r2Img3, r2Img2, r2Img4, "2", "0px", "Zumo de naranja con ron y maracuy\xE1", "La Carn\xEDvora", "Salchipapas", "Banoffe (Dulce de leche, galletas lotus y mascarpone)"]
  ], "sticker": Sticker2, "data-astro-cid-5n72imqq": true }), renderComponent($$result, "Map", $$Map, { "bC1": "#af0000", "mapLink": "https://maps.google.com/maps?width=600&height=400&hl=en&q=TheCubeFusion&t=&z=14&ie=UTF8&iwloc=B&output=embed", "tC": "#fff", "color1": "#FFD3AC", "color2": "#191A1C", "coctail": true, "restaurant": "fusion", "link": "/thecubefusion", "data-astro-cid-5n72imqq": true }), renderComponent($$result, "Restaurant", $$Restaurant$1, { "title": "THE CUBE", "title2": "DE LA FONT", "tC1": "#fff", "tC2": "#FF9500", "src1": r3Img1$1, "src2": r3Img2$1, "bG": "#191A1C", "bC": "#603B2A", "bR": "26px", "restaurant": "3", "tags": [
    ["wifi", "WI-FI", "#FFA600", "#000", "#000"],
    ["utensils", "RESERVAS ONLINE", "#FFA600", "#000", "#000"],
    ["umbrella", "Terraza", "#FFA600", "#000", "#000"],
    ["leaf", "Vegetariano", "#FFA600", "#000", "#000"],
    ["wheat-awn", "SIN GLUTEN", "#FFA600", "#000", "#000"],
    ["mars-double", "LGTBIQ+", "#FFA600", "#000", "#000"],
    ["bag-shopping", "Para Llevar", "#FFA600", "#000", "#000"],
    ["truck", "Pedidos", "#FFA600", "#000", "#000"]
  ], "scrollAmmount": 10, "sourceArray": [
    [r3Img1, r3Img2, r3Img3, r3Img4, "3", "26px", "Bravas con bacon y queso", "Bravas", "Platano Frito con queso", 'Salchipapas "Bomba carn\xEDvora"']
  ], "sticker": Sticker3, "data-astro-cid-5n72imqq": true }), renderComponent($$result, "Map", $$Map, { "bC1": "#603B2A", "bR": "38px", "bRM": "20px", "mapLink": "https://maps.google.com/maps?width=600&height=400&hl=en&q=TheCubedelafont&t=&z=14&ie=UTF8&iwloc=B&output=embed", "tC": "#000", "color1": "#191A1C", "color2": "#fbeee0", "statue": true, "restaurant": "font", "link": "/thecubedelafont", "data-astro-cid-5n72imqq": true }));
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Restaurants/Restaurants.astro", undefined);

const $$Section1$1 = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<section class="container" data-astro-cid-jrvlop25> <div class="container__img-container" data-astro-cid-jrvlop25> <img${addAttribute(Img$2.src, "src")} class="container__img-container__img" alt="TheCubeWorld" data-astro-cid-jrvlop25> </div> <div class="container__content" data-astro-cid-jrvlop25> <div data-astro-cid-jrvlop25> <h1 class="container__content__title" data-astro-cid-jrvlop25>
MÁS DE <br data-astro-cid-jrvlop25> </h1> <span class="container__content__title--bold" data-astro-cid-jrvlop25>THE CUBE <span class="container__content__title--bold__small" data-astro-cid-jrvlop25>AQUÍ</span></span> <ul class="container__content__list-container" data-astro-cid-jrvlop25> <li class="container__content__list-container__items" data-astro-cid-jrvlop25> <a href="https://www.instagram.com/thecubeday/?hl=es" target="_blank" data-astro-cid-jrvlop25><i class="fa-brands fa-instagram container__content__list-container__items__icon--1" data-astro-cid-jrvlop25></i></a> <p class="container__content__list-container__items__txt" data-astro-cid-jrvlop25>
@thecubeday
</p> </li> <li class="container__content__list-container__items" data-astro-cid-jrvlop25> <a href="https://www.facebook.com/p/thecubeday-100070554780369/" target="_blank" data-astro-cid-jrvlop25><i class="fa-brands fa-square-facebook container__content__list-container__items__icon--2" data-astro-cid-jrvlop25></i></a> <p class="container__content__list-container__items__txt" data-astro-cid-jrvlop25>
thecubeday
</p> </li> </ul> </div> </div> </section> `;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Aside/Section1.astro", undefined);

const Img = new Proxy({"src":"/_astro/img-1.BsiS6LlN.png","width":679,"height":679,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Aside/img-1.png";
							}
							
							return target[name];
						}
					});

const $$Aside$2 = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<aside class="aside" id="nuestra-historia" data-astro-cid-frgtpijz> ${renderComponent($$result, "Section1", $$Section1$1, { "data-astro-cid-frgtpijz": true })} <div class="aside__img-container" data-astro-cid-frgtpijz> <img${addAttribute(Img.src, "src")} class="aside__img-container__img" alt="TheCubeWorld" data-astro-cid-frgtpijz> </div> <!-- <Section2 /> --> <div class="aside__btn-container" data-astro-cid-frgtpijz> <button type="button" class="aside__btn" onclick="window.location.href='/choose'" data-astro-cid-frgtpijz> <p class="aside__btn__txt" data-astro-cid-frgtpijz>RESERVAR MESA</p> <p class="aside__btn__credits" data-astro-cid-frgtpijz>
Página web realizada por: <br data-astro-cid-frgtpijz><a class="aside__btn__credits--red" href="https://pymeweb.team" target="_blank" data-astro-cid-frgtpijz>PymeWebTeam</a> </p> </button> </div> </aside> `;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Aside/Aside.astro", undefined);

var __freeze$3 = Object.freeze;
var __defProp$3 = Object.defineProperty;
var __template$3 = (cooked, raw) => __freeze$3(__defProp$3(cooked, "raw", { value: __freeze$3(cooked.slice()) }));
var _a$3;
const $$Nav = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate(_a$3 || (_a$3 = __template$3(["", `<nav class="nav m-nav" data-astro-cid-kq4mu3wo> <ul class="nav__list-container" data-astro-cid-kq4mu3wo> <a href="#i" target="_self" data-astro-cid-kq4mu3wo><li class="nav__list-container__items" data-astro-cid-kq4mu3wo>INICIO</li></a> <a href="#c" data-astro-cid-kq4mu3wo><li class="nav__list-container__items" data-astro-cid-kq4mu3wo>CARTA</li></a> <a href="#r" data-astro-cid-kq4mu3wo><li class="nav__list-container__items" data-astro-cid-kq4mu3wo>RESTAURANTES</li></a> <a href="#n" data-astro-cid-kq4mu3wo><li class="nav__list-container__items" data-astro-cid-kq4mu3wo>NUESTRA HISTORIA</li></a> </ul> <hr class="nav__mark" data-astro-cid-kq4mu3wo> <h1 class="nav__title" data-astro-cid-kq4mu3wo>THE CUBE</h1> </nav>  <script>
    window.addEventListener("scroll", function () {
        const nav = document.querySelector(".m-nav");
        nav.classList.add('glass');
        if (window.scrollY > 1){
            nav.classList.add('glass')
        } else if (window.scrollY == 0) {
            nav.classList.remove('glass')
        }
    });
<\/script>`])), maybeRenderHead());
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Mobile/Header/Nav.astro", undefined);

var __freeze$2 = Object.freeze;
var __defProp$2 = Object.defineProperty;
var __template$2 = (cooked, raw) => __freeze$2(__defProp$2(cooked, "raw", { value: __freeze$2(raw || cooked.slice()) }));
var _a$2;
const $$Aside$1 = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate(_a$2 || (_a$2 = __template$2(["", '<aside class="container" data-astro-cid-xwfferp3> <a href="/choose" data-astro-cid-xwfferp3><button type="button" class="container__btn" data-astro-cid-xwfferp3>RESERVAR MESA</button></a> <div class="container__part" data-astro-cid-xwfferp3> <img', ' class="container__part__img container__part__img--1" data-astro-cid-xwfferp3> <video class="container__part__img container__part__img--2" autoplay muted loop playsinline data-astro-cid-xwfferp3> <source src="/thecubeday.mp4" type="video/mp4" data-astro-cid-xwfferp3> </video> </div> </aside>  <script>\n    let newmX = 0,\n        newmY = 0,\n        startmX = 0,\n        startmY = 0;\n    let ismDragging = false;\n\n    document.addEventListener("DOMContentLoaded", () => {\n        const card = document.querySelector(\'.container__part__img--1\');\n\n        if (!card) {\n            console.error("No se encontr\xF3 el elemento .container__part__img--1");\n            return;\n        }\n\n        // Agregar eventos para mouse y touch\n        card.addEventListener("mousedown", startDrag);\n        card.addEventListener("touchstart", startDrag);\n\n        function startDrag(e) {\n            e.preventDefault();\n\n            // Detecta si es un evento de touch o de mouse\n            const isTouch = e.type === "touchstart";\n            const clientX = isTouch ? e.touches[0].clientX : e.clientX;\n            const clientY = isTouch ? e.touches[0].clientY : e.clientY;\n\n            startmX = clientX;\n            startmY = clientY;\n            ismDragging = true;\n\n            // A\xF1ade eventos globales para el movimiento y finalizaci\xF3n\n            if (isTouch) {\n                document.addEventListener("touchmove", dragMove);\n                document.addEventListener("touchend", endDrag);\n            } else {\n                document.addEventListener("mousemove", dragMove);\n                document.addEventListener("mouseup", endDrag);\n            }\n\n            card.style.cursor = \'grabbing\';\n        }\n\n        function dragMove(e) {\n            if (!ismDragging) return;\n\n            // Detecta si es un evento de touch o de mouse\n            const isTouch = e.type === "touchmove";\n            const clientX = isTouch ? e.touches[0].clientX : e.clientX;\n            const clientY = isTouch ? e.touches[0].clientY : e.clientY;\n\n            // Calcula la nueva posici\xF3n\n            newmX = clientX - startmX;\n            newmY = clientY - startmY;\n\n            // Actualiza las posiciones iniciales para la siguiente iteraci\xF3n\n            startmX = clientX;\n            startmY = clientY;\n\n            // Calcula las nuevas coordenadas\n            const top = card.offsetTop + newmY;\n            const left = card.offsetLeft + newmX;\n            if (left > 70){\n                left -= 100\n            }\n\n            // Aplica las nuevas coordenadas al elemento\n            card.style.top = `${top}px`;\n            card.style.left = `${left}px`;\n        }\n\n        function endDrag(e) {\n            ismDragging = false;\n\n            card.style.cursor = \'grab\';\n\n            // Quita los eventos globales\n            document.removeEventListener("mousemove", dragMove);\n            document.removeEventListener("mouseup", endDrag);\n            document.removeEventListener("touchmove", dragMove);\n            document.removeEventListener("touchend", endDrag);\n        }\n    });\n<\/script>'], ["", '<aside class="container" data-astro-cid-xwfferp3> <a href="/choose" data-astro-cid-xwfferp3><button type="button" class="container__btn" data-astro-cid-xwfferp3>RESERVAR MESA</button></a> <div class="container__part" data-astro-cid-xwfferp3> <img', ' class="container__part__img container__part__img--1" data-astro-cid-xwfferp3> <video class="container__part__img container__part__img--2" autoplay muted loop playsinline data-astro-cid-xwfferp3> <source src="/thecubeday.mp4" type="video/mp4" data-astro-cid-xwfferp3> </video> </div> </aside>  <script>\n    let newmX = 0,\n        newmY = 0,\n        startmX = 0,\n        startmY = 0;\n    let ismDragging = false;\n\n    document.addEventListener("DOMContentLoaded", () => {\n        const card = document.querySelector(\'.container__part__img--1\');\n\n        if (!card) {\n            console.error("No se encontr\xF3 el elemento .container__part__img--1");\n            return;\n        }\n\n        // Agregar eventos para mouse y touch\n        card.addEventListener("mousedown", startDrag);\n        card.addEventListener("touchstart", startDrag);\n\n        function startDrag(e) {\n            e.preventDefault();\n\n            // Detecta si es un evento de touch o de mouse\n            const isTouch = e.type === "touchstart";\n            const clientX = isTouch ? e.touches[0].clientX : e.clientX;\n            const clientY = isTouch ? e.touches[0].clientY : e.clientY;\n\n            startmX = clientX;\n            startmY = clientY;\n            ismDragging = true;\n\n            // A\xF1ade eventos globales para el movimiento y finalizaci\xF3n\n            if (isTouch) {\n                document.addEventListener("touchmove", dragMove);\n                document.addEventListener("touchend", endDrag);\n            } else {\n                document.addEventListener("mousemove", dragMove);\n                document.addEventListener("mouseup", endDrag);\n            }\n\n            card.style.cursor = \'grabbing\';\n        }\n\n        function dragMove(e) {\n            if (!ismDragging) return;\n\n            // Detecta si es un evento de touch o de mouse\n            const isTouch = e.type === "touchmove";\n            const clientX = isTouch ? e.touches[0].clientX : e.clientX;\n            const clientY = isTouch ? e.touches[0].clientY : e.clientY;\n\n            // Calcula la nueva posici\xF3n\n            newmX = clientX - startmX;\n            newmY = clientY - startmY;\n\n            // Actualiza las posiciones iniciales para la siguiente iteraci\xF3n\n            startmX = clientX;\n            startmY = clientY;\n\n            // Calcula las nuevas coordenadas\n            const top = card.offsetTop + newmY;\n            const left = card.offsetLeft + newmX;\n            if (left > 70){\n                left -= 100\n            }\n\n            // Aplica las nuevas coordenadas al elemento\n            card.style.top = \\`\\${top}px\\`;\n            card.style.left = \\`\\${left}px\\`;\n        }\n\n        function endDrag(e) {\n            ismDragging = false;\n\n            card.style.cursor = \'grab\';\n\n            // Quita los eventos globales\n            document.removeEventListener("mousemove", dragMove);\n            document.removeEventListener("mouseup", endDrag);\n            document.removeEventListener("touchmove", dragMove);\n            document.removeEventListener("touchend", endDrag);\n        }\n    });\n<\/script>'])), maybeRenderHead(), addAttribute(Img1$1.src, "src"));
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Mobile/Header/Aside.astro", undefined);

const $$Header = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<header class="header" id="i" data-astro-cid-6duvapeh> <main class="header__main" data-astro-cid-6duvapeh> <div class="header__main__rectangle" data-astro-cid-6duvapeh></div> <img${addAttribute(Arrow.src, "src")} class="header__main__arrow" data-astro-cid-6duvapeh> <img${addAttribute(HeroImg.src, "src")} class="header__main__img" data-astro-cid-6duvapeh> </main> ${renderComponent($$result, "Aside", $$Aside$1, { "data-astro-cid-6duvapeh": true })} </header> `;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Mobile/Header/Header.astro", undefined);

const $$Section1 = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<section class="section" id="c" data-astro-cid-4s4u2j3j> <article class="section__article section__article--1" data-astro-cid-4s4u2j3j> <a href="https://visionary-pie-e794e8.netlify.app/carta?fbclid=PAZXh0bgNhZW0CMTEAAaZlhUU_nsy98pwXBBfz2_l3AnjGRMDnxaKzJdDEY84gwaXhpFJDkLf-47c_aem_IvGuSDbU151WV5QPswWcHQ" data-astro-cid-4s4u2j3j><h1 class="section__article__title" data-astro-cid-4s4u2j3j>LA CARTA.</h1></a> <h2 class="section__article__subtitle" data-astro-cid-4s4u2j3j>
AREPAS, BRAVAS Y SALCHIPAPAS CON SUS<br data-astro-cid-4s4u2j3j> TOPPINGS, APERITIVOS VENEZOLANOS...
</h2> </article> <article class="section__article section__article--2" data-astro-cid-4s4u2j3j> <div class="section__article__part" data-astro-cid-4s4u2j3j> <div class="section__article__part__img-container" data-astro-cid-4s4u2j3j> ${renderComponent($$result, "ImgLoader", $$ImgLoader, { "data-astro-cid-4s4u2j3j": true })} ${renderComponent($$result, "Image", $$Image, { "src": Img1, "alt": "TheCubeDay", "aria-hidden": "true", "loading": "lazy", "height": 151, "quality": "high", "decoding": "async", "format": "avif", "class": "section__article__part__img-container__img", "data-astro-cid-4s4u2j3j": true })} </div> <div class="section__article__part__img-container" data-astro-cid-4s4u2j3j> ${renderComponent($$result, "ImgLoader", $$ImgLoader, { "data-astro-cid-4s4u2j3j": true })} ${renderComponent($$result, "Image", $$Image, { "src": Img2, "alt": "TheCubeDay", "aria-hidden": "true", "height": 293, "loading": "lazy", "quality": "high", "decoding": "async", "format": "avif", "class": "section__article__part__img-container__img", "data-astro-cid-4s4u2j3j": true })} </div> </div> <div class="section__article__part" data-astro-cid-4s4u2j3j> <div class="section__article__part__img-container" data-astro-cid-4s4u2j3j> ${renderComponent($$result, "ImgLoader", $$ImgLoader, { "data-astro-cid-4s4u2j3j": true })} ${renderComponent($$result, "Image", $$Image, { "src": Img3, "alt": "TheCubeDay", "aria-hidden": "true", "height": 277, "loading": "lazy", "quality": "high", "decoding": "async", "format": "avif", "class": "section__article__part__img-container__img", "data-astro-cid-4s4u2j3j": true })} </div> <div class="section__article__part__img-container" data-astro-cid-4s4u2j3j> ${renderComponent($$result, "ImgLoader", $$ImgLoader, { "data-astro-cid-4s4u2j3j": true })} ${renderComponent($$result, "Image", $$Image, { "src": Img4, "alt": "TheCubeDay", "aria-hidden": "true", "height": 164, "loading": "lazy", "quality": "high", "decoding": "async", "format": "avif", "class": "section__article__part__img-container__img", "data-astro-cid-4s4u2j3j": true })} </div> </div> </article> <!-- <article class="section__article section__article--3">
        <h1 class="section__article__title section__article__title--big">
            NUESTROS <span
                class="section__article__title section__article__title--big--color"
                >Restaurantes
            </span>
        </h1>
        <h2 class="section__article__subtitle">
            AREPAS, BRAVAS Y SALCHIPAPAS CON SUS<br /> TOPPINGS, APERITIVOS VENEZOLANOS...
        </h2>
    </article> --> </section> `;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Mobile/Main/Section1.astro", undefined);

const $$Mid = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<div class="mid" data-astro-cid-645kzwrb> <div class="mid__content" data-astro-cid-645kzwrb> <h1 class="mid__title" data-astro-cid-645kzwrb>AUTÉNTICO SABOR <br data-astro-cid-645kzwrb> <span class="mid__title--venezolan" data-astro-cid-645kzwrb>VENEZOLANO</span></h1> <p class="mid__content__txt" data-astro-cid-645kzwrb> <span data-astro-cid-645kzwrb>
Los restaurantes <b class="mid__content__txt--bold" data-astro-cid-645kzwrb>The Cube</b>
son el lugar ideal para disfrutar de la auténtica comida venezolana
                en Tarragona, con tres restaurantes que combinan tradición y sabor
                en un ambiente acogedor.
</span> <br data-astro-cid-645kzwrb> <br data-astro-cid-645kzwrb> <span data-astro-cid-645kzwrb>
Ofrecemos una amplia variedad de platos caseros, desde <b class="mid__content__txt--bold" data-astro-cid-645kzwrb>arepas hasta pabellón criollo, adaptándonos a todas las
                    necesidades con opciones veganas, vegetarianas y sin gluten.</b> Nuestras terrazas son perfectas para relajarte y disfrutar del
                sol mientras saboreas lo mejor de Venezuela.
</span> <br data-astro-cid-645kzwrb> <br data-astro-cid-645kzwrb> <span class="mid__content__txt--brown" data-astro-cid-645kzwrb>
¡Ven y vive una experiencia gastronómica única que te
                transportará al corazón de nuestra cultura!
</span> </p> </div> <img${addAttribute(Img$1.src, "src")} class="mid__img" data-astro-cid-645kzwrb> </div> `;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Mobile/Main/Mid.astro", undefined);

const $$Astro = createAstro();
const $$Restaurant = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Restaurant;
  const {
    title,
    title2,
    src1,
    src2,
    src3,
    src4,
    w1,
    h1,
    w2,
    h2,
    mapLink,
    background,
    titleColor,
    title2Color,
    borderColor,
    borderRadius,
    btnBC,
    btnC,
    btnBG,
    sticker,
    link,
    bR,
    tags
  } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<div class="container"${addAttribute(`background-color: ${background}`, "style")} data-astro-cid-4cfyayjl> <div class="container__sticker-container container__sticker-container--mobile" data-astro-cid-4cfyayjl> <img${addAttribute(sticker, "src")} class="container__sticker-container__sticker"${addAttribute(`THE CUBE ${title2}`, "alt")} data-astro-cid-4cfyayjl> </div> <h1 class="container__title"${addAttribute(`color: ${titleColor}`, "style")} data-astro-cid-4cfyayjl> ${title} <span class="container__title--color"${addAttribute(`color: ${title2Color}`, "style")} data-astro-cid-4cfyayjl>${title2}</span> </h1> <div class="container__marquee-container" data-astro-cid-4cfyayjl> <marquee class="container__marquee-container__marquee" scrollamount="7" data-astro-cid-4cfyayjl> <div class="container__marquee-container__marquee__content" data-astro-cid-4cfyayjl> ${tags.map((tag) => renderTemplate`${renderComponent($$result, "Tags", $$Tags, { "icon": tag[0], "txt": tag[1], "bG": tag[2], "iC": tag[3], "tC": tag[4], "data-astro-cid-4cfyayjl": true })}`)} </div> </marquee> </div> <div class="container__img-container" data-astro-cid-4cfyayjl> <div class="container__img-container__part" data-astro-cid-4cfyayjl> <div class="container__img-container__part__img-container" data-astro-cid-4cfyayjl> ${renderComponent($$result, "ImgLoader", $$ImgLoader, { "data-astro-cid-4cfyayjl": true })} ${renderComponent($$result, "Image", $$Image, { "src": src1, "alt": "TheCubeDay", "aria-hidden": "true", "loading": "lazy", "height": 151, "quality": "high", "decoding": "async", "format": "avif", "class": "container__img-container__part__img-container__img", "style": `border-radius: ${bR}px`, "data-astro-cid-4cfyayjl": true })} </div> <div class="container__img-container__part__img-container" data-astro-cid-4cfyayjl> ${renderComponent($$result, "ImgLoader", $$ImgLoader, { "data-astro-cid-4cfyayjl": true })} ${renderComponent($$result, "Image", $$Image, { "src": src2, "alt": "TheCubeDay", "aria-hidden": "true", "loading": "lazy", "height": 293, "quality": "high", "decoding": "async", "format": "avif", "class": "container__img-container__part__img-container__img", "style": `border-radius: ${bR}px`, "data-astro-cid-4cfyayjl": true })} </div> </div> <div class="container__img-container__part" data-astro-cid-4cfyayjl> <div class="container__img-container__part__img-container" data-astro-cid-4cfyayjl> ${renderComponent($$result, "ImgLoader", $$ImgLoader, { "data-astro-cid-4cfyayjl": true })} ${renderComponent($$result, "Image", $$Image, { "src": src3, "alt": "TheCubeDay", "aria-hidden": "true", "loading": "lazy", "height": 277, "quality": "high", "decoding": "async", "format": "avif", "class": "container__img-container__part__img-container__img", "style": `border-radius: ${bR}px`, "data-astro-cid-4cfyayjl": true })} </div> <div class="container__img-container__part__img-container" data-astro-cid-4cfyayjl> ${renderComponent($$result, "ImgLoader", $$ImgLoader, { "data-astro-cid-4cfyayjl": true })} ${renderComponent($$result, "Image", $$Image, { "src": src4, "alt": "TheCubeDay", "aria-hidden": "true", "loading": "lazy", "height": 164, "quality": "high", "decoding": "async", "format": "avif", "class": "container__img-container__part__img-container__img", "style": `border-radius: ${bR}px`, "data-astro-cid-4cfyayjl": true })} </div> </div> <!-- <img
            src={src1.src}
            class="container__img-container__img container__img-container__img--1"
            width={w1}
            height={h1}
            style=\`border-radius: \${borderRadius}; border: 5px solid \${borderColor}\`
        />
        <img
            src={src2.src}
            class="container__img-container__img container__img-container__img--2"
            width={w2}
            height={h2}
            style=\`border-radius: \${borderRadius}; border: 5px solid \${borderColor}\`
        /> --> </div> <div class="container__map-container container__map-container--mobile" data-astro-cid-4cfyayjl> ${renderComponent($$result, "ImgLoader", $$ImgLoader, { "data-astro-cid-4cfyayjl": true })} <iframe class="container__map-container__map"${addAttribute(`border-top: 5px solid ${borderColor}; border-bottom: 5px solid ${borderColor};`, "style")} frameborder="0" scrolling="no" marginheight="0" marginwidth="0"${addAttribute(mapLink, "src")} data-astro-cid-4cfyayjl></iframe> <!-- <img src="https://staticmapmaker.com/img/google-placeholder.png" alt="" class="container__map-container__img"> --> </div> <a${addAttribute(link, "href")} data-astro-cid-4cfyayjl><button type="button" class="container__btn"${addAttribute(`background-color: ${btnBG}; border-top: 12px solid ${btnBC}; border-bottom: 12px solid ${btnBC}; color: ${btnC}`, "style")} data-astro-cid-4cfyayjl>RESERVAR MESA</button></a> </div> `;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Mobile/Main/Restaurant.astro", undefined);

const $$Aside = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<aside class="container" data-astro-cid-jx7zpv3i> <img${addAttribute(Img$2.src, "src")} class="container__img" data-astro-cid-jx7zpv3i> <div class="container__content" data-astro-cid-jx7zpv3i> <h1 class="container__content__title" data-astro-cid-jx7zpv3i>MÁS DE <br data-astro-cid-jx7zpv3i> <span class="container__content__title--bold" data-astro-cid-jx7zpv3i>THE CUBE</span> <br data-astro-cid-jx7zpv3i> AQUÍ</h1> <ul class="container__content__list-container" data-astro-cid-jx7zpv3i> <li class="container__content__list-container__items" data-astro-cid-jx7zpv3i> <a href="https://www.instagram.com/thecubeday/?hl=es" target="_blank" data-astro-cid-jx7zpv3i><i class="fa-brands fa-instagram" data-astro-cid-jx7zpv3i></i></a> <p class="container__content__list-container__items__txt" data-astro-cid-jx7zpv3i>
@thecubeday
</p> </li> <li class="container__content__list-container__items" data-astro-cid-jx7zpv3i> <a href="https://www.facebook.com/p/thecubeday-100070554780369/" target="_blank" data-astro-cid-jx7zpv3i><i class="fa-brands fa-square-facebook" data-astro-cid-jx7zpv3i></i></a> <p class="container__content__list-container__items__txt" data-astro-cid-jx7zpv3i>
thecubeday
</p> </li> </ul> </div> </aside> `;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Mobile/Main/Aside.astro", undefined);

var __freeze$1 = Object.freeze;
var __defProp$1 = Object.defineProperty;
var __template$1 = (cooked, raw) => __freeze$1(__defProp$1(cooked, "raw", { value: __freeze$1(raw || cooked.slice()) }));
var _a$1;
const $$Main = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate(_a$1 || (_a$1 = __template$1(["", '<main class="main" data-astro-cid-n53ieyuh> ', " ", ' <div class="main__restaurant" id="r" data-astro-cid-n53ieyuh> ', " ", " ", " </div> ", ' <!-- <Section2 /> --> <button type="button" class="main__btn" onclick="window.open(`/choose`)" data-astro-cid-n53ieyuh>RESERVAR MESA</button> </main>  <!-- Stickers --> <script>\n    document.addEventListener("DOMContentLoaded", () => {\n        const stickers = document.querySelectorAll(\n            ".container__sticker-container--mobile",\n        );\n\n        if (!stickers.length) {\n            console.error(\n                "No se encontraron elementos con la clase .container__sticker-container--mobile",\n            );\n            return;\n        }\n\n        stickers.forEach((card) => {\n            let newmX = 0,\n                newmY = 0,\n                startmX = 0,\n                startmY = 0;\n            let isDragging = false;\n\n            // Agregar eventos al card\n            card.addEventListener("mousedown", startDrag);\n            card.addEventListener("touchstart", startDrag);\n\n            function startDrag(e) {\n                e.preventDefault();\n\n                const isTouch = e.type === "touchstart";\n                const clientX = isTouch ? e.touches[0].clientX : e.clientX;\n                const clientY = isTouch ? e.touches[0].clientY : e.clientY;\n\n                startmX = clientX;\n                startmY = clientY;\n                isDragging = true;\n\n                // Eventos globales\n                if (isTouch) {\n                    document.addEventListener("touchmove", dragMove);\n                    document.addEventListener("touchend", endDrag);\n                } else {\n                    document.addEventListener("mousemove", dragMove);\n                    document.addEventListener("mouseup", endDrag);\n                }\n\n                card.style.cursor = "grabbing";\n            }\n\n            function dragMove(e) {\n                if (!isDragging) return;\n\n                const isTouch = e.type === "touchmove";\n                const clientX = isTouch ? e.touches[0].clientX : e.clientX;\n                const clientY = isTouch ? e.touches[0].clientY : e.clientY;\n\n                // Calcular nuevas coordenadas\n                newmX = clientX - startmX;\n                newmY = clientY - startmY;\n\n                startmX = clientX;\n                startmY = clientY;\n\n                let top = card.offsetTop + newmY;\n                let left = card.offsetLeft + newmX;\n\n                card.style.top = `${top}px`;\n                card.style.left = `${left}px`;\n            }\n\n            function endDrag() {\n                isDragging = false;\n\n                card.style.cursor = "grab";\n\n                document.removeEventListener("mousemove", dragMove);\n                document.removeEventListener("mouseup", endDrag);\n                document.removeEventListener("touchmove", dragMove);\n                document.removeEventListener("touchend", endDrag);\n            }\n        });\n    });\n<\/script> <!--Img Loading --> <script>\n    const imgContainerArr1 = document.querySelectorAll(\n        ".section__article__part__img-container"\n    );\n\n    imgContainerArr1.forEach((container) =>{\n        let loader = container.children[0];\n        let img = container.children[1];\n\n        if (img.complete){\n            loader.style.display = "none";\n        } else {\n            img.addEventListener("load", () => {\n                loader.style.display = "none";\n            })\n        }\n    })\n\n    const imgContainerArr2 = document.querySelectorAll(\n        ".container__img-container__part__img-container"\n    );\n\n    imgContainerArr2.forEach((container) =>{\n        let loader = container.children[0];\n        let img = container.children[1];\n\n        if (img.complete){\n            loader.style.display = "none";\n        } else {\n            img.addEventListener("load", () => {\n                loader.style.display = "none";\n            })\n        }\n    })\n\n    const mapContainerArr = document.querySelectorAll(\n        ".container__map-container--mobile"\n    );\n\n    console.log(mapContainerArr)\n\n    mapContainerArr.forEach((container) =>{\n        let loader = container.children[0];\n        let map = container.children[1];\n\n\n        if (map.complete){\n            loader.style.display = "none";\n        } else {\n            map.addEventListener("load", () => {\n                loader.style.display = "none";\n            })\n        }\n    })\n<\/script>'], ["", '<main class="main" data-astro-cid-n53ieyuh> ', " ", ' <div class="main__restaurant" id="r" data-astro-cid-n53ieyuh> ', " ", " ", " </div> ", ' <!-- <Section2 /> --> <button type="button" class="main__btn" onclick="window.open(\\`/choose\\`)" data-astro-cid-n53ieyuh>RESERVAR MESA</button> </main>  <!-- Stickers --> <script>\n    document.addEventListener("DOMContentLoaded", () => {\n        const stickers = document.querySelectorAll(\n            ".container__sticker-container--mobile",\n        );\n\n        if (!stickers.length) {\n            console.error(\n                "No se encontraron elementos con la clase .container__sticker-container--mobile",\n            );\n            return;\n        }\n\n        stickers.forEach((card) => {\n            let newmX = 0,\n                newmY = 0,\n                startmX = 0,\n                startmY = 0;\n            let isDragging = false;\n\n            // Agregar eventos al card\n            card.addEventListener("mousedown", startDrag);\n            card.addEventListener("touchstart", startDrag);\n\n            function startDrag(e) {\n                e.preventDefault();\n\n                const isTouch = e.type === "touchstart";\n                const clientX = isTouch ? e.touches[0].clientX : e.clientX;\n                const clientY = isTouch ? e.touches[0].clientY : e.clientY;\n\n                startmX = clientX;\n                startmY = clientY;\n                isDragging = true;\n\n                // Eventos globales\n                if (isTouch) {\n                    document.addEventListener("touchmove", dragMove);\n                    document.addEventListener("touchend", endDrag);\n                } else {\n                    document.addEventListener("mousemove", dragMove);\n                    document.addEventListener("mouseup", endDrag);\n                }\n\n                card.style.cursor = "grabbing";\n            }\n\n            function dragMove(e) {\n                if (!isDragging) return;\n\n                const isTouch = e.type === "touchmove";\n                const clientX = isTouch ? e.touches[0].clientX : e.clientX;\n                const clientY = isTouch ? e.touches[0].clientY : e.clientY;\n\n                // Calcular nuevas coordenadas\n                newmX = clientX - startmX;\n                newmY = clientY - startmY;\n\n                startmX = clientX;\n                startmY = clientY;\n\n                let top = card.offsetTop + newmY;\n                let left = card.offsetLeft + newmX;\n\n                card.style.top = \\`\\${top}px\\`;\n                card.style.left = \\`\\${left}px\\`;\n            }\n\n            function endDrag() {\n                isDragging = false;\n\n                card.style.cursor = "grab";\n\n                document.removeEventListener("mousemove", dragMove);\n                document.removeEventListener("mouseup", endDrag);\n                document.removeEventListener("touchmove", dragMove);\n                document.removeEventListener("touchend", endDrag);\n            }\n        });\n    });\n<\/script> <!--Img Loading --> <script>\n    const imgContainerArr1 = document.querySelectorAll(\n        ".section__article__part__img-container"\n    );\n\n    imgContainerArr1.forEach((container) =>{\n        let loader = container.children[0];\n        let img = container.children[1];\n\n        if (img.complete){\n            loader.style.display = "none";\n        } else {\n            img.addEventListener("load", () => {\n                loader.style.display = "none";\n            })\n        }\n    })\n\n    const imgContainerArr2 = document.querySelectorAll(\n        ".container__img-container__part__img-container"\n    );\n\n    imgContainerArr2.forEach((container) =>{\n        let loader = container.children[0];\n        let img = container.children[1];\n\n        if (img.complete){\n            loader.style.display = "none";\n        } else {\n            img.addEventListener("load", () => {\n                loader.style.display = "none";\n            })\n        }\n    })\n\n    const mapContainerArr = document.querySelectorAll(\n        ".container__map-container--mobile"\n    );\n\n    console.log(mapContainerArr)\n\n    mapContainerArr.forEach((container) =>{\n        let loader = container.children[0];\n        let map = container.children[1];\n\n\n        if (map.complete){\n            loader.style.display = "none";\n        } else {\n            map.addEventListener("load", () => {\n                loader.style.display = "none";\n            })\n        }\n    })\n<\/script>'])), maybeRenderHead(), renderComponent($$result, "Section1", $$Section1, { "data-astro-cid-n53ieyuh": true }), renderComponent($$result, "Mid", $$Mid, { "data-astro-cid-n53ieyuh": true }), renderComponent($$result, "Restaurant", $$Restaurant, { "title": "THE CUBE ", "title2": "DAY", "src1": r1Img1, "src2": r1Img2, "src3": r1Img3, "src4": r1Img4, "w1": "345", "h1": "382", "w2": "345", "h2": "477", "background": "#FF9500", "titleColor": "#fff", "title2Color": "#592D00", "borderColor": "#603B2A", "borderRadius": "26px", "mapLink": "https://maps.google.com/maps?width=600&height=400&hl=en&q=The Cube Day&t=&z=14&ie=UTF8&iwloc=B&output=embed", "btnBG": "#815943", "btnBC": "#603B2A", "btnC": "#fff", "sticker": Sticker1.src, "link": "/thecubeday", "bR": "26", "tags": [
    ["wifi", "WI-FI", "#fff", "#000", "#000"],
    ["utensils", "RESERVAS ONLINE", "#fff", "#000", "#000"],
    ["umbrella", "Terraza", "#fff", "#000", "#000"],
    ["leaf", "Vegetariano", "#fff", "#000", "#000"],
    ["wheat-awn", "SIN GLUTEN", "#fff", "#000", "#000"],
    ["mars-double", "LGTBIQ+", "#fff", "#000", "#000"],
    ["bag-shopping", "Para Llevar", "#fff", "#000", "#000"],
    ["truck", "Pedidos", "#fff", "#000", "#000"]
  ], "data-astro-cid-n53ieyuh": true }), renderComponent($$result, "Restaurant", $$Restaurant, { "title": "THE CUBE ", "title2": "FUSION", "src1": r2Img1, "src2": r2Img2, "src3": r2Img3, "src4": r2Img4, "w1": "345", "h1": "382", "w2": "345", "h2": "477", "background": "#F8DEC8", "titleColor": "#000000", "title2Color": "#AF0000", "borderColor": "#AF0000", "borderRadius": "0px", "mapLink": "https://maps.google.com/maps?width=600&height=400&hl=en&q=TheCubeFusion&t=&z=14&ie=UTF8&iwloc=B&output=embed", "btnBG": "#AF0000", "btnBC": "#000", "btnC": "#fff", "bR": "0", "sticker": Sticker2.src, "link": "thecubefusion", "tags": [
    ["clock", "Happy Hour", "#E21B1B", "#fff", "#fff"],
    ["wifi", "WI-FI", "#E21B1B", "#fff", "#fff"],
    ["utensils", "RESERVAS ONLINE", "#E21B1B", "#fff", "#fff"],
    ["umbrella", "Terraza", "#E21B1B", "#fff", "#fff"],
    ["leaf", "Vegetariano", "#E21B1B", "#fff", "#fff"],
    ["wheat-awn", "SIN GLUTEN", "#E21B1B", "#fff", "#fff"],
    ["mars-double", "LGTBIQ+", "#E21B1B", "#fff", "#fff"],
    ["bag-shopping", "Para Llevar", "#E21B1B", "#fff", "#fff"],
    ["truck", "Pedidos", "#E21B1B", "#fff", "#fff"]
  ], "data-astro-cid-n53ieyuh": true }), renderComponent($$result, "Restaurant", $$Restaurant, { "title": "THE CUBE ", "title2": "DE LA FONT", "src1": r3Img1, "src2": r3Img2, "src3": r3Img3, "src4": r3Img4, "w1": "345", "h1": "382", "w2": "345", "h2": "477", "background": "#191A1C", "titleColor": "#fff", "title2Color": "#FF9500", "borderColor": "#603B2A", "borderRadius": "26px", "mapLink": "https://maps.google.com/maps?width=600&height=400&hl=en&q=TheCubedelafont&t=&z=14&ie=UTF8&iwloc=B&output=embed", "btnBG": "#FF9500", "btnBC": "#603B2A", "btnC": "#191a1c", "sticker": Sticker3.src, "link": "thecubedelafont", "bR": "26", "tags": [
    ["wifi", "WI-FI", "#FFA600", "#000", "#000"],
    ["utensils", "RESERVAS ONLINE", "#FFA600", "#000", "#000"],
    ["umbrella", "Terraza", "#FFA600", "#000", "#000"],
    ["leaf", "Vegetariano", "#FFA600", "#000", "#000"],
    ["wheat-awn", "SIN GLUTEN", "#FFA600", "#000", "#000"],
    ["mars-double", "LGTBIQ+", "#FFA600", "#000", "#000"],
    ["bag-shopping", "Para Llevar", "#FFA600", "#000", "#000"],
    ["truck", "Pedidos", "#FFA600", "#000", "#000"]
  ], "data-astro-cid-n53ieyuh": true }), renderComponent($$result, "Aside", $$Aside, { "data-astro-cid-n53ieyuh": true }));
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Mobile/Main/Main.astro", undefined);

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Index = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate(_a || (_a = __template(["", '  <!--PreLoader --> <script>\n		const preloader = document.querySelector(".preloader");\n	const body = document.querySelector(".b");\n\n	window.addEventListener("load", () => {\n		preloader.style.display = "none";\n		body.style.display = "flex";\n	});\n<\/script>'])), renderComponent($$result, "Layout", $$Layout, { "title": "TheCubeWorld", "data-astro-cid-j7pv25f6": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="preloader" data-astro-cid-j7pv25f6> ${renderComponent($$result2, "PreLoader", $$PreLoader, { "data-astro-cid-j7pv25f6": true })} </div> <div class="b" data-astro-cid-j7pv25f6> <div class="desktop" data-astro-cid-j7pv25f6> ${renderComponent($$result2, "Header", $$Header$1, { "data-astro-cid-j7pv25f6": true })} ${renderComponent($$result2, "Main", $$Main$1, { "data-astro-cid-j7pv25f6": true })} ${renderComponent($$result2, "Mid", $$Mid$1, { "data-astro-cid-j7pv25f6": true })} ${renderComponent($$result2, "Restaurants", $$Restaurants, { "data-astro-cid-j7pv25f6": true })} ${renderComponent($$result2, "Aside", $$Aside$2, { "data-astro-cid-j7pv25f6": true })} </div> <div class="pop-up" data-astro-cid-j7pv25f6> <div class="pop-up__content" data-astro-cid-j7pv25f6> <h1 class="pop-up__content__title" data-astro-cid-j7pv25f6>¡Oops! 🙃</h1> <p class="pop-up__content__txt" data-astro-cid-j7pv25f6>Esta web está diseñada para ser disfrutada en orientación vertical. Gira tu dispositivo para continuar navegando. 😊</p> </div> </div> ${renderComponent($$result2, "ResponsiveNav", $$ResponsiveNav, { "data-astro-cid-j7pv25f6": true })} <div class="mobile" data-astro-cid-j7pv25f6> ${renderComponent($$result2, "MNav", $$Nav, { "data-astro-cid-j7pv25f6": true })} ${renderComponent($$result2, "MHeader", $$Header, { "data-astro-cid-j7pv25f6": true })} ${renderComponent($$result2, "MMain", $$Main, { "data-astro-cid-j7pv25f6": true })} </div> </div> ` }));
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/pages/index.astro", undefined);

const $$file = "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$Index,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };

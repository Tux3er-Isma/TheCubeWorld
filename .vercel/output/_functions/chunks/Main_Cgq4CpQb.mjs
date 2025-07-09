import { c as createComponent, a as createAstro, r as renderTemplate, b as addAttribute, m as maybeRenderHead, e as renderComponent } from './astro/server_EpEa6Xce.mjs';
import 'kleur/colors';
import 'clsx';
/* empty css                               */
import { L as Leaf1 } from './leafs-1_B6adNMK_.mjs';

var __freeze$4 = Object.freeze;
var __defProp$4 = Object.defineProperty;
var __template$4 = (cooked, raw) => __freeze$4(__defProp$4(cooked, "raw", { value: __freeze$4(cooked.slice()) }));
var _a$4;
const $$Astro$9 = createAstro();
const $$SearchBar = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$9, $$props, $$slots);
  Astro2.self = $$SearchBar;
  const { txt } = Astro2.props;
  return renderTemplate(_a$4 || (_a$4 = __template$4(["", '<div class="search-bar" data-astro-cid-tjt2lhy4> <i class="fa-solid fa-magnifying-glass search-bar__icon" data-astro-cid-tjt2lhy4></i> <input type="text"', ' class="search-bar__inpt" data-astro-cid-tjt2lhy4> </div>  <script>\ndocument.addEventListener("DOMContentLoaded", () => {\n    const searchBarInpt = document.querySelector(".search-bar__inpt");\n    const sections = document.querySelectorAll(".section");\n    \n    searchBarInpt.addEventListener("keyup", (evt) => {\n        const searchText = evt.target.value.toLowerCase().trim();\n        \n        // Handle empty search - show everything\n        if (searchText === "") {\n            sections.forEach(section => {\n                section.style.display = "block";\n                section.querySelectorAll(".section__main__aside").forEach(aside => {\n                    aside.style.display = "block";\n                });\n                section.querySelectorAll(".section__main__aside__card-container").forEach(container => {\n                    container.style.display = "block";\n                });\n                section.querySelectorAll(".dish-card").forEach(card => {\n                    card.style.display = "flex";\n                });\n            });\n            return;\n        }\n        \n        // Process search\n        sections.forEach((section) => {\n            let sectionHasVisibleAsides = false;\n            const asides = section.querySelectorAll(".section__main__aside");\n            \n            asides.forEach((aside) => {\n                const categoryTitle = aside.querySelector(".section__main__aside__title").textContent.toLowerCase();\n                const cardContainer = aside.querySelector(".section__main__aside__card-container");\n                const cards = cardContainer.querySelectorAll(".dish-card");\n                \n                // Verificar si el t\xEDtulo de la categor\xEDa coincide\n                const categoryTitleMatches = categoryTitle.includes(searchText);\n                \n                // Verificar si alguna tarjeta coincide\n                let hasVisibleCards = false;\n                cards.forEach((card) => {\n                    const cardTitle = card.querySelector(".dish-card__title").textContent.toLowerCase();\n                    const cardText = card.querySelector(".dish-card__txt").textContent.toLowerCase();\n                    \n                    const cardMatches = cardTitle.includes(searchText) || cardText.includes(searchText);\n                    \n                    // Si el t\xEDtulo de categor\xEDa coincide, mostrar todas las tarjetas\n                    // Si no, mostrar solo las tarjetas que coincidan\n                    card.style.display = (categoryTitleMatches || cardMatches) ? "flex" : "none";\n                    \n                    if (cardMatches) {\n                        hasVisibleCards = true;\n                    }\n                });\n                \n                // Mostrar la categor\xEDa si el t\xEDtulo coincide o si hay tarjetas visibles\n                const asideIsVisible = categoryTitleMatches || hasVisibleCards;\n                aside.style.display = asideIsVisible ? "block" : "none";\n                \n                if (asideIsVisible) {\n                    sectionHasVisibleAsides = true;\n                }\n            });\n            \n            // Mostrar la secci\xF3n solo si tiene categor\xEDas visibles\n            section.style.display = sectionHasVisibleAsides ? "block" : "none";\n        });\n    });\n});\n<\/script>'])), maybeRenderHead(), addAttribute(txt, "placeholder"));
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Carta/Header/SearchBar.astro", undefined);

const PlateIcon = new Proxy({"src":"/_astro/Plate.BibVGtY8.png","width":121,"height":121,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Carta/Plate.png";
							}
							
							return target[name];
						}
					});

const $$Astro$8 = createAstro();
const $$Item = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$8, $$props, $$slots);
  Astro2.self = $$Item;
  const { name, link } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<a class="item"${addAttribute(`#${link}`, "href")} data-astro-cid-d6xmvrom> <h1 class="item__title" data-astro-cid-d6xmvrom>${name}</h1> </a> `;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Carta/Header/Item.astro", undefined);

var __freeze$3 = Object.freeze;
var __defProp$3 = Object.defineProperty;
var __template$3 = (cooked, raw) => __freeze$3(__defProp$3(cooked, "raw", { value: __freeze$3(raw || cooked.slice()) }));
var _a$3;
const $$Astro$7 = createAstro();
const $$Menu = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$7, $$props, $$slots);
  Astro2.self = $$Menu;
  const { itemsArr } = Astro2.props;
  return renderTemplate(_a$3 || (_a$3 = __template$3(["", '<menu class="container" data-astro-cid-pncbouho> ', ` <div class="container__bar" data-astro-cid-pncbouho> <div class="container__bar__mini-bar" data-astro-cid-pncbouho></div> </div> </menu>  <script>
    const items = document.querySelectorAll(".item");
    const miniBar = document.querySelector(".container__bar__mini-bar");
    const container = document.querySelector(".container");
    let activeItem = null;

    function updateMiniBarPosition(animate = true) {
        if (!activeItem) return;

        const rect = activeItem.getBoundingClientRect();
        const offsetLeft = rect.left + window.scrollX;

        if (!animate) {
            miniBar.style.transition = "none"; // Sin animaci\xF3n al hacer scroll
        } else {
            miniBar.style.transition = "left 0.5s ease"; // Animaci\xF3n al cambiar de item
        }

        miniBar.style.left = \`\${offsetLeft}px\`;
    }

    items.forEach((item) => {
        item.addEventListener("click", () => {
            activeItem = item;
            updateMiniBarPosition(true); // Con animaci\xF3n al cambiar de item
        });
    });

    container.addEventListener("scroll", () => {
        updateMiniBarPosition(false); // Sin animaci\xF3n al hacer scroll
    });

    window.addEventListener('scroll', (evt) => {
    const sections = document.querySelectorAll('.section');
    sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        // Comprobar si la secci\xF3n est\xE1 visible
        if (rect.top >= 0 && rect.bottom <= window.innerHeight) {
            console.log('Secci\xF3n visible:', section.id);
        }
    });
});
<\/script>`], ["", '<menu class="container" data-astro-cid-pncbouho> ', ` <div class="container__bar" data-astro-cid-pncbouho> <div class="container__bar__mini-bar" data-astro-cid-pncbouho></div> </div> </menu>  <script>
    const items = document.querySelectorAll(".item");
    const miniBar = document.querySelector(".container__bar__mini-bar");
    const container = document.querySelector(".container");
    let activeItem = null;

    function updateMiniBarPosition(animate = true) {
        if (!activeItem) return;

        const rect = activeItem.getBoundingClientRect();
        const offsetLeft = rect.left + window.scrollX;

        if (!animate) {
            miniBar.style.transition = "none"; // Sin animaci\xF3n al hacer scroll
        } else {
            miniBar.style.transition = "left 0.5s ease"; // Animaci\xF3n al cambiar de item
        }

        miniBar.style.left = \\\`\\\${offsetLeft}px\\\`;
    }

    items.forEach((item) => {
        item.addEventListener("click", () => {
            activeItem = item;
            updateMiniBarPosition(true); // Con animaci\xF3n al cambiar de item
        });
    });

    container.addEventListener("scroll", () => {
        updateMiniBarPosition(false); // Sin animaci\xF3n al hacer scroll
    });

    window.addEventListener('scroll', (evt) => {
    const sections = document.querySelectorAll('.section');
    sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        // Comprobar si la secci\xF3n est\xE1 visible
        if (rect.top >= 0 && rect.bottom <= window.innerHeight) {
            console.log('Secci\xF3n visible:', section.id);
        }
    });
});
<\/script>`])), maybeRenderHead(), itemsArr.map((item) => {
    const [name, link] = item;
    return renderTemplate`${renderComponent($$result, "Item", $$Item, { "name": name, "link": link, "data-astro-cid-pncbouho": true })}`;
  }));
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Carta/Header/Menu.astro", undefined);

var __freeze$2 = Object.freeze;
var __defProp$2 = Object.defineProperty;
var __template$2 = (cooked, raw) => __freeze$2(__defProp$2(cooked, "raw", { value: __freeze$2(raw || cooked.slice()) }));
var _a$2;
const $$Astro$6 = createAstro();
const $$Plate = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$6, $$props, $$slots);
  Astro2.self = $$Plate;
  const { title } = Astro2.props;
  return renderTemplate(_a$2 || (_a$2 = __template$2(["", '<div class="plate-container" data-astro-cid-zxdkfpzv> <i class="fa-solid fa-x plate-container__close-icon" data-astro-cid-zxdkfpzv></i> <h1 class="plate-container__title" data-astro-cid-zxdkfpzv>', `</h1> <div class="plate-container__card-container" data-astro-cid-zxdkfpzv></div> <div class="plate-container__total-container" data-astro-cid-zxdkfpzv> <h2 class="plate-container__total-container__title" data-astro-cid-zxdkfpzv>TOTAL:</h2> <div class="plate-container__total-container__price-container" data-astro-cid-zxdkfpzv> <span class="plate-container__total-container__price" data-astro-cid-zxdkfpzv></span> <span class="plate-container__total-container__price--icon" data-astro-cid-zxdkfpzv>\u20AC</span> </div> </div> </div>  <script>
    let plateData = JSON.parse(localStorage.getItem("dishes"));
    const plateMenuContainer = document.querySelector(".plate-container");
    const cardContainer = document.querySelector(
        ".plate-container__card-container",
    );
    const totalPrice = document.querySelector(
        ".plate-container__total-container__price",
    );

    let priceStorageData = JSON.parse(localStorage.getItem("dishes"));
    let priceArr = [];
    priceStorageData.forEach((data) => {
        let priceStr = data[2];
        let price = priceStr.replace("\u20AC", "");
        priceArr.push(parseFloat(price));
    });

    // Usar un acumulador para la suma
    let total = 0;
    for (let i = 0; i < priceArr.length; i++) {
        total += priceArr[i];
    }

    // Actualizar el total en el HTML
    totalPrice.innerHTML = total.toFixed(2); // .toFixed(2) para mostrar dos decimales
    const createCard = (
                name,
                description,
                priceContent,
                imgSource,
                dataCardId,
            ) => {
                console.log(imgSource);
                //Creando Elementos
                const card = document.createElement("DIV");
                const part1 = document.createElement("DIV");
                const img = document.createElement("IMG");
                const part2 = document.createElement("DIV");
                const infoContainer = document.createElement("DIV");
                const title = document.createElement("H2");
                const txt = document.createElement("P");
                const interactiveContainer = document.createElement("DIV");
                const priceCard = document.createElement("DIV");
                const btn = document.createElement("BUTTON");

                //Clases
                card.classList.add("card");
                part1.classList.add("card__part", "card__part--1");
                img.classList.add("card__part__img");
                part2.classList.add("card__part", "card__part--2");
                infoContainer.classList.add("card__part__info-container");
                txt.classList.add("card__part__info-container__txt");
                if (description == "") {
                    interactiveContainer.classList.add(
                        "card__part__interactive-container",
                        "card__part__interactive-container--row",
                    );
                    title.classList.add("card__part__info-container__title");
                } else {
                    interactiveContainer.classList.add(
                        "card__part__interactive-container",
                    );
                    title.classList.add(
                        "card__part__info-container__title",
                        "card__part__info-container__title--bold",
                    );
                }
                priceCard.classList.add(
                    "card__part__interactive-container__price",
                );
                btn.classList.add(
                    "card__part__interactive-container__btn--remove",
                );

                //Content
                card.setAttribute("data-card", dataCardId);
                title.innerHTML = name;
                txt.innerHTML = description;
                priceCard.innerHTML = priceContent;
                if (imgSource != "") {
                    img.setAttribute("src", imgSource);
                } else {
                    part1.style.display = "none";
                }
                btn.innerHTML = "-";

                infoContainer.appendChild(title);
                infoContainer.appendChild(txt);
                interactiveContainer.appendChild(priceCard);
                interactiveContainer.appendChild(btn);
                part1.appendChild(img);
                part2.appendChild(infoContainer);
                part2.appendChild(interactiveContainer);
                card.appendChild(part1);
                card.appendChild(part2);
                cardContainer.appendChild(card);

                //Estilos
                const styles = document.createElement("STYLE");
                styles.innerHTML = \`
        .card {
    display: flex;
    padding: 10px;
    align-items: center;
    background-color: #fff4eb;
    gap: 15px;
}

.card__part--1 {
    width: 100px;
    height: 100px;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 10px;
    overflow: hidden;
}

.card__part--1__no-image {
    display: none;
}

.card__part--2 {
    display: flex;
    flex: 1;
    justify-content: space-between;
    align-items: center;
}

.card__part__img {
    width: 100px;
    height: 100px;
    object-fit: cover;
}

.card__part__info-container {
    flex: 1;
}

.card__part__info-container__full-width {
    flex: 1;
}

.card__part__info-container__title {
    font-size: 18px;
    font-weight: 500;
}

.card__part__info-container__title--bold {
    font-weight: bold;
}

.card__part__info-container__txt {
    font-size: 14px;
    color: #0000009b;
}

.card__part__interactive-container {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 25px;
}

.card__part__interactive-container--row {
    flex-direction: row;
}

.card__part__interactive-container__price {
    font-size: 16px;
    font-weight: bold;
    border-radius: 7.18px;
    padding: 5px;
}

.card__part__interactive-container__btn--remove {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    font-size: 20px;
    background-color: #fff;
    color: #C70E0E;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    border: 1px solid #C70E0E;
}
.card[data-card="0"] .card__part__info-container__title {
    color: #255917;
}

.card[data-card="0"] .card__part__interactive-container__price {
    color: #fff;
    background-color: #0B863A;
}

.card[data-card="1"] .card__part__info-container__title {
    color: #1F703E;
}

.card[data-card="1"] .card__part__interactive-container__price {
    color: #fff;
    background-color: #309758;
}

.card[data-card="2"] .card__part__interactive-container__price {
    color: #fff;
    background-color: #ffa500;
}


.card[data-card="3"] .card__part__info-container__title {
    color: #674028;
}

.card[data-card="3"] .card__part__interactive-container__price {
    color: #fff;
    background-color: #BE7344;
}


.card[data-card="4"] .card__part__info-container__title {
    color: #823752;
}

.card[data-card="4"] .card__part__interactive-container__price {
    color: #fff;
    background-color: #bd5f82;
}


.card[data-card="5"] .card__part__info-container__title {
    color: #325767;
}

.card[data-card="5"] .card__part__interactive-container__price {
    color: #fff;
    background-color: #5fb7dd;
}



        \`;
                document.body.appendChild(styles);

                //Funcionalidad botones eliminar
                function updateTotalPrice() {
                    let priceStorageData = JSON.parse(
                        localStorage.getItem("dishes"),
                    );
                    let priceArr = [];
                    priceStorageData.forEach((data) => {
                        let priceStr = data[2];
                        let price = priceStr.replace("\u20AC", "");
                        priceArr.push(parseFloat(price));
                    });

                    // Usar un acumulador para la suma
                    let total = priceArr.reduce((acc, price) => acc + price, 0);

                    // Actualizar el total en el HTML
                    totalPrice.innerHTML = total.toFixed(2); // .toFixed(2) para mostrar dos decimales
                }

                // Funcionalidad para el bot\xF3n de eliminar
                // Funcionalidad para el bot\xF3n de eliminar
                btn.addEventListener("click", () => {
                    let finalDishesArr = JSON.parse(
                        localStorage.getItem("dishes"),
                    );
                    let dishArr = [
                        name,
                        description,
                        priceContent,
                        imgSource,
                        dataCardId, // Este ID es importante para identificar el plato
                    ];

                    // Buscar el \xEDndice del primer plato que coincida con el nombre y el ID
                    const dishIndex = finalDishesArr.findIndex(
                        (dish) =>
                            dish[0] === dishArr[0] && dish[4] === dishArr[4],
                    );

                    if (dishIndex !== -1) {
                        // Eliminar el plato encontrado
                        finalDishesArr.splice(dishIndex, 1);

                        // Guardar el array actualizado de platos en localStorage
                        localStorage.setItem(
                            "dishes",
                            JSON.stringify(finalDishesArr),
                        );

                        // Eliminar la tarjeta del DOM
                        card.style.display = "none";

                        // Actualizar la cantidad de platos en el men\xFA
                        let plateAmount = document.querySelector(
                            ".nav__part__plate-container__amount",
                        );
                        plateAmount.innerHTML = finalDishesArr.length;

                        // Actualizar el total despu\xE9s de la eliminaci\xF3n
                        updateTotalPrice();
                    }
                });
            };

    plateData.forEach((plate) => {
        createCard(plate[0], plate[1], plate[2], plate[3], plate[4]);
    });

    //     let startY = 0;

    // plateMenuContainer.addEventListener("touchstart", (e) => {
    //     startY = e.touches[0].clientY; // Guardar la posici\xF3n inicial del toque
    // }, { passive: true });

    // plateMenuContainer.addEventListener("touchmove", (e) => {
    //     let currentY = e.touches[0].clientY;
    //     let deltaY = startY - currentY; // Diferencia entre inicio y posici\xF3n actual

    //     if (deltaY < 10) { // Si el usuario desliza hacia arriba m\xE1s de 50px
    //         console.log("Swipe detectado");
    //         plateMenuContainer.style.animation = 'go-up .3s forwards ease-in-out';
    //         document.body.style.overflow = 'hidden'; // Agregar la animaci\xF3n
    //     }

    // });
<\/script>`], ["", '<div class="plate-container" data-astro-cid-zxdkfpzv> <i class="fa-solid fa-x plate-container__close-icon" data-astro-cid-zxdkfpzv></i> <h1 class="plate-container__title" data-astro-cid-zxdkfpzv>', `</h1> <div class="plate-container__card-container" data-astro-cid-zxdkfpzv></div> <div class="plate-container__total-container" data-astro-cid-zxdkfpzv> <h2 class="plate-container__total-container__title" data-astro-cid-zxdkfpzv>TOTAL:</h2> <div class="plate-container__total-container__price-container" data-astro-cid-zxdkfpzv> <span class="plate-container__total-container__price" data-astro-cid-zxdkfpzv></span> <span class="plate-container__total-container__price--icon" data-astro-cid-zxdkfpzv>\u20AC</span> </div> </div> </div>  <script>
    let plateData = JSON.parse(localStorage.getItem("dishes"));
    const plateMenuContainer = document.querySelector(".plate-container");
    const cardContainer = document.querySelector(
        ".plate-container__card-container",
    );
    const totalPrice = document.querySelector(
        ".plate-container__total-container__price",
    );

    let priceStorageData = JSON.parse(localStorage.getItem("dishes"));
    let priceArr = [];
    priceStorageData.forEach((data) => {
        let priceStr = data[2];
        let price = priceStr.replace("\u20AC", "");
        priceArr.push(parseFloat(price));
    });

    // Usar un acumulador para la suma
    let total = 0;
    for (let i = 0; i < priceArr.length; i++) {
        total += priceArr[i];
    }

    // Actualizar el total en el HTML
    totalPrice.innerHTML = total.toFixed(2); // .toFixed(2) para mostrar dos decimales
    const createCard = (
                name,
                description,
                priceContent,
                imgSource,
                dataCardId,
            ) => {
                console.log(imgSource);
                //Creando Elementos
                const card = document.createElement("DIV");
                const part1 = document.createElement("DIV");
                const img = document.createElement("IMG");
                const part2 = document.createElement("DIV");
                const infoContainer = document.createElement("DIV");
                const title = document.createElement("H2");
                const txt = document.createElement("P");
                const interactiveContainer = document.createElement("DIV");
                const priceCard = document.createElement("DIV");
                const btn = document.createElement("BUTTON");

                //Clases
                card.classList.add("card");
                part1.classList.add("card__part", "card__part--1");
                img.classList.add("card__part__img");
                part2.classList.add("card__part", "card__part--2");
                infoContainer.classList.add("card__part__info-container");
                txt.classList.add("card__part__info-container__txt");
                if (description == "") {
                    interactiveContainer.classList.add(
                        "card__part__interactive-container",
                        "card__part__interactive-container--row",
                    );
                    title.classList.add("card__part__info-container__title");
                } else {
                    interactiveContainer.classList.add(
                        "card__part__interactive-container",
                    );
                    title.classList.add(
                        "card__part__info-container__title",
                        "card__part__info-container__title--bold",
                    );
                }
                priceCard.classList.add(
                    "card__part__interactive-container__price",
                );
                btn.classList.add(
                    "card__part__interactive-container__btn--remove",
                );

                //Content
                card.setAttribute("data-card", dataCardId);
                title.innerHTML = name;
                txt.innerHTML = description;
                priceCard.innerHTML = priceContent;
                if (imgSource != "") {
                    img.setAttribute("src", imgSource);
                } else {
                    part1.style.display = "none";
                }
                btn.innerHTML = "-";

                infoContainer.appendChild(title);
                infoContainer.appendChild(txt);
                interactiveContainer.appendChild(priceCard);
                interactiveContainer.appendChild(btn);
                part1.appendChild(img);
                part2.appendChild(infoContainer);
                part2.appendChild(interactiveContainer);
                card.appendChild(part1);
                card.appendChild(part2);
                cardContainer.appendChild(card);

                //Estilos
                const styles = document.createElement("STYLE");
                styles.innerHTML = \\\`
        .card {
    display: flex;
    padding: 10px;
    align-items: center;
    background-color: #fff4eb;
    gap: 15px;
}

.card__part--1 {
    width: 100px;
    height: 100px;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 10px;
    overflow: hidden;
}

.card__part--1__no-image {
    display: none;
}

.card__part--2 {
    display: flex;
    flex: 1;
    justify-content: space-between;
    align-items: center;
}

.card__part__img {
    width: 100px;
    height: 100px;
    object-fit: cover;
}

.card__part__info-container {
    flex: 1;
}

.card__part__info-container__full-width {
    flex: 1;
}

.card__part__info-container__title {
    font-size: 18px;
    font-weight: 500;
}

.card__part__info-container__title--bold {
    font-weight: bold;
}

.card__part__info-container__txt {
    font-size: 14px;
    color: #0000009b;
}

.card__part__interactive-container {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 25px;
}

.card__part__interactive-container--row {
    flex-direction: row;
}

.card__part__interactive-container__price {
    font-size: 16px;
    font-weight: bold;
    border-radius: 7.18px;
    padding: 5px;
}

.card__part__interactive-container__btn--remove {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    font-size: 20px;
    background-color: #fff;
    color: #C70E0E;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    border: 1px solid #C70E0E;
}
.card[data-card="0"] .card__part__info-container__title {
    color: #255917;
}

.card[data-card="0"] .card__part__interactive-container__price {
    color: #fff;
    background-color: #0B863A;
}

.card[data-card="1"] .card__part__info-container__title {
    color: #1F703E;
}

.card[data-card="1"] .card__part__interactive-container__price {
    color: #fff;
    background-color: #309758;
}

.card[data-card="2"] .card__part__interactive-container__price {
    color: #fff;
    background-color: #ffa500;
}


.card[data-card="3"] .card__part__info-container__title {
    color: #674028;
}

.card[data-card="3"] .card__part__interactive-container__price {
    color: #fff;
    background-color: #BE7344;
}


.card[data-card="4"] .card__part__info-container__title {
    color: #823752;
}

.card[data-card="4"] .card__part__interactive-container__price {
    color: #fff;
    background-color: #bd5f82;
}


.card[data-card="5"] .card__part__info-container__title {
    color: #325767;
}

.card[data-card="5"] .card__part__interactive-container__price {
    color: #fff;
    background-color: #5fb7dd;
}



        \\\`;
                document.body.appendChild(styles);

                //Funcionalidad botones eliminar
                function updateTotalPrice() {
                    let priceStorageData = JSON.parse(
                        localStorage.getItem("dishes"),
                    );
                    let priceArr = [];
                    priceStorageData.forEach((data) => {
                        let priceStr = data[2];
                        let price = priceStr.replace("\u20AC", "");
                        priceArr.push(parseFloat(price));
                    });

                    // Usar un acumulador para la suma
                    let total = priceArr.reduce((acc, price) => acc + price, 0);

                    // Actualizar el total en el HTML
                    totalPrice.innerHTML = total.toFixed(2); // .toFixed(2) para mostrar dos decimales
                }

                // Funcionalidad para el bot\xF3n de eliminar
                // Funcionalidad para el bot\xF3n de eliminar
                btn.addEventListener("click", () => {
                    let finalDishesArr = JSON.parse(
                        localStorage.getItem("dishes"),
                    );
                    let dishArr = [
                        name,
                        description,
                        priceContent,
                        imgSource,
                        dataCardId, // Este ID es importante para identificar el plato
                    ];

                    // Buscar el \xEDndice del primer plato que coincida con el nombre y el ID
                    const dishIndex = finalDishesArr.findIndex(
                        (dish) =>
                            dish[0] === dishArr[0] && dish[4] === dishArr[4],
                    );

                    if (dishIndex !== -1) {
                        // Eliminar el plato encontrado
                        finalDishesArr.splice(dishIndex, 1);

                        // Guardar el array actualizado de platos en localStorage
                        localStorage.setItem(
                            "dishes",
                            JSON.stringify(finalDishesArr),
                        );

                        // Eliminar la tarjeta del DOM
                        card.style.display = "none";

                        // Actualizar la cantidad de platos en el men\xFA
                        let plateAmount = document.querySelector(
                            ".nav__part__plate-container__amount",
                        );
                        plateAmount.innerHTML = finalDishesArr.length;

                        // Actualizar el total despu\xE9s de la eliminaci\xF3n
                        updateTotalPrice();
                    }
                });
            };

    plateData.forEach((plate) => {
        createCard(plate[0], plate[1], plate[2], plate[3], plate[4]);
    });

    //     let startY = 0;

    // plateMenuContainer.addEventListener("touchstart", (e) => {
    //     startY = e.touches[0].clientY; // Guardar la posici\xF3n inicial del toque
    // }, { passive: true });

    // plateMenuContainer.addEventListener("touchmove", (e) => {
    //     let currentY = e.touches[0].clientY;
    //     let deltaY = startY - currentY; // Diferencia entre inicio y posici\xF3n actual

    //     if (deltaY < 10) { // Si el usuario desliza hacia arriba m\xE1s de 50px
    //         console.log("Swipe detectado");
    //         plateMenuContainer.style.animation = 'go-up .3s forwards ease-in-out';
    //         document.body.style.overflow = 'hidden'; // Agregar la animaci\xF3n
    //     }

    // });
<\/script>`])), maybeRenderHead(), title);
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Carta/Plate/Plate.astro", undefined);

var __freeze$1 = Object.freeze;
var __defProp$1 = Object.defineProperty;
var __template$1 = (cooked, raw) => __freeze$1(__defProp$1(cooked, "raw", { value: __freeze$1(cooked.slice()) }));
var _a$1;
const $$Astro$5 = createAstro();
const $$Nav = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$5, $$props, $$slots);
  Astro2.self = $$Nav;
  const { txt, itemsArr, titlePlate } = Astro2.props;
  return renderTemplate(_a$1 || (_a$1 = __template$1(["", '<nav class="nav" data-astro-cid-3navt5o4> <div class="nav__part" data-astro-cid-3navt5o4> ', ' <a href="/frontPage" data-astro-cid-3navt5o4><i class="fa-solid fa-chevron-left nav__part__return" data-astro-cid-3navt5o4></i></a> ', ' <div class="nav__part__plate-container" data-astro-cid-3navt5o4> <img', ' alt="TheCubeWorld" class="nav__part__plate-container__plate" data-astro-cid-3navt5o4> <div class="nav__part__plate-container__amount" data-astro-cid-3navt5o4>0</div> </div> </div> <div class="nav__part" data-astro-cid-3navt5o4> ', ` </div> </nav>  <script>
    const iconPlateContainer = document.querySelector('.nav__part__plate-container');
    const plateContainer = document.querySelector('.plate-container');
    const plateCloseIcon = document.querySelector('.plate-container__close-icon');
    iconPlateContainer.addEventListener('click', () =>{
        plateContainer.style.animation = 'go-down .3s forwards ease-in-out';
    })

    plateCloseIcon.addEventListener('click', () =>{
        plateContainer.style.animation = 'go-up .3s forwards ease-in-out';
    })
    let plateAmount = document.querySelector(
        ".nav__part__plate-container__amount",
    );
    plateAmount.innerHTML = JSON.parse(localStorage.getItem("dishes")).length;
<\/script>`])), maybeRenderHead(), renderComponent($$result, "Plate", $$Plate, { "title": titlePlate, "data-astro-cid-3navt5o4": true }), renderComponent($$result, "SearchBar", $$SearchBar, { "txt": txt, "data-astro-cid-3navt5o4": true }), addAttribute(PlateIcon.src, "src"), renderComponent($$result, "Menu", $$Menu, { "itemsArr": itemsArr, "data-astro-cid-3navt5o4": true }));
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Carta/Header/Nav.astro", undefined);

const $$Astro$4 = createAstro();
const $$Header = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$4, $$props, $$slots);
  Astro2.self = $$Header;
  const { title, txt, asideTitle, asideTxt, itemsArr, titlePlate } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<header class="header" data-astro-cid-7rlsleqe> ${renderComponent($$result, "Nav", $$Nav, { "txt": txt, "itemsArr": itemsArr, "titlePlate": titlePlate, "data-astro-cid-7rlsleqe": true })} <h1 class="header__title" data-astro-cid-7rlsleqe>${title}</h1> <div class="header__video-container" data-astro-cid-7rlsleqe> <img${addAttribute(Leaf1.src, "src")} alt="TheCubeWorld" class="header__video-container__leafs" data-astro-cid-7rlsleqe> <video class="header__video-container__video" autoplay muted loop playsinline data-astro-cid-7rlsleqe> <source src="/thecubeday.mp4" type="video/mp4" data-astro-cid-7rlsleqe> </video> </div> <!-- <img src={bg.src} alt="TheCubeWorld" class="aside__bg" /> --> <!-- <Aside title={asideTitle} txt={asideTxt} titlePlate={titlePlate} /> --> </header> `;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Carta/Header/Header.astro", undefined);

const $$Astro$3 = createAstro();
const $$Card = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$3, $$props, $$slots);
  Astro2.self = $$Card;
  const { id, img, name, description, price } = Astro2.props;
  let part1Classes;
  let part2Classes;
  let infoContainerClasses;
  let titleClasses;
  let interactiveContainerClasses;
  if (!img) {
    part1Classes = "card__part card__part--1 card__part--1__no-image";
    part2Classes = "card__part card__part--2 card__part--2__no-image";
    infoContainerClasses = "card__part__info-container card__part__info-container__full-width";
  } else {
    part1Classes = "card__part card__part--1";
    part2Classes = "card__part card__part--2";
    infoContainerClasses = "card__part__info-container";
  }
  if (!description) {
    titleClasses = "dish-card__title card__part__info-container__title";
    interactiveContainerClasses = "card__part__interactive-container card__part__interactive-container--row";
  } else {
    titleClasses = "dish-card__title card__part__info-container__title card__part__info-container__title--bold";
    interactiveContainerClasses = "card__part__interactive-container";
  }
  return renderTemplate`${name && renderTemplate`${maybeRenderHead()}<div class="card dish-card"${addAttribute(id, "data-card")} data-astro-cid-j3jpfcfi><div${addAttribute(part1Classes, "class")} data-astro-cid-j3jpfcfi>${img && renderTemplate`<img${addAttribute(img, "src")} alt="Imagen del plato" class="card__part__img" data-astro-cid-j3jpfcfi>`}</div><div${addAttribute(part2Classes, "class")} data-astro-cid-j3jpfcfi><div${addAttribute(infoContainerClasses, "class")} data-astro-cid-j3jpfcfi><h2${addAttribute(titleClasses, "class")} data-astro-cid-j3jpfcfi>${name}</h2><p class="dish-card__txt card__part__info-container__txt" data-astro-cid-j3jpfcfi>${description}</p></div><div${addAttribute(interactiveContainerClasses, "class")} data-astro-cid-j3jpfcfi>${price && renderTemplate`<div class="card__part__interactive-container__price" data-astro-cid-j3jpfcfi>${price}</div>`}<button type="button" class="card__part__interactive-container__btn" data-astro-cid-j3jpfcfi>
+
</button></div></div></div>`}`;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Carta/Main/Card.astro", undefined);

const $$Astro$2 = createAstro();
const $$PataconCard = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$PataconCard;
  const { title, txt, img } = Astro2.props;
  return renderTemplate`${title && renderTemplate`${maybeRenderHead()}<header class="header" data-astro-cid-5jqobciz><h1 class="header__title" data-astro-cid-5jqobciz>${title}</h1></header>`}${title && renderTemplate`<main class="main" data-astro-cid-5jqobciz><p class="main__txt" data-astro-cid-5jqobciz>
Un <b data-astro-cid-5jqobciz>patacón</b> es una rodaja de plátano aplastada y frita
                hasta quedar crujiente.
<br data-astro-cid-5jqobciz>
los patacones pueden tener de sabor el topping que tu quieras.${" "}<b data-astro-cid-5jqobciz>
(el nombre de los toppings son el${" "}<a href="#3-1" class="main__txt__link" data-astro-cid-5jqobciz>${" "}
nombre de las arepas
</a>
)
</b></p>${img && renderTemplate`<img${addAttribute(img, "src")} alt="PymeWebTeam" class="main__img" data-astro-cid-5jqobciz>`}</main>`}`;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Carta/Main/PataconCard.astro", undefined);

const $$Astro$1 = createAstro();
const $$Section = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$Section;
  const { data, id, linkId } = Astro2.props;
  const dataArr = Object.values(data);
  const section = dataArr[id];
  const sectionArr = Object.values(section);
  return renderTemplate`${maybeRenderHead()}<section class="section"${addAttribute(id, "data-section")}${addAttribute(linkId, "id")} data-astro-cid-uvubkfcr> <header class="section__header" data-astro-cid-uvubkfcr> <img${addAttribute(section.icon, "src")} alt="TheCubeWorld" class="section__header__icon" data-astro-cid-uvubkfcr> <h1 class="section__header__title" data-astro-cid-uvubkfcr>${section.title} <span class="section__header__title__span" data-astro-cid-uvubkfcr>${section.title2}</span></h1> </header> <main class="section__main" data-astro-cid-uvubkfcr> ${sectionArr.slice(3).map((category, categoryIndex) => renderTemplate`<aside class="section__main__aside"${addAttribute(category[0].id, "id")} data-astro-cid-uvubkfcr> <h2 class="section__main__aside__title" data-astro-cid-uvubkfcr> ${category[0].title} </h2> <div class="section__main__aside__card-container" data-astro-cid-uvubkfcr> ${category.map((item) => renderTemplate`${renderComponent($$result, "Card", $$Card, { "id": id, "img": item.img, "name": item.name, "description": item.description, "price": item.price, "data-astro-cid-uvubkfcr": true })}
                            ${renderComponent($$result, "PataconCard", $$PataconCard, { "title": item.pataconTitle, "txt": item.pataconTxt, "img": item.pataconImg, "data-astro-cid-uvubkfcr": true })}`)} </div> </aside>`)} </main> </section> `;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Carta/Main/Section.astro", undefined);

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(raw || cooked.slice()) }));
var _a;
const $$Astro = createAstro();
const $$Main = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Main;
  const { data } = Astro2.props;
  return renderTemplate(_a || (_a = __template(["", '<main class="main" data-astro-cid-llqozmro> ', " ", " ", " ", " ", " ", ` </main>  <script>
    const addBtn = document.querySelectorAll(
        ".card__part__interactive-container__btn",
    );
    addBtn.forEach((btn) => {
        btn.addEventListener("click", (evt) => {
            //Animations
            evt.target.style.animation = 'grow 2s forwards';

            //Variables
            let name =
                evt.target.parentNode.parentNode.children[0].children[0]
                    .textContent;
            let description =
                evt.target.parentNode.parentNode.children[0].children[1]
                    .textContent;
            let imgLength =
                evt.target.parentNode.parentNode.parentNode.children[0].children
                    .length;
            let img;
            if (imgLength == 1) {
                img =
                    evt.target.parentNode.parentNode.parentNode.children[0]
                        .children[0].src;
            } else {
                img = "";
            }
            let dataId =
                evt.target.parentNode.parentNode.parentNode.getAttribute(
                    "data-card",
                );
            let price = evt.target.parentNode.children[0].textContent;

            const totalCardPrice = document.querySelector(
                ".plate-container__total-container__price",
            );
            const dishArr = [name, description, price, img, dataId];
            const totalDishArr = JSON.parse(localStorage.getItem("dishes"));
            totalDishArr.push(dishArr);
            localStorage.setItem("dishes", JSON.stringify(totalDishArr));
            let plateAmount = document.querySelector(
                ".nav__part__plate-container__amount",
            );
            plateAmount.innerHTML = JSON.parse(
                localStorage.getItem("dishes"),
            ).length;
            let plateData = JSON.parse(localStorage.getItem("dishes"));
            const cardContainer = document.querySelector(
                ".plate-container__card-container",
            );
            let priceStorageData = JSON.parse(localStorage.getItem("dishes"));
            let priceArr = [];
            priceStorageData.forEach((data) => {
                let priceStr = data[2];
                let price = priceStr.replace("\u20AC", "");
                priceArr.push(parseFloat(price));
            });

            // Usar un acumulador para la suma
            let total = 0;
            for (let i = 0; i < priceArr.length; i++) {
                total += priceArr[i];
            }

            // Actualizar el total en el HTML
            totalCardPrice.innerHTML = total.toFixed(2); // .toFixed(2) para mostrar dos decimales

            const createCard = (
                name,
                description,
                priceContent,
                imgSource,
                dataCardId,
            ) => {
                console.log(imgSource);
                //Creando Elementos
                const card = document.createElement("DIV");
                const part1 = document.createElement("DIV");
                const img = document.createElement("IMG");
                const part2 = document.createElement("DIV");
                const infoContainer = document.createElement("DIV");
                const title = document.createElement("H2");
                const txt = document.createElement("P");
                const interactiveContainer = document.createElement("DIV");
                const priceCard = document.createElement("DIV");
                const btn = document.createElement("BUTTON");

                //Clases
                card.classList.add("card");
                part1.classList.add("card__part", "card__part--1");
                img.classList.add("card__part__img");
                part2.classList.add("card__part", "card__part--2");
                infoContainer.classList.add("card__part__info-container");
                txt.classList.add("card__part__info-container__txt");
                if (description == "") {
                    interactiveContainer.classList.add(
                        "card__part__interactive-container",
                        "card__part__interactive-container--row",
                    );
                    title.classList.add("card__part__info-container__title");
                } else {
                    interactiveContainer.classList.add(
                        "card__part__interactive-container",
                    );
                    title.classList.add(
                        "card__part__info-container__title",
                        "card__part__info-container__title--bold",
                    );
                }
                priceCard.classList.add(
                    "card__part__interactive-container__price",
                );
                btn.classList.add(
                    "card__part__interactive-container__btn--remove",
                );

                //Content
                card.setAttribute("data-card", dataCardId);
                title.innerHTML = name;
                txt.innerHTML = description;
                priceCard.innerHTML = priceContent;
                if (imgSource != "") {
                    img.setAttribute("src", imgSource);
                } else {
                    part1.style.display = "none";
                }
                btn.innerHTML = "-";

                infoContainer.appendChild(title);
                infoContainer.appendChild(txt);
                interactiveContainer.appendChild(priceCard);
                interactiveContainer.appendChild(btn);
                part1.appendChild(img);
                part2.appendChild(infoContainer);
                part2.appendChild(interactiveContainer);
                card.appendChild(part1);
                card.appendChild(part2);
                cardContainer.appendChild(card);

                //Estilos
                const styles = document.createElement("STYLE");
                styles.innerHTML = \`
        .card {
    display: flex;
    padding: 10px;
    align-items: center;
    background-color: #fff4eb;
    gap: 15px;
}

.card__part--1 {
    width: 100px;
    height: 100px;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 10px;
    overflow: hidden;
}

.card__part--1__no-image {
    display: none;
}

.card__part--2 {
    display: flex;
    flex: 1;
    justify-content: space-between;
    align-items: center;
}

.card__part__img {
    width: 100px;
    height: 100px;
    object-fit: cover;
}

.card__part__info-container {
    flex: 1;
}

.card__part__info-container__full-width {
    flex: 1;
}

.card__part__info-container__title {
    font-size: 18px;
    font-weight: 500;
}

.card__part__info-container__title--bold {
    font-weight: bold;
}

.card__part__info-container__txt {
    font-size: 14px;
    color: #0000009b;
}

.card__part__interactive-container {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 25px;
}

.card__part__interactive-container--row {
    flex-direction: row;
}

.card__part__interactive-container__price {
    font-size: 16px;
    font-weight: bold;
    border-radius: 7.18px;
    padding: 5px;
}

.card__part__interactive-container__btn--remove {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    font-size: 20px;
    background-color: #fff;
    color: #C70E0E;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    border: 1px solid #C70E0E;
}
.card[data-card="0"] .card__part__info-container__title {
    color: #255917;
}

.card[data-card="0"] .card__part__interactive-container__price {
    color: #fff;
    background-color: #0B863A;
}

.card[data-card="1"] .card__part__info-container__title {
    color: #1F703E;
}

.card[data-card="1"] .card__part__interactive-container__price {
    color: #fff;
    background-color: #309758;
}

.card[data-card="2"] .card__part__interactive-container__price {
    color: #fff;
    background-color: #ffa500;
}


.card[data-card="3"] .card__part__info-container__title {
    color: #674028;
}

.card[data-card="3"] .card__part__interactive-container__price {
    color: #fff;
    background-color: #BE7344;
}


.card[data-card="4"] .card__part__info-container__title {
    color: #823752;
}

.card[data-card="4"] .card__part__interactive-container__price {
    color: #fff;
    background-color: #bd5f82;
}


.card[data-card="5"] .card__part__info-container__title {
    color: #325767;
}

.card[data-card="5"] .card__part__interactive-container__price {
    color: #fff;
    background-color: #5fb7dd;
}



        \`;
                document.body.appendChild(styles);

                //Funcionalidad botones eliminar
                function updateTotalPrice() {
                    let priceStorageData = JSON.parse(
                        localStorage.getItem("dishes"),
                    );
                    let priceArr = [];
                    priceStorageData.forEach((data) => {
                        let priceStr = data[2];
                        let price = priceStr.replace("\u20AC", "");
                        priceArr.push(parseFloat(price));
                    });

                    // Usar un acumulador para la suma
                    let total = priceArr.reduce((acc, price) => acc + price, 0);

                    // Actualizar el total en el HTML
                    totalCardPrice.innerHTML = total.toFixed(2); // .toFixed(2) para mostrar dos decimales
                }

                // Funcionalidad para el bot\xF3n de eliminar
                // Funcionalidad para el bot\xF3n de eliminar
                btn.addEventListener("click", () => {
                    let finalDishesArr = JSON.parse(
                        localStorage.getItem("dishes"),
                    );
                    let dishArr = [
                        name,
                        description,
                        priceContent,
                        imgSource,
                        dataCardId, // Este ID es importante para identificar el plato
                    ];

                    // Buscar el \xEDndice del primer plato que coincida con el nombre y el ID
                    const dishIndex = finalDishesArr.findIndex(
                        (dish) =>
                            dish[0] === dishArr[0] && dish[4] === dishArr[4],
                    );

                    if (dishIndex !== -1) {
                        // Eliminar el plato encontrado
                        finalDishesArr.splice(dishIndex, 1);

                        // Guardar el array actualizado de platos en localStorage
                        localStorage.setItem(
                            "dishes",
                            JSON.stringify(finalDishesArr),
                        );

                        // Eliminar la tarjeta del DOM
                        card.style.display = "none";

                        // Actualizar la cantidad de platos en el men\xFA
                        let plateAmount = document.querySelector(
                            ".nav__part__plate-container__amount",
                        );
                        plateAmount.innerHTML = finalDishesArr.length;

                        // Actualizar el total despu\xE9s de la eliminaci\xF3n
                        updateTotalPrice();
                    }
                });
            };

            for (let i = 0; i < plateData.length; i++) {
                if (i === plateData.length - 1) {
                    createCard(
                        plateData[i][0],
                        plateData[i][1],
                        plateData[i][2],
                        plateData[i][3],
                        plateData[i][4],
                    );
                }
            }
        });
    });

    // const animationCards = document.querySelectorAll('.dish-card');

    // const verifyVisibility = (evt) =>{
    //     for (let i = 0; i < evt.length; i++){
    //         if (evt[i].isIntersecting) {
    //             evt[i].target.style.opacity = 1;
    //             evt[i].target.style.animation = 'appear-card .3s forwards'
    //         }
    //     }
    // }

    // const observer = new IntersectionObserver(verifyVisibility);

    // animationCards.forEach((card) =>{
    //     observer.observe(card);
    // })
<\/script>`], ["", '<main class="main" data-astro-cid-llqozmro> ', " ", " ", " ", " ", " ", ` </main>  <script>
    const addBtn = document.querySelectorAll(
        ".card__part__interactive-container__btn",
    );
    addBtn.forEach((btn) => {
        btn.addEventListener("click", (evt) => {
            //Animations
            evt.target.style.animation = 'grow 2s forwards';

            //Variables
            let name =
                evt.target.parentNode.parentNode.children[0].children[0]
                    .textContent;
            let description =
                evt.target.parentNode.parentNode.children[0].children[1]
                    .textContent;
            let imgLength =
                evt.target.parentNode.parentNode.parentNode.children[0].children
                    .length;
            let img;
            if (imgLength == 1) {
                img =
                    evt.target.parentNode.parentNode.parentNode.children[0]
                        .children[0].src;
            } else {
                img = "";
            }
            let dataId =
                evt.target.parentNode.parentNode.parentNode.getAttribute(
                    "data-card",
                );
            let price = evt.target.parentNode.children[0].textContent;

            const totalCardPrice = document.querySelector(
                ".plate-container__total-container__price",
            );
            const dishArr = [name, description, price, img, dataId];
            const totalDishArr = JSON.parse(localStorage.getItem("dishes"));
            totalDishArr.push(dishArr);
            localStorage.setItem("dishes", JSON.stringify(totalDishArr));
            let plateAmount = document.querySelector(
                ".nav__part__plate-container__amount",
            );
            plateAmount.innerHTML = JSON.parse(
                localStorage.getItem("dishes"),
            ).length;
            let plateData = JSON.parse(localStorage.getItem("dishes"));
            const cardContainer = document.querySelector(
                ".plate-container__card-container",
            );
            let priceStorageData = JSON.parse(localStorage.getItem("dishes"));
            let priceArr = [];
            priceStorageData.forEach((data) => {
                let priceStr = data[2];
                let price = priceStr.replace("\u20AC", "");
                priceArr.push(parseFloat(price));
            });

            // Usar un acumulador para la suma
            let total = 0;
            for (let i = 0; i < priceArr.length; i++) {
                total += priceArr[i];
            }

            // Actualizar el total en el HTML
            totalCardPrice.innerHTML = total.toFixed(2); // .toFixed(2) para mostrar dos decimales

            const createCard = (
                name,
                description,
                priceContent,
                imgSource,
                dataCardId,
            ) => {
                console.log(imgSource);
                //Creando Elementos
                const card = document.createElement("DIV");
                const part1 = document.createElement("DIV");
                const img = document.createElement("IMG");
                const part2 = document.createElement("DIV");
                const infoContainer = document.createElement("DIV");
                const title = document.createElement("H2");
                const txt = document.createElement("P");
                const interactiveContainer = document.createElement("DIV");
                const priceCard = document.createElement("DIV");
                const btn = document.createElement("BUTTON");

                //Clases
                card.classList.add("card");
                part1.classList.add("card__part", "card__part--1");
                img.classList.add("card__part__img");
                part2.classList.add("card__part", "card__part--2");
                infoContainer.classList.add("card__part__info-container");
                txt.classList.add("card__part__info-container__txt");
                if (description == "") {
                    interactiveContainer.classList.add(
                        "card__part__interactive-container",
                        "card__part__interactive-container--row",
                    );
                    title.classList.add("card__part__info-container__title");
                } else {
                    interactiveContainer.classList.add(
                        "card__part__interactive-container",
                    );
                    title.classList.add(
                        "card__part__info-container__title",
                        "card__part__info-container__title--bold",
                    );
                }
                priceCard.classList.add(
                    "card__part__interactive-container__price",
                );
                btn.classList.add(
                    "card__part__interactive-container__btn--remove",
                );

                //Content
                card.setAttribute("data-card", dataCardId);
                title.innerHTML = name;
                txt.innerHTML = description;
                priceCard.innerHTML = priceContent;
                if (imgSource != "") {
                    img.setAttribute("src", imgSource);
                } else {
                    part1.style.display = "none";
                }
                btn.innerHTML = "-";

                infoContainer.appendChild(title);
                infoContainer.appendChild(txt);
                interactiveContainer.appendChild(priceCard);
                interactiveContainer.appendChild(btn);
                part1.appendChild(img);
                part2.appendChild(infoContainer);
                part2.appendChild(interactiveContainer);
                card.appendChild(part1);
                card.appendChild(part2);
                cardContainer.appendChild(card);

                //Estilos
                const styles = document.createElement("STYLE");
                styles.innerHTML = \\\`
        .card {
    display: flex;
    padding: 10px;
    align-items: center;
    background-color: #fff4eb;
    gap: 15px;
}

.card__part--1 {
    width: 100px;
    height: 100px;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 10px;
    overflow: hidden;
}

.card__part--1__no-image {
    display: none;
}

.card__part--2 {
    display: flex;
    flex: 1;
    justify-content: space-between;
    align-items: center;
}

.card__part__img {
    width: 100px;
    height: 100px;
    object-fit: cover;
}

.card__part__info-container {
    flex: 1;
}

.card__part__info-container__full-width {
    flex: 1;
}

.card__part__info-container__title {
    font-size: 18px;
    font-weight: 500;
}

.card__part__info-container__title--bold {
    font-weight: bold;
}

.card__part__info-container__txt {
    font-size: 14px;
    color: #0000009b;
}

.card__part__interactive-container {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 25px;
}

.card__part__interactive-container--row {
    flex-direction: row;
}

.card__part__interactive-container__price {
    font-size: 16px;
    font-weight: bold;
    border-radius: 7.18px;
    padding: 5px;
}

.card__part__interactive-container__btn--remove {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    font-size: 20px;
    background-color: #fff;
    color: #C70E0E;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    border: 1px solid #C70E0E;
}
.card[data-card="0"] .card__part__info-container__title {
    color: #255917;
}

.card[data-card="0"] .card__part__interactive-container__price {
    color: #fff;
    background-color: #0B863A;
}

.card[data-card="1"] .card__part__info-container__title {
    color: #1F703E;
}

.card[data-card="1"] .card__part__interactive-container__price {
    color: #fff;
    background-color: #309758;
}

.card[data-card="2"] .card__part__interactive-container__price {
    color: #fff;
    background-color: #ffa500;
}


.card[data-card="3"] .card__part__info-container__title {
    color: #674028;
}

.card[data-card="3"] .card__part__interactive-container__price {
    color: #fff;
    background-color: #BE7344;
}


.card[data-card="4"] .card__part__info-container__title {
    color: #823752;
}

.card[data-card="4"] .card__part__interactive-container__price {
    color: #fff;
    background-color: #bd5f82;
}


.card[data-card="5"] .card__part__info-container__title {
    color: #325767;
}

.card[data-card="5"] .card__part__interactive-container__price {
    color: #fff;
    background-color: #5fb7dd;
}



        \\\`;
                document.body.appendChild(styles);

                //Funcionalidad botones eliminar
                function updateTotalPrice() {
                    let priceStorageData = JSON.parse(
                        localStorage.getItem("dishes"),
                    );
                    let priceArr = [];
                    priceStorageData.forEach((data) => {
                        let priceStr = data[2];
                        let price = priceStr.replace("\u20AC", "");
                        priceArr.push(parseFloat(price));
                    });

                    // Usar un acumulador para la suma
                    let total = priceArr.reduce((acc, price) => acc + price, 0);

                    // Actualizar el total en el HTML
                    totalCardPrice.innerHTML = total.toFixed(2); // .toFixed(2) para mostrar dos decimales
                }

                // Funcionalidad para el bot\xF3n de eliminar
                // Funcionalidad para el bot\xF3n de eliminar
                btn.addEventListener("click", () => {
                    let finalDishesArr = JSON.parse(
                        localStorage.getItem("dishes"),
                    );
                    let dishArr = [
                        name,
                        description,
                        priceContent,
                        imgSource,
                        dataCardId, // Este ID es importante para identificar el plato
                    ];

                    // Buscar el \xEDndice del primer plato que coincida con el nombre y el ID
                    const dishIndex = finalDishesArr.findIndex(
                        (dish) =>
                            dish[0] === dishArr[0] && dish[4] === dishArr[4],
                    );

                    if (dishIndex !== -1) {
                        // Eliminar el plato encontrado
                        finalDishesArr.splice(dishIndex, 1);

                        // Guardar el array actualizado de platos en localStorage
                        localStorage.setItem(
                            "dishes",
                            JSON.stringify(finalDishesArr),
                        );

                        // Eliminar la tarjeta del DOM
                        card.style.display = "none";

                        // Actualizar la cantidad de platos en el men\xFA
                        let plateAmount = document.querySelector(
                            ".nav__part__plate-container__amount",
                        );
                        plateAmount.innerHTML = finalDishesArr.length;

                        // Actualizar el total despu\xE9s de la eliminaci\xF3n
                        updateTotalPrice();
                    }
                });
            };

            for (let i = 0; i < plateData.length; i++) {
                if (i === plateData.length - 1) {
                    createCard(
                        plateData[i][0],
                        plateData[i][1],
                        plateData[i][2],
                        plateData[i][3],
                        plateData[i][4],
                    );
                }
            }
        });
    });

    // const animationCards = document.querySelectorAll('.dish-card');

    // const verifyVisibility = (evt) =>{
    //     for (let i = 0; i < evt.length; i++){
    //         if (evt[i].isIntersecting) {
    //             evt[i].target.style.opacity = 1;
    //             evt[i].target.style.animation = 'appear-card .3s forwards'
    //         }
    //     }
    // }

    // const observer = new IntersectionObserver(verifyVisibility);

    // animationCards.forEach((card) =>{
    //     observer.observe(card);
    // })
<\/script>`])), maybeRenderHead(), renderComponent($$result, "Section", $$Section, { "data": data, "id": 0, "linkId": "1", "data-astro-cid-llqozmro": true }), renderComponent($$result, "Section", $$Section, { "data": data, "id": 1, "linkId": "2", "data-astro-cid-llqozmro": true }), renderComponent($$result, "Section", $$Section, { "data": data, "id": 2, "linkId": "3", "data-astro-cid-llqozmro": true }), renderComponent($$result, "Section", $$Section, { "data": data, "id": 3, "linkId": "4", "data-astro-cid-llqozmro": true }), renderComponent($$result, "Section", $$Section, { "data": data, "id": 4, "linkId": "5", "data-astro-cid-llqozmro": true }), renderComponent($$result, "Section", $$Section, { "data": data, "id": 5, "linkId": "6", "data-astro-cid-llqozmro": true }));
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Carta/Main/Main.astro", undefined);

export { $$Header as $, $$Main as a };

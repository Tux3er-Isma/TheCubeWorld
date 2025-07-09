import { c as createComponent, r as renderTemplate, m as maybeRenderHead, e as renderComponent } from '../chunks/astro/server_EpEa6Xce.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_9t9utDZX.mjs';
import 'clsx';
/* empty css                                  */
export { renderers } from '../renderers.mjs';

const $$Header = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<header class="header" data-astro-cid-e5c6phal> <h1 class="header__title" data-astro-cid-e5c6phal>Cancelar Reserva</h1> <h2 class="header__subtitle" data-astro-cid-e5c6phal>TheCube<span class="header__subtitle__restaurant" data-astro-cid-e5c6phal>World</span></h2> </header> `;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Cancel/Header/Header.astro", undefined);

const $$Popup = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<div class="popup" data-astro-cid-6lq4veju> <h1 class="popup__title" data-astro-cid-6lq4veju>HAS CANCELADO LA RESERVA</h1> <a href="/" class="popup__link" data-astro-cid-6lq4veju><button type="button" class="popup__link__btn" data-astro-cid-6lq4veju>Aceptar</button></a> </div> `;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Cancel/Popup/Popup.astro", undefined);

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Main = createComponent(async ($$result, $$props, $$slots) => {
  return renderTemplate(_a || (_a = __template(["", '<main class="main" data-astro-cid-gfdpohxy> <h2 class="main__title" data-astro-cid-gfdpohxy>\nIntroduzca el c\xF3digo de la reserva proporcionada en el email\n</h2> <input type="text" placeholder="A834U0JFAFJ983" class="main__inpt" data-astro-cid-gfdpohxy> <button type="submit" class="main__btn" data-astro-cid-gfdpohxy>CANCELAR RESERVA</button> </main> ', `  <script>
    const inpt = document.querySelector(".main__inpt");
    const btn = document.querySelector(".main__btn");
    const popup = document.querySelector('.popup');
    let cookiesCode = localStorage.getItem("code");
    let allowed;

    // if (cookiesCode != null) {
    //     inpt.value = cookiesCode;
    //     localStorage.removeItem("code");
    // }

    if (inpt.value.trim() == "") {
        btn.style.cursor = "not-allowed";
        allowed = false;
    }

// Fix the event listener for input validation
inpt.addEventListener("keyup", async (evt) => {
    // Inicializar Supabase
    const { createClient } = supabase;

    const SUPABASE_URL = "https://ntihsielwhbvsdrakvhb.supabase.co";
    const SUPABASE_ANON_KEY =
        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im50aWhzaWVsd2hidnNkcmFrdmhiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Mjg4MjU5ODIsImV4cCI6MjA0NDQwMTk4Mn0.LhveM1sPAh2P3pxAbK2EyXcJWah56V6_4L01T6mmQtU";

    const supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

    // Basic length validation
    if (evt.target.value.length < 14) {
        btn.style.cursor = "not-allowed";
        allowed = false;
        return;
    }

    // Get reservations that match the code (more efficient than getting all)
    let { data: reservation, error } = await supabaseClient
        .from("reservation")
        .select("*")
        .eq("code", evt.target.value.trim());

    if (error) {
        console.log("Error al obtener las reservas:", error);
        btn.style.cursor = "not-allowed";
        allowed = false;
        return;
    }

    // Check if any reservation with this code exists
    if (reservation && reservation.length > 0) {
        console.log("Reserva encontrada");
        btn.style.cursor = "pointer";
        allowed = true;
    } else {
        console.log("No existe la reserva");
        btn.style.cursor = "not-allowed";
        allowed = false;
    }
});

// Fix the click event handler for actual cancellation
btn.addEventListener("click", async () => {
    if (!allowed) {
        console.log("No existe la reserva");
        return;
    }

    let code = inpt.value.trim();
    // Inicializar Supabase
    const { createClient } = supabase;

    const SUPABASE_URL = "https://ntihsielwhbvsdrakvhb.supabase.co";
    const SUPABASE_ANON_KEY =
        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im50aWhzaWVsd2hidnNkcmFrdmhiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Mjg4MjU5ODIsImV4cCI6MjA0NDQwMTk4Mn0.LhveM1sPAh2P3pxAbK2EyXcJWah56V6_4L01T6mmQtU";

    const supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

    // Delete the reservation
    const { data: deletedReservation, error } = await supabaseClient
        .from("reservation")
        .delete()
        .eq("code", code)
        .select()

    if (error) {
        console.log("Error al cancelar la reserva:", error);
        return;
    }

    // Show success state
    popup.style.opacity= '1';
    popup.style.zIndex = "2";
    console.log("Reserva cancelada exitosamente");
    console.log("Detalles de la reserva cancelada:", deletedReservation);
    btn.classList.add("main__canceled");
    btn.innerHTML = "Reserva Cancelada";

    const serverResponse = await fetch("/api/cancelation.json", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            details: deletedReservation
        })
    })

    const data = await serverResponse.json();
    console.log(data);
    
    setTimeout(() => {
        inpt.value = "";
        btn.classList.remove("main__canceled");
        btn.innerHTML = "CANCELAR RESERVA";
        allowed = false;
        btn.style.cursor = "not-allowed";
    }, 2000);
});
<\/script>`])), maybeRenderHead(), renderComponent($$result, "Popup", $$Popup, { "data-astro-cid-gfdpohxy": true }));
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/components/Cancel/Main/Main.astro", undefined);

const $$Cancel = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Cancelaci\xF3n", "data-astro-cid-jumhs7sz": true }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "Header", $$Header, { "data-astro-cid-jumhs7sz": true })} ${renderComponent($$result2, "Main", $$Main, { "data-astro-cid-jumhs7sz": true })} ` })} `;
}, "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/pages/cancel.astro", undefined);

const $$file = "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/pages/cancel.astro";
const $$url = "/cancel";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Cancel,
    file: $$file,
    url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };

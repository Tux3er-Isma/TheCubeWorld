export interface HomeFaq {
    question: string;
    answer: string;
    icon: string;
    href?: string;
    action?: string;
}

export const homeFaq: HomeFaq[] = [
    {
        question: "¿Hace falta reservar?",
        answer:
            "Entre semana suele haber sitio, pero reservar es la mejor forma de asegurarte una mesa, especialmente por la noche y para grupos.",
        icon: "calendar",
        action: "Reservar mesa",
        href: "/choose",
    },
    {
        question: "¿Hacéis pedidos a domicilio?",
        answer:
            "Sí. Puedes pedir online y lo preparamos al momento desde nuestra cocina.",
        icon: "moto",
        action: "Pedir a domicilio",
    },
    {
        question: "¿Tenéis opciones veganas y vegetarianas?",
        answer:
            "Sí. La carta marca las opciones vegetarianas y veganas para que puedas elegir sin complicaciones.",
        icon: "leaf",
    },
    {
        question: "¿Las arepas llevan gluten?",
        answer:
            "La masa de maíz no lleva gluten. Si tienes una alergia, indícanoslo siempre al reservar o al pedir.",
        icon: "maiz",
    },
    {
        question: "¿Qué son los niveles de las arepas?",
        answer:
            "Son nuestras combinaciones de relleno: desde las más clásicas hasta las más creativas y contundentes.",
        icon: "levels",
        action: "Ver la carta",
        href: "/carta",
    },
    {
        question: "¿Qué es el budare?",
        answer:
            "Es la plancha tradicional donde cocinamos la masa para que cada arepa llegue dorada, caliente y recién hecha.",
        icon: "budare",
        action: "Conoce la masa",
        href: "#masa",
    },
    {
        question: "¿Tenéis terraza?",
        answer:
            "Nuestros locales tienen opciones de terraza. Entra en cada restaurante para consultar la ubicación y reservar.",
        icon: "terrace",
        action: "Ver locales",
        href: "#day",
    },
    {
        question: "¿Cómo funciona la ruleta?",
        answer:
            "Déjanos una reseña, inicia sesión y gira desde el restaurante. Los premios son para personas presentes en el local.",
        icon: "wheel",
        action: "Ir a la ruleta",
        href: "#ruleta",
    },
];

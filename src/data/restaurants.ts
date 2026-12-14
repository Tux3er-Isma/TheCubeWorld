export interface HomeRestaurant {
    id: "day" | "fusion" | "font";
    name: string;
    subtitle: string;
    theme: "day" | "fusion" | "font";
    video: string;
    logo: string;
    dish: string;
    description: string;
    address?: string;
    phone?: string;
    tags: string[];
    reservationHref: string;
    mapsHref: string;
    orderHref: string;
}

export const homeRestaurants: HomeRestaurant[] = [
    {
        id: "day",
        name: "The Cube",
        subtitle: "Day",
        theme: "day",
        video: "/thecubeday/vid/day.mp4",
        logo: "/thecubeday/img/logo-day.webp",
        dish: "/thecubeday/img/d-carne.webp",
        description:
            "Luces cálidas, techo vegetal y arepas que no paran de salir del budare. Pide la de carne desmechada y los tequeños.",
        address: "C/ Castellers de Tarragona, 1, local 3",
        phone: "657 06 38 25",
        tags: ["Terraza", "Veggie", "Sin gluten", "Para llevar"],
        reservationHref: "/thecubeday",
        mapsHref:
            "https://www.google.com/maps/search/?api=1&query=The+Cube+Day+Tarragona",
        orderHref: "https://cubeworld.revosolo.works/cubeday/online-ordering",
    },
    {
        id: "fusion",
        name: "The Cube",
        subtitle: "Fusion",
        theme: "fusion",
        video: "/thecubeday/vid/fusion.mp4",
        logo: "/thecubeday/img/logo-fusion.webp",
        dish: "/thecubeday/img/d-maracuyito.webp",
        description:
            "Barra de madera, coctelería y happy hour. Un Maracuyito y unos tequeños con salsita Cube para compartir.",
        tags: ["Happy hour", "Terraza", "Cócteles", "Para llevar"],
        reservationHref: "/thecubefusion",
        mapsHref:
            "https://www.google.com/maps/search/?api=1&query=The+Cube+Fusion+Tarragona",
        orderHref: "https://cubeworld.revosolo.works/cubeday/online-ordering",
    },
    {
        id: "font",
        name: "The Cube",
        subtitle: "de la Font",
        theme: "font",
        video: "/thecubeday/vid/font.mp4",
        logo: "/thecubeday/img/logo-font.webp",
        dish: "/thecubeday/img/d-bravas-bacon.webp",
        description:
            "El de las bravas: Humo Sagrado o Fiera Nocturna, y plátano frito con queso al lado. Mesas largas y cerveza fría.",
        tags: ["Terraza", "Veggie", "Sin gluten", "Grupos"],
        reservationHref: "/thecubedelafont",
        mapsHref:
            "https://www.google.com/maps/search/?api=1&query=The+Cube+de+la+Font+Tarragona",
        orderHref: "https://cubeworld.revosolo.works/cubeday/online-ordering",
    },
];

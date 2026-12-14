import rawMenu from "./thecubeday-menu.json";
import { flattenMenu, normalizeStaticMenu } from "../lib/menu/normalize";

export const homeMenu = normalizeStaticMenu(rawMenu);
export const homeMenuItems = flattenMenu(homeMenu);

export const featuredMenuIds = [
    "arepas-0-0",
    "aperitivos-0-0",
    "arepas-1-0",
    "aperitivos-4-0",
    "bebidas-5-0",
    "postres-0-0",
];

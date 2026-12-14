import spanishMenu from "./menu.json";
import englishMenu from "./enmenu.json";
import catalanMenu from "./catmenu.json";
import frenchMenu from "./frmenu.json";
import germanMenu from "./almenu.json";
import italianMenu from "./itmenu.json";
import { normalizeLegacyMenu } from "../lib/menu/normalize";

export const localizedMenus = {
    es: normalizeLegacyMenu(spanishMenu),
    en: normalizeLegacyMenu(englishMenu),
    ca: normalizeLegacyMenu(catalanMenu),
    fr: normalizeLegacyMenu(frenchMenu),
    de: normalizeLegacyMenu(germanMenu),
    it: normalizeLegacyMenu(italianMenu),
};

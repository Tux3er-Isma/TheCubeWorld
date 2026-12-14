import type { MenuCategory, MenuGroup, MenuItem } from "./types";

interface StaticItem {
    n?: string;
    name?: string;
    p?: number | null;
    price?: string | number | null;
    d?: string;
    description?: string;
    img?: string;
    x?: string;
    extras?: string;
    opts?: string[];
    options?: string[];
    veg?: boolean;
    vegan?: boolean;
}

interface StaticCategory {
    id: string;
    name: string;
    sub?: string;
    groups: Array<{
        name: string;
        title?: string;
        kind?: string;
        note?: string;
        items: StaticItem[];
    }>;
}

type LegacyMenuData = Record<
    string,
    {
        title?: string;
        [group: string]: unknown;
    }
>;

const parsePrice = (value: StaticItem["price"] | StaticItem["p"]) => {
    if (typeof value === "number") return value;
    if (typeof value !== "string") return null;

    const parsed = Number(value.replace(",", ".").replace(/[^\d.]/g, ""));
    return Number.isFinite(parsed) ? parsed : null;
};

const imagePath = (value = "") => {
    if (!value) return "";
    if (value.startsWith("http") || value.startsWith("/")) return value;
    return `/thecubeday/img/${value.replace(/\.(webp|png|jpe?g)$/i, "")}.webp`;
};

export function normalizeStaticMenu(categories: StaticCategory[]): MenuCategory[] {
    return categories.map((category) => ({
        id: category.id,
        name: category.name,
        subtitle: category.sub,
        groups: category.groups.map((group, groupIndex): MenuGroup => ({
            name: group.name,
            title: group.title,
            kind: group.kind,
            note: group.note,
            items: group.items.map((item, itemIndex): MenuItem => ({
                id: `${category.id}-${groupIndex}-${itemIndex}`,
                name: item.n || item.name || "Plato",
                price: parsePrice(item.p ?? item.price),
                description: item.d || item.description || "",
                image: imagePath(item.img),
                categoryId: category.id,
                categoryName: category.name,
                groupName: group.name,
                groupTitle: group.title || group.name,
                extras: item.x || item.extras,
                options: item.opts || item.options,
                vegetarian: Boolean(item.veg),
                vegan: Boolean(item.vegan),
            })),
        })),
    }));
}

export function normalizeLegacyMenu(data: LegacyMenuData): MenuCategory[] {
    return Object.entries(data).map(([categoryId, categoryData]) => {
        const categoryName = String(categoryData.title || categoryId);
        const groups = Object.entries(categoryData)
            .filter(([, value]) => Array.isArray(value))
            .map(([groupName, value], groupIndex): MenuGroup => {
                const entries = value as StaticItem[];
                const first = entries[0] || {};
                const items = entries
                    .filter((item) => item.name || item.n)
                    .map((item, itemIndex): MenuItem => ({
                        id: `${categoryId}-${groupIndex}-${itemIndex}`,
                        name: item.n || item.name || "Plato",
                        price: parsePrice(item.p ?? item.price),
                        description: item.d || item.description || "",
                        image: imagePath(item.img),
                        categoryId,
                        categoryName,
                        groupName,
                        groupTitle: String(first.title || groupName),
                        extras: item.x || item.extras,
                        options: item.opts || item.options,
                        vegetarian: Boolean(item.veg),
                        vegan: Boolean(item.vegan),
                    }));

                return {
                    name: groupName,
                    title: typeof first.title === "string" ? first.title : groupName,
                    items,
                };
            });

        return { id: categoryId, name: categoryName, groups };
    });
}

export const flattenMenu = (categories: MenuCategory[]) =>
    categories.flatMap((category) =>
        category.groups.flatMap((group) => group.items),
    );

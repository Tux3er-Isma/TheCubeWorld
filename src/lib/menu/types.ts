export interface MenuItem {
    id: string;
    name: string;
    price: number | null;
    description: string;
    image: string;
    categoryId: string;
    categoryName: string;
    groupName: string;
    groupTitle: string;
    extras?: string;
    options?: string[];
    vegetarian: boolean;
    vegan: boolean;
}

export interface MenuGroup {
    name: string;
    title?: string;
    kind?: string;
    note?: string;
    items: MenuItem[];
}

export interface MenuCategory {
    id: string;
    name: string;
    subtitle?: string;
    groups: MenuGroup[];
}

export type CartState = Record<string, number>;

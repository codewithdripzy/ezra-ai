type ContentData = ListData | string;

interface ListData {
    bulletType: "disc" | "circle" | "square" | "decimal" | "lower-alpha" | "upper-alpha";
    items: ListItemData[];
}

interface ListItemData {
    text: string;
    subItems?: ContentData;
}

interface SectionData {
    title: string;
    subtitle?: string;
    content: ContentData;
}

interface PageData {
    sections: SectionData[];
}

export type { PageData };
// models/list.ts

export interface Item {
    id: string;
    name: string;
    description: string;
    quantity: number;
    purchased: boolean;
    priority?: "hoch" | "mittel" | "niedrig";
}

export interface ShoppingList {
    id: string;
    name: string;
    description: string;
    createdAt: Date;
    items: Item[];
    archived?: boolean; // Neues Feld für den Archivstatus

}

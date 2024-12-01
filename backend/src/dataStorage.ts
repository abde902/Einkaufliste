import fs from 'fs';
import path from 'path';
import { ShoppingList, Item } from './models/list';

// Dateipfade
const listDataFilePath = path.join(__dirname, 'data.json'); // Für Einkaufslisten
const itemDataFilePath = path.join(__dirname, 'items.json'); // Für Artikel

// Funktion zum Laden der Einkaufslisten aus der JSON-Datei
export function loadLists(): ShoppingList[] {
    if (fs.existsSync(listDataFilePath)) {
        const data = fs.readFileSync(listDataFilePath, 'utf-8');
        return JSON.parse(data) as ShoppingList[];
    }
    return []; // Leeres Array zurückgeben, wenn die Datei nicht existiert
}

// Funktion zum Speichern der Einkaufslisten in die JSON-Datei
export function saveLists(data: ShoppingList[]): void {
    fs.writeFileSync(listDataFilePath, JSON.stringify(data, null, 2), 'utf-8');
}

// Funktion zum Laden der Artikel aus der JSON-Datei
export function loadItems(): Item[] {
    if (fs.existsSync(itemDataFilePath)) {
        const data = fs.readFileSync(itemDataFilePath, 'utf-8');
        return JSON.parse(data) as Item[];
    }
    return []; // Leeres Array zurückgeben, wenn die Datei nicht existiert
}

// Funktion zum Speichern der Artikel in die JSON-Datei
export function saveItems(data: Item[]): void {
    fs.writeFileSync(itemDataFilePath, JSON.stringify(data, null, 2), 'utf-8');
}

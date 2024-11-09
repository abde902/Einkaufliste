import fs from 'fs';
import path from 'path';
import { ShoppingList } from './models/list';

const dataFilePath = path.join(__dirname, 'data.json');

// Funktion zum Laden der Daten aus der JSON-Datei
export function loadData(): ShoppingList[] {
    if (fs.existsSync(dataFilePath)) {
        const data = fs.readFileSync(dataFilePath, 'utf-8');
        return JSON.parse(data) as ShoppingList[];
    }
    return []; // Leeres Array zurückgeben, wenn die Datei nicht existiert
}

// Funktion zum Speichern der Daten in die JSON-Datei
export function saveData(data: ShoppingList[]): void {
    fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2), 'utf-8');
}

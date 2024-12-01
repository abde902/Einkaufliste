import { Request, Response } from 'express';
import { ShoppingList, Item } from '../models/list';
import Joi from 'joi';
import axios from 'axios';
import QRCode from 'qrcode';
import { loadLists, saveLists, loadItems, saveItems } from '../dataStorage';

// Daten laden
let shoppingLists: ShoppingList[] = loadLists();
let standaloneItems: Item[] = loadItems();

// Debugging-Logs
console.log('Shopping Lists beim Start:', shoppingLists);
console.log('Standalone Items beim Start:', standaloneItems);

// Validation schema for shopping lists
const listSchema = Joi.object({
    name: Joi.string().min(3).required(),
    description: Joi.string().min(5).required()
});

const itemSchema = Joi.object({
    name: Joi.string().min(3).required(),
    description: Joi.string().min(5).required(),
    quantity: Joi.number().integer().positive().required(),
    purchased: Joi.boolean().optional(),
    priority: Joi.string().valid('hoch', 'mittel', 'niedrig').optional()
});

// Einkaufslisten-Controller
export const getAllLists = (req: Request, res: Response): void => {
    res.status(200).json(  shoppingLists );
};

export const createList = (req: Request, res: Response): void => {
    const { error } = listSchema.validate(req.body);
    if (error) {
        res.status(400).json({ message: error.details[0].message });
        return;
    }

    const newList: ShoppingList = {
        id: new Date().toISOString(),
        name: req.body.name,
        description: req.body.description,
        createdAt: new Date(),
        items: [],
        archived: false
    };

    shoppingLists.push(newList);
    saveLists(shoppingLists);
    res.status(201).json(  newList );
};


// Update a shopping list
export const updateList = (req: Request, res: Response): void => {
    const { id } = req.params; // ID der Liste aus der Route
    const { name, description, items } = req.body; // Name, Beschreibung und Artikel aus dem Body

    // Suche die entsprechende Einkaufsliste
    const list = shoppingLists.find(list => list.id === id);
    if (!list) {
        res.status(404).json({ message: "Einkaufsliste nicht gefunden." });
        return;
    }

    // Aktualisiere den Namen und die Beschreibung, falls vorhanden
    list.name = name || list.name;
    list.description = description || list.description;

    // Wenn Artikel-Updates vorhanden sind, die Artikel aktualisieren
    if (items && Array.isArray(items)) {
        list.items = items.map((updatedItem: Item) => {
            // Suche nach einem bestehenden Artikel in der Liste
            const existingItem = list.items.find(item => item.id === updatedItem.id);
            if (existingItem) {
                // Aktualisiere die vorhandenen Felder des Artikels
                return {
                    ...existingItem,
                    ...updatedItem
                };
            }
            // Wenn der Artikel nicht existiert, füge ihn neu hinzu
            return updatedItem;
        });
    }

    // Speichere die aktualisierten Einkaufslisten
    saveLists(shoppingLists);

    // Rückgabe der aktualisierten Liste
    res.status(200).json(list);
};
// Delete a shopping list
export const deleteList = (req: Request, res: Response): void => {
    const { id } = req.params;
    const index = shoppingLists.findIndex(list => list.id === id);

    if (index === -1) {
        res.status(404).json({ message: "Einkaufsliste nicht gefunden." });
        return;
    }

    shoppingLists.splice(index, 1);
    saveLists(shoppingLists);
    res.status(200).send();};

// Add an item to a shopping list
export const addItemToList = (req: Request, res: Response): void => {
    const { id } = req.params; // ID der Einkaufsliste
    const { itemId } = req.body; // ID des Artikels, der hinzugefügt werden soll

    // Suche nach der Einkaufsliste
    const list = shoppingLists.find(list => list.id === id);
    if (!list) {
        res.status(404).json({ message: "Einkaufsliste nicht gefunden." });
        return;
    }

    // Suche nach dem Artikel in den eigenständigen Artikeln
    const item = standaloneItems.find(item => item.id === itemId);
    if (!item) {
        res.status(404).json({ message: "Artikel nicht gefunden." });
        return;
    }

    // Überprüfen, ob der Artikel bereits in der Einkaufsliste vorhanden ist
    if (list.items.some(existingItem => existingItem.id === itemId)) {
        res.status(400).json({ message: "Artikel ist bereits in der Einkaufsliste vorhanden." });
        return;
    }

    // Artikel zur Einkaufsliste hinzufügen
    list.items.push(item);
    saveLists(shoppingLists);

    res.status(201).json(item); // Nur den hinzugefügten Artikel zurückgeben

};



// Artikel-Controller
export const getAllItems = (req: Request, res: Response): void => {
    res.status(200).json( standaloneItems);
};

export const createItem = (req: Request, res: Response): void => {
    const { error } = itemSchema.validate(req.body);
    if (error) {
        res.status(400).json({ message: error.details[0].message });
        return;
    }

    const newItem: Item = {
        id: new Date().toISOString(),
        name: req.body.name,
        description: req.body.description,
        quantity: req.body.quantity,
        purchased: false,
        priority: req.body.priority || 'mittel'
    };

    standaloneItems.push(newItem);
    saveItems(standaloneItems);
    res.status(201).json(newItem); // Nur den neuen Artikel zurückgeben
};




// Update an item
export const updateItem = (req: Request, res: Response): void => {
    const { id } = req.params;
    const { name, description, quantity, purchased, priority } = req.body;

    const item = standaloneItems.find(item => item.id === id);
    if (!item) {
        res.status(404).json({ message: "Artikel nicht gefunden." });
        return;
    }

    item.name = name || item.name;
    item.description = description || item.description;
    item.quantity = quantity !== undefined ? quantity : item.quantity;
    item.purchased = purchased !== undefined ? purchased : item.purchased;
    item.priority = priority || item.priority;

    saveItems(standaloneItems);
    res.status(200).json(item); // Aktualisierten Artikel zurückgeben
};

// Delete an item from a shopping list
export const removeItemFromSpecificList = (req: Request, res: Response): void => {
    const { listId, itemId } = req.params; // Die ID der Einkaufsliste und des Artikels aus den Parametern extrahieren

    // Einkaufsliste suchen
    const list = shoppingLists.find(list => list.id === listId);
    if (!list) {
        res.status(404).json({ message: "Einkaufsliste nicht gefunden." });
        return;
    }

    // Artikel in der Einkaufsliste suchen und entfernen
    const itemIndex = list.items.findIndex(item => item.id === itemId);
    if (itemIndex === -1) {
        res.status(404).json({ message: "Artikel nicht in der Einkaufsliste gefunden." });
        return;
    }

    list.items.splice(itemIndex, 1); // Artikel aus der Einkaufsliste entfernen
    saveLists(shoppingLists); // Änderungen speichern

    res.status(200).json({ message: "Artikel erfolgreich aus der Einkaufsliste entfernt.", list });
};
// Delete an item from standalone items and all shopping lists
export const deleteItem = (req: Request, res: Response): void => {
    const { id } = req.params; // ID des zu löschenden Artikels

    // Finde den Index des Artikels in der eigenständigen Artikelliste
    const index = standaloneItems.findIndex(item => item.id === id);

    if (index === -1) {
        res.status(404).json({ message: "Artikel nicht gefunden." });
        return;
    }

    // Entferne den Artikel aus der eigenständigen Artikelliste
    standaloneItems.splice(index, 1);
    saveItems(standaloneItems);

    // Entferne den Artikel aus allen Einkaufslisten
    shoppingLists.forEach(list => {
        list.items = list.items.filter(item => item.id !== id);
    });

    // Speichere die aktualisierten Einkaufslisten
    saveLists(shoppingLists);

    res.status(200).json({ message: "Artikel erfolgreich gelöscht und aus allen Einkaufslisten entfernt.",shoppingLists });
};
export const searchLists = (req: Request, res: Response): void => {
    const query = req.query.query?.toString().toLowerCase().trim();

    if (!query) {
        console.log('Fehlender Query-Parameter'); // Debugging
        res.status(400).json({ message: "Query parameter is required." });
        return;
    }


    const filteredLists = shoppingLists.filter(list =>
        list.name.toLowerCase().includes(query) || list.description.toLowerCase().includes(query)
    );

    res.status(200).json(filteredLists); // Nur die gefilterten Listen zurückgeben

};


export const filterListsByItem = (req: Request, res: Response): void => {
    const itemName = req.query.itemName?.toString().toLowerCase().trim();

    if (!itemName) {
        res.status(400).json({ message: "Item name is required." });
        return;
    }

    const filteredLists = shoppingLists.filter(list =>
        list.items.some(item => item.name.toLowerCase().includes(itemName) )
    );


    res.status(200).json(filteredLists); // Nur die gefilterten Listen zurückgeben

};



// Abrufen einer spezifischen Einkaufsliste
export const getListById = (req: Request, res: Response): void => {
    const { id } = req.params; // ID aus der Route extrahieren
    const list = shoppingLists.find(list => list.id === id); // Einkaufsliste suchen

    if (!list) {
        res.status(404).json({ message: "Einkaufsliste nicht gefunden." }); // Fehler, wenn nicht gefunden
        return;
    }

    res.status(200).json(list); // Gefundene Liste zurückgeben
};
export const getQRCode = async (req: Request, res: Response) => {
    const listId = req.params.id;
    const originalUrl = `http://localhost:3000/list/${listId}`;

    try {
        // Kürze die URL mit TinyURL
        const response = await axios.get(`https://tinyurl.com/api-create.php?url=${encodeURIComponent(originalUrl)}`);
        const shortenedUrl = response.data;

        // Generiere den QR-Code basierend auf der gekürzten URL
        const qrCode = await QRCode.toDataURL(shortenedUrl);

        // Sende den QR-Code als Antwort
        res.status(200).json({ qrCode });
    } catch (error) {
        // Prüfe, ob der Fehler ein Standard-Error ist
        let errorMessage = "Unbekannter Fehler";
        if (error instanceof Error) {
            errorMessage = error.message;
        }

        // Logge den Fehler für Debugging-Zwecke
        console.error("Fehler beim Generieren des QR-Codes:", error);

        // Sende eine ausführliche Fehlermeldung
        res.status(500).json({
            message: "Fehler beim Generieren des QR-Codes",
            error: errorMessage,
        });
    }
};

const priorityOrder: Record<string, number> = {
    hoch: 3,
    mittel: 2,
    niedrig: 1,
};

export const getSortedItems = (req: Request, res: Response): void => {
    const { id } = req.params; // ID der Einkaufsliste aus den Parametern
    const shoppingLists = loadLists(); // Alle Einkaufslisten laden

    // Einkaufsliste mit der gegebenen ID finden
    const list = shoppingLists.find((list) => list.id === id);
    if (!list) {
         res.status(404).json({ message: 'Einkaufsliste nicht gefunden' });
    }

    // Artikel nach Priorität sortieren
    // @ts-ignore
    const sortedItems = list.items.sort((a, b) => {
        const aPriority = priorityOrder[a.priority || 'mittel'];
        const bPriority = priorityOrder[b.priority || 'mittel'];
        return bPriority - aPriority; // Absteigend sortieren
    });

    // Sortierte Artikel zurückgeben
    res.status(200).json({ sortedItems });
};
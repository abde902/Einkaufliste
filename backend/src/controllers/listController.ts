import { Request, Response } from 'express';
import { ShoppingList, Item } from '../models/list';
import Joi from 'joi';
import { loadData, saveData } from '../dataStorage';

// Load data from JSON file into memory on startup
let shoppingLists: ShoppingList[] = loadData();

// Validation schema for shopping lists
const listSchema = Joi.object({
    name: Joi.string().min(3).required(),
    description: Joi.string().min(5).required()
});

// Validation schema for items
const itemSchema = Joi.object({
    name: Joi.string().min(3).required(),
    description: Joi.string().min(5).required(),
    quantity: Joi.number().integer().positive().required(),
    purchased: Joi.boolean().optional(),
    priority: Joi.string().valid('hoch', 'mittel', 'niedrig').optional()
});

// Retrieve all shopping lists
export const getAllLists = (req: Request, res: Response<ShoppingList[]>): void => {
    res.json(shoppingLists);
};

// Create a new shopping list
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
    saveData(shoppingLists);  // Save to JSON file after creation
    res.status(201).json(newList);
};

// Archive a shopping list
export const archiveList = (req: Request, res: Response): void => {
    const { id } = req.params;
    const list = shoppingLists.find(list => list.id === id);

    if (!list) {
        res.status(404).json({ message: "Shopping list not found." });
        return;
    }

    list.archived = true;
    saveData(shoppingLists);  // Save to JSON file after update
    res.json({ message: "Shopping list archived", list });
};

// Unarchive a shopping list
export const unarchiveList = (req: Request, res: Response): void => {
    const { id } = req.params;
    const list = shoppingLists.find(list => list.id === id);

    if (!list) {
        res.status(404).json({ message: "Shopping list not found." });
        return;
    }

    list.archived = false;
    saveData(shoppingLists);  // Save to JSON file after update
    res.json({ message: "Shopping list unarchived", list });
};

// Retrieve archived shopping lists
export const getArchivedLists = (req: Request, res: Response): void => {
    const archivedLists = shoppingLists.filter(list => list.archived === true);
    res.json(archivedLists);
};

// Retrieve active (non-archived) shopping lists
export const getActiveLists = (req: Request, res: Response): void => {
    const activeLists = shoppingLists.filter(list => !list.archived);
    res.json(activeLists);
};

// Update a shopping list
export const updateList = (req: Request, res: Response): void => {
    const { id } = req.params;
    const { name, description } = req.body;

    if (!name && !description) {
        res.status(400).json({ message: "Name or description is required." });
        return;
    }

    const list = shoppingLists.find(list => list.id === id);
    if (!list) {
        res.status(404).json({ message: "Shopping list not found." });
        return;
    }

    list.name = name || list.name;
    list.description = description || list.description;
    saveData(shoppingLists);  // Save to JSON file after update

    res.json(list);
};

// Delete a shopping list
export const deleteList = (req: Request, res: Response): void => {
    const { id } = req.params;
    const index = shoppingLists.findIndex(list => list.id === id);

    if (index === -1) {
        res.status(404).json({ message: "Shopping list not found." });
        return;
    }

    shoppingLists.splice(index, 1);
    saveData(shoppingLists);  // Save to JSON file after deletion
    res.status(204).json({ message: "Shopping list deleted" });
};

// Add an item to a shopping list
export const addItemToList = (req: Request, res: Response): void => {
    const { error } = itemSchema.validate(req.body);
    if (error) {
        res.status(400).json({ message: error.details[0].message });
        return;
    }

    const list = shoppingLists.find(list => list.id === req.params.id);
    if (!list) {
        res.status(404).json({ message: "Shopping list not found." });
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

    list.items.push(newItem);
    saveData(shoppingLists);  // Save to JSON file after adding item
    res.status(201).json(newItem);
};

// Update an item within a shopping list
// Update an item within a shopping list
export const updateItem = (req: Request, res: Response): void => {
    const { id, itemId } = req.params;
    const { name, description, quantity, purchased, priority } = req.body; // Priority aus dem Request-Body holen

    const list = shoppingLists.find(list => list.id === id);
    if (!list) {
        res.status(404).json({ message: "Shopping list not found." });
        return;
    }

    const item = list.items.find(item => item.id === itemId);
    if (!item) {
        res.status(404).json({ message: "Item not found." });
        return;
    }

    // Aktualisiere die Felder, falls sie im Request-Body vorhanden sind
    item.name = name || item.name;
    item.description = description || item.description;
    item.quantity = quantity !== undefined ? quantity : item.quantity;
    item.purchased = purchased !== undefined ? purchased : item.purchased;

    // Priority hinzufügen
    if (priority !== undefined) {
        item.priority = priority;
    }

    saveData(shoppingLists); // Speichere die Änderungen in der JSON-Datei

    res.json(item); // Rückgabe des aktualisierten Artikels
};


// Delete an item from a shopping list
export const deleteItem = (req: Request, res: Response): void => {
    const { id, itemId } = req.params;
    const list = shoppingLists.find(list => list.id === id);

    if (!list) {
        res.status(404).json({ message: "Shopping list not found." });
        return;
    }

    const itemIndex = list.items.findIndex(item => item.id === itemId);
    if (itemIndex === -1) {
        res.status(404).json({ message: "Item not found." });
        return;
    }

    list.items.splice(itemIndex, 1);
    saveData(shoppingLists);  // Save to JSON file after deleting item
    res.status(204).json({ message: "Item deleted" });
};

// Search shopping lists by name or description
export const searchLists = (req: Request, res: Response): void => {
    const { query } = req.query;

    if (!query) {
        res.status(400).json({ message: "Query parameter is required." });
        return;
    }

    const filteredLists = shoppingLists.filter(list =>
        list.name.toLowerCase().includes(query.toString().toLowerCase()) ||
        list.description.toLowerCase().includes(query.toString().toLowerCase())
    );

    res.status(200).json(filteredLists);
};

// Filter shopping lists containing a specific item name
export const filterListsByItem = (req: Request, res: Response): void => {
    const { itemName } = req.query;

    if (!itemName) {
        res.status(400).json({ message: "Item name is required." });
        return;
    }

    const filteredLists = shoppingLists.filter(list =>
        list.items.some(item => item.name.toLowerCase() === itemName.toString().toLowerCase())
    );

    res.status(200).json(filteredLists);
};

// Update the priority of an item in a shopping list
export const updateItemPriority = (req: Request, res: Response): void => {
    const { id, itemId } = req.params;
    const { priority } = req.body;

    if (!["hoch", "mittel", "niedrig"].includes(priority)) {
        res.status(400).json({ message: "Invalid priority value. Allowed values are: hoch, mittel, niedrig." });
        return;
    }

    const list = shoppingLists.find(list => list.id === id);
    if (!list) {
        res.status(404).json({ message: "Shopping list not found." });
        return;
    }

    const item = list.items.find(item => item.id === itemId);
    if (!item) {
        res.status(404).json({ message: "Item not found." });
        return;
    }

    item.priority = priority;
    saveData(shoppingLists);  // Save to JSON file after updating priority
    res.json({ message: "Item priority updated", item });
};

// Filter items by priority within a shopping list
export const filterItemsByPriority = (req: Request, res: Response): void => {
    const { id } = req.params;
    const { priority } = req.query;

    if (!["hoch", "mittel", "niedrig"].includes(priority as string)) {
        res.status(400).json({ message: "Invalid priority value. Allowed values are: hoch, mittel, niedrig." });
        return;
    }

    const list = shoppingLists.find(list => list.id === id);
    if (!list) {
        res.status(404).json({ message: "Shopping list not found." });
        return;
    }

    const filteredItems = list.items.filter(item => item.priority === priority);
    res.json(filteredItems);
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

// src/services/api.ts
import axios from 'axios';
import { ShoppingList, Item } from '../models/list';

const API_URL = 'http://localhost:3001/api/lists'; // Passe die URL an den Backend-Port an

// Einkaufslisten-APIs

// Alle Einkaufslisten abrufen
export const fetchShoppingLists = async (): Promise<ShoppingList[]> => {
    const response = await axios.get(API_URL);
    return response.data;
};

// Einkaufsliste anhand der ID abrufen
export const fetchShoppingListById = async (id: string): Promise<ShoppingList> => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
};

// Neue Einkaufsliste hinzufügen
export const addShoppingList = async (name: string, description: string): Promise<ShoppingList> => {
    const response = await axios.post(API_URL, { name, description });
    return response.data;
};

// Einkaufsliste aktualisieren
export const updateShoppingList = async (id: string, data: Partial<ShoppingList>): Promise<ShoppingList> => {
    const response = await axios.put(`${API_URL}/${id}`, data);
    return response.data;
};

// Einkaufsliste löschen
export const deleteShoppingList = async (id: string): Promise<void> => {
    await axios.delete(`${API_URL}/${id}`);
};

// Such- und Filter-APIs

// Einkaufslisten durchsuchen
export const searchShoppingLists = async (query: string): Promise<ShoppingList[]> => {
    const response = await axios.get(`${API_URL}/search?query=${query}`);
    return response.data;
};

// Einkaufslisten nach Artikelnamen filtern
export const filterShoppingListsByItem = async (itemName: string): Promise<ShoppingList[]> => {
    const response = await axios.get(`${API_URL}/filter?itemName=${itemName}`);
    return response.data;
};



export const addItemToList = async (listId: string, itemId:string): Promise<Item> => {
    const response = await axios.post(`${API_URL}/${listId}/items`, {itemId});
    return response.data;
};




// Artikel aus einer Einkaufsliste löschen
export const deleteItemFromList = async (listId: string, itemId: string): Promise<void> => {
    await axios.delete(`${API_URL}/${listId}/items/${itemId}`);
};
const ITEM_API_URL = 'http://localhost:3001/api/items'; // Passe die URL an den Backend-Port an

// Alle Artikel abrufen
export const fetchAllItems = async (): Promise<Item[]> => {
    const response = await axios.get(ITEM_API_URL);
    return response.data;
};

// Neuen Artikel erstellen
export const createItem = async (item: Omit<Item, 'id'>): Promise<Item> => {
    const response = await axios.post(ITEM_API_URL, item);
    return response.data;
};

// Artikel aktualisieren
export const updateItem = async (id: string, data: Partial<Item>): Promise<void> => {
    const response = await axios.put(`${ITEM_API_URL}/${id}`, data);
    return response.data;
};

// Artikel löschen
export const deleteItem = async (id: string): Promise<void> => {
    await axios.delete(`${ITEM_API_URL}/${id}`);
};


// QR-Code für eine Einkaufsliste generieren
export const fetchQRCodeForList = async (listId: string): Promise<string> => {
    const response = await axios.get(`${API_URL}/${listId}/qrcode`);
    return response.data.qrCode; // Gibt den Base64-String des QR-Codes zurück
};

// Sortierte Artikel einer Einkaufsliste abrufen
export const fetchSortedItems = async (listId: string): Promise<Item[]> => {
    const response = await axios.get(`${API_URL}/${listId}/sorted-items`);
    return response.data.sortedItems; // Gibt die sortierten Artikel zurück
};

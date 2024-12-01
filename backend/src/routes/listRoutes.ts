import { Router } from 'express';
import {
    getAllLists,
    createList,
    updateList,
    deleteList,
    addItemToList,
    updateItem,
    deleteItem,
    searchLists,
    filterListsByItem,
    getListById,getQRCode,
    getAllItems,getSortedItems,
    createItem, removeItemFromSpecificList
} from '../controllers/listController';

const router = Router();

// Such- und Filterrouten (zuerst, um Konflikte zu vermeiden)
router.get('/lists/search', searchLists); // Nach Einkaufslisten suchen
router.get('/lists/filter', filterListsByItem); // Einkaufslisten nach Artikelnamen filtern

// Einkaufslisten-Routen
router.get('/lists', getAllLists); // Alle Einkaufslisten abrufen
router.put('/lists/:id', updateList); // Einkaufsliste aktualisieren
router.delete('/lists/:id', deleteList); // Einkaufsliste löschen
router.get('/lists/:id', getListById); // Spezifische Einkaufsliste abrufen
router.post('/lists', createList); // Neue Einkaufsliste erstellen

// Artikel in Einkaufslisten
router.post('/lists/:id/items', addItemToList); // Artikel zu einer Einkaufsliste hinzufügen
router.put('/lists/:id/items/:itemId', updateItem); // Artikel in einer Einkaufsliste aktualisieren
router.delete('/lists/:listId/items/:itemId', removeItemFromSpecificList); // Artikel aus einer spezifischen Einkaufsliste entfernen
router.get('/lists/:id/sorted-items', getSortedItems);

// Unabhängige Artikel-Routen
router.get('/items', getAllItems); // Alle Artikel abrufen
router.post('/items', createItem); // Neuen Artikel erstellen
router.put('/items/:id', updateItem); // Artikel aktualisieren
router.delete('/items/:id', deleteItem); // Artikel löschen
router.get('/lists/:id/qrcode', getQRCode);

export default router;

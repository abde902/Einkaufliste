// routes/listRoutes.ts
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
    archiveList,
    unarchiveList,
    getArchivedLists,
    getActiveLists,
    filterListsByItem,
    updateItemPriority,         // New route to update item priority
    filterItemsByPriority,
    getListById
    // New route to filter items by priority
} from '../controllers/listController';

const router = Router();

// Routes for shopping lists
router.get('/lists', getAllLists);
router.post('/lists', createList);
router.put('/lists/:id', updateList);
router.delete('/lists/:id', deleteList);
router.get('/lists/:id', getListById); // Neue Route hinzufügen

// Routes for items within a shopping list
router.post('/lists/:id/items', addItemToList);
router.put('/lists/:id/items/:itemId', updateItem);
router.delete('/lists/:id/items/:itemId', deleteItem);

// Search and filter routes
router.get('/lists/search', searchLists);
router.get('/lists/filter', filterListsByItem);
router.put('/lists/:id/archive', archiveList);
router.put('/lists/:id/unarchive', unarchiveList);
router.get('/lists/filter/archived', getArchivedLists);
router.get('/lists/filter/active', getActiveLists);

// New routes for item priority
router.put('/lists/:id/items/:itemId/priority', updateItemPriority);   // Route to update item priority
router.get('/lists/:id/items/filter', filterItemsByPriority);          // Route to filter items by priority

export default router;

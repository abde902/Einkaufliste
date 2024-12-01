// tests/listRoutes.test.ts
import request from 'supertest';
import express from 'express';
import listRoutes from '../routes/listRoutes';

const app = express();
app.use(express.json());
app.use('/api', listRoutes);

describe('API Tests for Shopping Lists and Items', () => {
    let listId: string;
    let itemId: string;

    // Test for creating a new shopping list
    it('should create a new shopping list', async () => {
        const response = await request(app)
            .post('/api/lists')
            .send({ name: "Weekly Shopping", description: "Groceries for the week" });

        expect(response.status).toBe(201);
        expect(response.body.name).toBe("Weekly Shopping");
        expect(response.body.description).toBe("Groceries for the week");

        listId = response.body.id;
    });

    // Test for retrieving all shopping lists
    it('should retrieve all shopping lists', async () => {
        const response = await request(app).get('/api/lists');
        expect(response.status).toBe(200);
        expect(response.body.length).toBeGreaterThan(0);
    });

    // Test for updating a shopping list
    it('should update the shopping list', async () => {
        const response = await request(app)
            .put(`/api/lists/${listId}`)
            .send({ name: "Updated Shopping", description: "Updated groceries for the week" });

        expect(response.status).toBe(200);
    });

    // Test for retrieving a specific shopping list
    it('should retrieve a specific shopping list', async () => {
        const response = await request(app).get(`/api/lists/${listId}`);
        expect(response.status).toBe(200);
    });



    // Test for creating a standalone item
    it('should create a standalone item', async () => {
        const response = await request(app)
            .post('/api/items')
            .send({ name: "Milk", description: "1 Liter Milk", quantity: 2, priority: "hoch" });

        expect(response.status).toBe(201);
        itemId = response.body.id;
    });

    // Test for retrieving all items
    it('should retrieve all items', async () => {
        const response = await request(app).get('/api/items');
        expect(response.status).toBe(200);
        expect(response.body.length).toBeGreaterThan(0);
    });

    // Test for updating an item
    it('should update a standalone item', async () => {
        const response = await request(app)
            .put(`/api/items/${itemId}`)
            .send({ name: "Updated Milk", description: "1 Liter Updated Milk", quantity: 3 });

        expect(response.status).toBe(200);
    });

    // Test for searching shopping lists
    it('should search shopping lists by query', async () => {
        const response = await request(app).get('/api/lists/search?query=groceries');
        expect(response.status).toBe(200);
        expect(response.body.length).toBeGreaterThan(0);
    });



    it('should add an existing item to a shopping list', async () => {
        const response = await request(app)
            .post(`/api/lists/${listId}/items`)
            .send({ itemId });

        expect(response.status).toBe(201);
        expect(response.body.id).toBe(itemId);
    });

    it('should not add an item to a non-existent list', async () => {
        const response = await request(app)
            .post('/api/lists/non-existent-id/items')
            .send({ itemId });

        expect(response.status).toBe(404);
    });

    it('should not add a non-existent item to a shopping list', async () => {
        const response = await request(app)
            .post(`/api/lists/${listId}/items`)
            .send({ itemId: "non-existent-id" });

        expect(response.status).toBe(404);
    });

    it('should not add the same item twice to a shopping list', async () => {
        // Add the item first
        await request(app)
            .post(`/api/lists/${listId}/items`)
            .send({ itemId });

        // Try to add the same item again
        const response = await request(app)
            .post(`/api/lists/${listId}/items`)
            .send({ itemId });

        expect(response.status).toBe(400);
    });



    // Test for filtering shopping lists by item name
    it('should filter shopping lists by item name', async () => {
        const response = await request(app).get('/api/lists/filter?itemName=Milk');
        expect(response.status).toBe(200);
        expect(response.body.length).toBeGreaterThan(0);
    });

    // Freestyle 1: Test for retrieving sorted items by priority
    it('should retrieve sorted items by priority', async () => {
        // Add the created item to the shopping list
        await request(app).post(`/api/lists/${listId}/items`).send({ itemId });

        const response = await request(app).get(`/api/lists/${listId}/sorted-items`);

        expect(response.status).toBe(200);
        expect(response.body.sortedItems).toBeInstanceOf(Array);

        const items = response.body.sortedItems;
        expect(items[0].priority).toBe("hoch"); // Item with highest priority should be first
    });

    // Freestyle 2: Test for QR-Code generation
    it('should generate a QR code for a shopping list', async () => {
        const response = await request(app).get(`/api/lists/${listId}/qrcode`);

        expect(response.status).toBe(200);
        expect(response.body.qrCode).toMatch(/^data:image\/png;base64,/); // Check if the response is a base64 image
    });
    it('should remove an item from a specific shopping list', async () => {
        const response = await request(app)
            .delete(`/api/lists/${listId}/items/${itemId}`);

        expect(response.status).toBe(200);
    });
    it('should delete a standalone item and remove it from all lists', async () => {
        const response = await request(app).delete(`/api/items/${itemId}`);
        expect(response.status).toBe(200);
    });
    // Test for deleting a shopping list
    it('should delete the shopping list', async () => {
        const response = await request(app).delete(`/api/lists/${listId}`);
        expect(response.status).toBe(200);
    });
});

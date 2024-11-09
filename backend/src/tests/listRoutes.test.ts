// tests/listRoutes.test.ts
import request from 'supertest';
import express from 'express';
import listRoutes from '../routes/listRoutes';
import { Item } from '../models/list';

const app = express();
app.use(express.json());
app.use('/api', listRoutes);

describe('API Tests for Shopping List and Items', () => {
    let listId: string;
    let itemId: string;

    // Test for creating a new shopping list
    it('should create a new shopping list', async () => {
        const response = await request(app)
            .post('/api/lists')
            .send({ name: "Wocheneinkauf", description: "Einkauf für die Woche" });

        expect(response.status).toBe(201);
        expect(response.body.name).toBe("Wocheneinkauf");
        expect(response.body.description).toBe("Einkauf für die Woche");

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
            .send({ name: "Geänderter Einkauf", description: "Geänderter Einkauf für die Woche" });

        expect(response.status).toBe(200);
        expect(response.body.name).toBe("Geänderter Einkauf");
        expect(response.body.description).toBe("Geänderter Einkauf für die Woche");
    });

    // Test for adding an item to a shopping list
    it('should add an item to the shopping list', async () => {
        const response = await request(app)
            .post(`/api/lists/${listId}/items`)
            .send({ name: "Milch", description: "1 Liter Milch", quantity: 1, priority: "mittel" });

        expect(response.status).toBe(201);
        expect(response.body.name).toBe("Milch");
        expect(response.body.priority).toBe("mittel");
        itemId = response.body.id;
    });

    // Test for updating an item in the shopping list
    it('should update an item in the shopping list', async () => {
        const response = await request(app)
            .put(`/api/lists/${listId}/items/${itemId}`)
            .send({ name: "Hafermilch", description: "1 Liter Hafermilch", quantity: 2, purchased: true });

        expect(response.status).toBe(200);
        expect(response.body.name).toBe("Hafermilch");
        expect(response.body.quantity).toBe(2);
        expect(response.body.purchased).toBe(true);
    });

    // Test for deleting an item from the shopping list
    it('should delete an item from the shopping list', async () => {
        const response = await request(app).delete(`/api/lists/${listId}/items/${itemId}`);
        expect(response.status).toBe(204);
    });

    // Test for filtering lists by item name
    it('should filter lists by item name', async () => {
        await request(app).post(`/api/lists/${listId}/items`).send({ name: "Butter", description: "250g Butter", quantity: 1 });

        const response = await request(app).get('/api/lists/filter?itemName=Butter');
        expect(response.status).toBe(200);
        expect(response.body.length).toBeGreaterThan(0);
        expect(response.body[0].items.some((item: Item) => item.name === "Butter")).toBe(true);
    });

    // Test for searching lists by name or description
    it('should search lists by name or description', async () => {
        const response = await request(app).get('/api/lists/search?query=Wocheneinkauf');
        expect(response.status).toBe(200);
        expect(response.body.length).toBeGreaterThan(0);
        expect(response.body[0].name).toBe("Wocheneinkauf");
    });

    // Test for updating the priority of an item
    it('should update the priority of an item', async () => {
        const response = await request(app)
            .put(`/api/lists/${listId}/items/${itemId}/priority`)
            .send({ priority: "hoch" });

        expect(response.status).toBe(200);
        expect(response.body.item.priority).toBe("hoch");
    });

    // Test for filtering items by priority within a shopping list
    it('should filter items by priority within a shopping list', async () => {
        await request(app).post(`/api/lists/${listId}/items`).send({ name: "Butter", description: "250g Butter", quantity: 1, priority: "hoch" });

        const response = await request(app).get(`/api/lists/${listId}/items/filter?priority=hoch`);
        expect(response.status).toBe(200);
        expect(response.body.length).toBeGreaterThan(0);
        expect(response.body[0].priority).toBe("hoch");
    });

    // Test for archiving the shopping list
    it('should archive the shopping list', async () => {
        const response = await request(app).put(`/api/lists/${listId}/archive`);
        expect(response.status).toBe(200);
        expect(response.body.list.archived).toBe(true);
    });

    // Test for unarchiving the shopping list
    it('should unarchive the shopping list', async () => {
        const response = await request(app).put(`/api/lists/${listId}/unarchive`);
        expect(response.status).toBe(200);
        expect(response.body.list.archived).toBe(false);
    });

    // Test for filtering archived lists
    it('should return only archived lists', async () => {
        await request(app).put(`/api/lists/${listId}/archive`);

        const response = await request(app).get('/api/lists/filter/archived');
        expect(response.status).toBe(200);
        expect(response.body.length).toBeGreaterThan(0);
        expect(response.body[0].archived).toBe(true);
    });

    // Test for filtering active lists
    it('should return only active lists', async () => {
        await request(app).put(`/api/lists/${listId}/unarchive`);

        const response = await request(app).get('/api/lists/filter/active');
        expect(response.status).toBe(200);
        expect(response.body.length).toBeGreaterThan(0);
        expect(response.body[0].archived).toBe(false);
    });

    // Test for deleting the shopping list
    it('should delete the shopping list', async () => {
        const response = await request(app).delete(`/api/lists/${listId}`);
        expect(response.status).toBe(204);
    });
});

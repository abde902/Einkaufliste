import React, { useEffect, useState } from 'react';
import {
    fetchAllItems,
    createItem,
    updateItem,
    deleteItem,
} from '../services/api';
import ShoppingItem from "./ShoppingItem";
import { Item } from '../models/list';

const ShppingArtikelpage: React.FC = () => {
    const [items, setItems] = useState<Item[]>([]); // Alle Artikel
    const [newItem, setNewItem] = useState<Omit<Item, 'id'>>({
        name: '',
        description: '',
        quantity: 1,
        purchased: false,
        priority: 'mittel',
    });
    const [loading, setLoading] = useState(true); // Ladezustand

    useEffect(() => {
        const loadItems = async () => {
            try {
                const data = await fetchAllItems(); // Alle Artikel abrufen
                setItems(data);
            } catch (error) {
                console.error('Fehler beim Abrufen der Artikel:', error);
            } finally {
                setLoading(false);
            }
        };
        loadItems();
    }, []);

    // Artikel hinzufügen
    const handleAddItem = async () => {
        if (newItem.name.trim().length < 3 || newItem.description.trim().length < 5) {
            alert("Name muss mindestens 3 Zeichen und Beschreibung mindestens 5 Zeichen haben.");
            return;
        }
        if (newItem.quantity <= 0) {
            alert("Die Menge muss größer als 0 sein.");
            return;
        }
        try {
            const addedItem = await createItem(newItem);
            setItems((prevItems) => [...prevItems, addedItem]);
            setNewItem({
                name: '',
                description: '',
                quantity: 1,
                purchased: false,
                priority: 'mittel',
            });
        } catch (error) {
            console.error('Fehler beim Hinzufügen des Artikels:', error);
            alert("Fehler beim Hinzufügen des Artikels. Bitte versuchen Sie es erneut.");
        }
    };

    // Artikel aktualisieren
    const handleUpdateItem = async (itemId: string, updatedData: Partial<Item>) => {
        try {
            await updateItem(itemId, updatedData); // Artikel aktualisieren
            setItems((prevItems) =>
                prevItems.map((item) =>
                    item.id === itemId ? { ...item, ...updatedData } : item
                )
            );
        } catch (error) {
            console.error('Fehler beim Aktualisieren des Artikels:', error);
        }
    };

    // Artikel löschen
    const handleDeleteItem = async (itemId: string) => {
        try {
            await deleteItem(itemId); // Artikel löschen
            setItems((prevItems) => prevItems.filter((item) => item.id !== itemId));
        } catch (error) {
            console.error('Fehler beim Löschen des Artikels:', error);
        }
    };

    if (loading) {
        return <p>Lade Artikel...</p>;
    }

    return (
        <div className="shopping">
            <h1>Artikel verwalten</h1>
            <div className="form-group">
                <h2>Neuen Artikel hinzufügen</h2>
                <input
                    type="text"
                    placeholder="Name"
                    value={newItem.name}
                    onChange={(e) =>
                        setNewItem({ ...newItem, name: e.target.value })
                    }
                    className="form-control"
                />
                <input
                    type="text"
                    placeholder="Beschreibung"
                    value={newItem.description}
                    onChange={(e) =>
                        setNewItem({ ...newItem, description: e.target.value })
                    }
                    className="form-control"
                />
                <input
                    type="number"
                    placeholder="Menge"
                    value={newItem.quantity}
                    onChange={(e) =>
                        setNewItem({
                            ...newItem,
                            quantity: parseInt(e.target.value, 10),
                        })
                    }
                    className="form-control"
                />
                <select
                    value={newItem.priority}
                    onChange={(e) =>
                        setNewItem({
                            ...newItem,
                            priority: e.target.value as Item['priority'],
                        })
                    }
                    className="form-select"
                >
                    <option value="hoch">Hoch</option>
                    <option value="mittel">Mittel</option>
                    <option value="niedrig">Niedrig</option>
                </select>
                <button onClick={handleAddItem} className="btn btn-primary">
                    Hinzufügen
                </button>
            </div>

            <h2>Alle Artikel</h2>
            {items.length === 0 ? (
                <p>Keine Artikel vorhanden.</p>
            ) : (
                items.map((item) => (
                    <ShoppingItem
                        key={item.id}
                        item={item}

                        onUpdate={(updatedData) =>
                            handleUpdateItem(item.id, updatedData)
                        }
                        onDelete={() => handleDeleteItem(item.id)}
                    />
                ))
            )}
        </div>
    );
};

export default ShppingArtikelpage;

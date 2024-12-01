import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
    fetchAllItems,
    fetchSortedItems,
    addItemToList,
    fetchShoppingListById,
    updateShoppingList,
    deleteItemFromList,
    fetchQRCodeForList,
} from '../services/api';
import { Item, ShoppingList } from '../models/list';
import './ShoppingListDetailPage.css'; // Import der CSS-Datei

const ShoppingListDetailPage: React.FC = () => {
    const { id: listId } = useParams<{ id: string }>();
    const [items, setItems] = useState<Item[]>([]); // Alle Artikel
    const [list, setList] = useState<ShoppingList | null>(null); // Einkaufsliste
    const [loading, setLoading] = useState(true);
    const [qrCode, setQrCode] = useState<string | null>(null); // QR-Code-Daten
    const [qrLoading, setQrLoading] = useState<boolean>(false); // QR-Code Ladezustand


    useEffect(() => {
        const loadListAndItems = async () => {
            try {
                const allItems = await fetchAllItems(); // Alle Artikel abrufen
                setItems(allItems);

                if (listId) {
                    const fetchedList = await fetchShoppingListById(listId); // Einkaufsliste abrufen
                    const sortedItems = await fetchSortedItems(listId); // Sortierte Artikel abrufen
                    setList({
                        ...fetchedList,
                        items: sortedItems,
                    });
                }
            } catch (error) {
                console.error('Fehler beim Abrufen der Daten:', error);
            } finally {
                setLoading(false);
            }
        };
        loadListAndItems();
    }, [listId]);

    // QR-Code laden
    useEffect(() => {
        const loadQRCode = async () => {
            if (!listId) return;
            setQrLoading(true);
            try {
                const qrCodeData = await fetchQRCodeForList(listId);
                setQrCode(qrCodeData);
            } catch (error) {
                console.error('Fehler beim Laden des QR-Codes:', error);
            } finally {
                setQrLoading(false);
            }
        };

        if (listId) {
            loadQRCode();
        }
    }, [listId]);

    const handleTogglePurchased = async (itemId: string, purchased: boolean) => {
        if (!list || !listId) return;

        try {
            const updatedItems = list.items.map((item) =>
                item.id === itemId ? { ...item, purchased: !purchased } : item
            );
            await updateShoppingList(listId, { items: updatedItems });
            const sortedItems = await fetchSortedItems(listId); // Aktualisierte und sortierte Artikel erneut abrufen
            setList({
                ...list,
                items: sortedItems,
            });
        } catch (error) {
            console.error('Fehler beim Aktualisieren des Artikelstatus:', error);
        }
    };

    const handleRemoveItemFromList = async (itemId: string) => {
        if (!listId) return;

        try {
            await deleteItemFromList(listId, itemId); // Entferne Artikel aus der Einkaufsliste
            const sortedItems = await fetchSortedItems(listId); // Aktualisierte und sortierte Artikel erneut abrufen
            setList({
                ...list!,
                items: sortedItems,
            });
        } catch (error) {
            console.error('Fehler beim Entfernen des Artikels:', error);
        }
    };

    const handleAddItemToList = async (itemId: string) => {
        if (!listId) {
            alert('Keine Einkaufsliste ausgewählt.');
            return;
        }
        try {
            await addItemToList(listId, itemId);
            const sortedItems = await fetchSortedItems(listId); // Aktualisierte und sortierte Artikel erneut abrufen
            setList({
                ...list!,
                items: sortedItems,
            });
        } catch (error) {
            console.error('Fehler beim Hinzufügen des Artikels:', error);
            alert('Fehler beim Hinzufügen des Artikels zur Einkaufsliste.');
        }
    };

    if (loading) {
        return <p>Lade Daten...</p>;
    }

    return (
        <div className="container">
            <h1>{list?.name || 'Einkaufsliste'}</h1>
            <h1>{list?.description}</h1>

            {/* QR-Code anzeigen */}
            <div className="qr-code-section">
                <h2>QR-Code für die Einkaufsliste</h2>
                {qrLoading ? (
                    <p>QR-Code wird geladen...</p>
                ) : qrCode ? (
                    <img src={qrCode} alt="QR Code" className="qr-code-image" />
                ) : (
                    <p>QR-Code konnte nicht geladen werden.</p>
                )}
            </div>

            <h2>Artikel in der Einkaufslist</h2>
            {list?.items.length === 0 ? (
                <p>Keine Artikel in der Einkaufsliste.</p>
            ) : (
                list?.items.map((item) => (
                    <div key={item.id} className="shopping-item">
                        <h3>{item.name}</h3>
                        <p>{item.description}</p>
                        <p>Menge: {item.quantity}</p>
                        <p>Priorität: {item.priority || 'mittel'}</p>
                        <p>Status: {item.purchased ? 'Gekauft' : 'Nicht gekauft'}</p>
                        <div>
                            <button
                                onClick={() => handleTogglePurchased(item.id, item.purchased)}
                                className="btn btn-info"
                            >
                                {item.purchased ? 'Als nicht gekauft markieren' : 'Als gekauft markieren'}
                            </button>
                            <button
                                onClick={() => handleRemoveItemFromList(item.id)}
                                className="btn btn-danger"
                            >
                                Entfernen
                            </button>
                        </div>
                    </div>
                ))
            )}

            <h2>Alle verfügbaren Artikel</h2>
            {items.length === 0 ? (
                <p>Keine Artikel vorhanden.</p>
            ) : (
                items.map((item) => (
                    <div key={item.id} className="items">
                        <h3>{item.name}</h3>
                        <p>{item.description}</p>
                        <p>Menge: {item.quantity}</p>
                        <p>Priorität: {item.priority || 'mittel'}</p>
                        <div>
                            <button
                                onClick={() => handleAddItemToList(item.id)}
                                className="btn btn-success"
                            >
                                Zur Liste hinzufügen
                            </button>
                        </div>
                    </div>
                ))
            )}
        </div>
    );
};

export default ShoppingListDetailPage;

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    fetchShoppingLists,
    addShoppingList,
    updateShoppingList,
    deleteShoppingList,
    searchShoppingLists,
    filterShoppingListsByItem,
} from '../services/api';
import { ShoppingList as ShoppingListType } from '../models/list';
import './ShoppingListPage.css'; // CSS importieren

const ShoppingListPage: React.FC = () => {
    const [lists, setLists] = useState<ShoppingListType[]>([]);
    const [newList, setNewList] = useState({ name: '', description: '' });
    const [editList, setEditList] = useState<ShoppingListType | null>(null);
    const [searchQuery, setSearchQuery] = useState('');

    // Einkaufslisten laden
    useEffect(() => {
        loadLists();
    }, []);

    const loadLists = async () => {
        const data = await fetchShoppingLists();
        setLists(data);
    };

    // Neue Einkaufsliste hinzufügen
    const handleAddList = async () => {
        if (newList.name.trim().length < 3 || newList.description.trim().length < 5) {
            alert("Name muss mindestens 3 Zeichen und Beschreibung mindestens 5 Zeichen haben.");
            return;
        }
        try {
            await addShoppingList(newList.name, newList.description);
            setNewList({ name: '', description: '' });
            loadLists();
        } catch (error) {
            console.error('Fehler beim Hinzufügen der Einkaufsliste:', error);
            alert("Fehler beim Hinzufügen der Einkaufsliste. Bitte versuchen Sie es erneut.");
        }
    };

    // Einkaufsliste aktualisieren
    const handleUpdateList = async () => {
        if (editList) {
            await updateShoppingList(editList.id, {
                name: editList.name,
                description: editList.description,
            });
            setEditList(null);
            loadLists();
        }
    };

    // Einkaufsliste löschen
    const handleDeleteList = async (id: string) => {
        await deleteShoppingList(id);
        loadLists();
    };

    // Dynamische Such- und Filterfunktion
    const handleSearchOrFilter = async () => {
        if (searchQuery.trim() === '') {
            loadLists();
            return;
        }

        // Prüfen, ob es sich um einen Artikelnamen handelt
        const dataByItem = await filterShoppingListsByItem(searchQuery.trim());
        if (dataByItem.length > 0) {
            setLists(dataByItem);
            return;
        }

        // Wenn keine Artikel gefunden wurden, Suche nach Name oder Beschreibung
        const dataByNameOrDescription = await searchShoppingLists(searchQuery.trim());
        setLists(dataByNameOrDescription);
    };

    // Zurücksetzen zur ursprünglichen Liste
    const handleResetLists = () => {
        setSearchQuery(''); // Suchfeld leeren
        loadLists(); // Alle Listen neu laden
    };

    return (
        <div className="shopping">
            <h1>Meine Einkaufslisten</h1>

            {/* Suchfeld für dynamische Suche und Filterung */}
            <div className="form-group">
                <input
                    type="text"
                    placeholder="Suche nach Name, Beschreibung der Einnkauflist oder name der Artikel"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="form-control"
                />
                <button onClick={handleSearchOrFilter} className="btn btn-info">
                    Suchen/Filtern
                </button>
                <button onClick={handleResetLists} className="btn btn-secondary">
                    Zurücksetzen
                </button>
            </div>

            {/* Neue Einkaufsliste hinzufügen */}
            <div className="form-group">
                <input
                    type="text"
                    placeholder="Name der Liste"
                    value={newList.name}
                    onChange={(e) => setNewList({ ...newList, name: e.target.value })}
                    className="form-control"
                />
                <input
                    type="text"
                    placeholder="Beschreibung"
                    value={newList.description}
                    onChange={(e) =>
                        setNewList({ ...newList, description: e.target.value })
                    }
                    className="form-control"
                />
                <button onClick={handleAddList} className="btn btn-success">
                    Hinzufügen
                </button>
            </div>

            {/* Einkaufslisten anzeigen */}
            {lists.map((list) => (
                <div key={list.id} className="shopping-list">
                    {editList && editList.id === list.id ? (
                        <div className="form-group">
                            <input
                                type="text"
                                value={editList.name}
                                onChange={(e) =>
                                    setEditList({ ...editList, name: e.target.value })
                                }
                                className="form-control"
                            />
                            <input
                                type="text"
                                value={editList.description}
                                onChange={(e) =>
                                    setEditList({ ...editList, description: e.target.value })
                                }
                                className="form-control"
                            />
                            <button onClick={handleUpdateList} className="btn btn-primary">
                                Speichern
                            </button>
                            <button
                                onClick={() => setEditList(null)}
                                className="btn btn-secondary"
                            >
                                Abbrechen
                            </button>
                        </div>
                    ) : (
                        <>
                            <h2>{list.name}</h2>
                            <p>{list.description}</p>
                            <Link to={`/list/${list.id}`}>Details ansehen</Link>
                            <div className="action-buttons">
                                <button
                                    className="btn btn-warning"
                                    onClick={() => setEditList(list)}
                                >
                                    Bearbeiten
                                </button>
                                <button
                                    className="btn btn-danger"
                                    onClick={() => handleDeleteList(list.id)}
                                >
                                    Löschen
                                </button>
                            </div>
                        </>
                    )}
                </div>
            ))}
        </div>
    );
};

export default ShoppingListPage;

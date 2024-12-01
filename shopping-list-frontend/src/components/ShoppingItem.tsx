import React, { useState } from 'react';
import { Item } from '../models/list';
import './ShoppingListPage.css'; // Import der CSS-Datei

interface ShoppingItemProps {
    item: Item;

    onUpdate: (updatedData: Partial<Item>) => void;
    onDelete: () => void;
}

const ShoppingItem: React.FC<ShoppingItemProps> = ({ item, onUpdate, onDelete }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editItem, setEditItem] = useState<Item>(item);

    const handleSave = () => {
        onUpdate(editItem);
        setIsEditing(false);
    };



    return (
        <div className="shopping-item">
            {isEditing ? (
                <div>
                    <input
                        type="text"
                        value={editItem.name}
                        onChange={(e) => setEditItem({ ...editItem, name: e.target.value })}
                        className="form-control"
                    />
                    <input
                        type="text"
                        value={editItem.description}
                        onChange={(e) =>
                            setEditItem({ ...editItem, description: e.target.value })
                        }
                        className="form-control"
                    />
                    <input
                        type="number"
                        value={editItem.quantity}
                        onChange={(e) =>
                            setEditItem({
                                ...editItem,
                                quantity: parseInt(e.target.value, 10),
                            })
                        }
                        className="form-control"
                    />
                    <select
                        value={editItem.priority}
                        onChange={(e) =>
                            setEditItem({
                                ...editItem,
                                priority: e.target.value as Item['priority'],
                            })
                        }
                        className="form-select"
                    >
                        <option value="hoch">Hoch</option>
                        <option value="mittel">Mittel</option>
                        <option value="niedrig">Niedrig</option>
                    </select>
                    <button onClick={handleSave} className="btn btn-success">
                        Speichern
                    </button>
                    <button onClick={() => setIsEditing(false)} className="btn btn-secondary">
                        Abbrechen
                    </button>
                </div>
            ) : (
                <div>
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    <p>Menge: {item.quantity}</p>
                    <p>Priorität: {item.priority}</p>
                    <button onClick={() => setIsEditing(true)} className="btn btn-warning">
                        Bearbeiten
                    </button>
                    <button onClick={onDelete} className="btn btn-danger">
                        Löschen
                    </button>



                </div>
            )}
        </div>
    );
};

export default ShoppingItem;

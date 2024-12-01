import React from 'react';
import { ShoppingList as ShoppingListType } from '../models/list';

interface ShoppingListProps {
    list: ShoppingListType;
}

const ShoppingList: React.FC<ShoppingListProps> = ({ list }) => {
    return (
        <div>
            <h2>{list.name}</h2>
            <p>{list.description}</p>
            <p>{list.items.length} Artikel</p>
        </div>
    );
};

export default ShoppingList;

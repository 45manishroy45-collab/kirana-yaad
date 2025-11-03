import React from 'react';
import { Item } from '../types';
import { EditIcon, DeleteIcon } from './icons';

interface ItemListProps {
  items: Item[];
  onUpdate: (item: Item) => void;
  onDelete: (id: string) => void;
  onEdit: (item: Item) => void;
}

const ItemRow: React.FC<{ item: Item; onUpdate: (item: Item) => void; onDelete: (id: string) => void; onEdit: (item: Item) => void; }> = ({ item, onUpdate, onDelete, onEdit }) => {
  const itemTotal = (item.estPrice || 0) * item.qty;
  return (
    <tr className={`border-b border-gray-100 transition-colors hover:bg-gray-50 ${item.bought ? 'bg-green-50' : ''}`}>
        <td className="p-3">
            <input 
              type="checkbox" 
              checked={item.bought} 
              onChange={(e) => onUpdate({ ...item, bought: e.target.checked })}
              className="w-5 h-5 accent-green-500 cursor-pointer"
            />
        </td>
        <td className={`p-3 font-semibold text-gray-800 transition-opacity ${item.bought ? 'line-through opacity-50' : ''}`}>
            {item.name}
        </td>
        <td className={`p-3 text-gray-600 transition-opacity ${item.bought ? 'line-through opacity-50' : ''}`}>
            {item.qty} {item.unit}
        </td>
        <td className={`p-3 text-gray-600 transition-opacity ${item.bought ? 'line-through opacity-50' : ''}`}>
            ₹{(item.estPrice || 0).toFixed(2)}
        </td>
        <td className={`p-3 font-semibold text-gray-800 transition-opacity ${item.bought ? 'line-through opacity-50' : ''}`}>
            ₹{itemTotal.toFixed(2)}
        </td>
        <td className="p-3 text-right">
          <div className="flex items-center justify-end gap-2">
            <button onClick={() => onEdit(item)} className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-100 rounded-md transition-colors"><EditIcon /></button>
            <button onClick={() => {if(window.confirm(`Are you sure you want to remove "${item.name}"?`)) onDelete(item.id)}} className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-100 rounded-md transition-colors"><DeleteIcon /></button>
          </div>
        </td>
    </tr>
  );
};

const ItemList: React.FC<ItemListProps> = ({ items, onUpdate, onDelete, onEdit }) => {
  const estimatedTotal = items.reduce((sum, item) => sum + (item.estPrice || 0) * item.qty, 0);

  if (items.length === 0) {
    return <div className="text-center text-gray-500 p-8 bg-gray-50 rounded-lg">🛍 Your grocery list is empty. Start adding items!</div>;
  }

  return (
    <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
            <thead className="text-xs text-gray-500 uppercase bg-gray-50">
                <tr>
                    <th className="p-3 w-10"></th>
                    <th className="p-3">Item Name</th>
                    <th className="p-3">Quantity</th>
                    <th className="p-3">Price</th>
                    <th className="p-3">Total</th>
                    <th className="p-3 text-right">Actions</th>
                </tr>
            </thead>
            <tbody>
                {items.map(item => (
                    <ItemRow key={item.id} item={item} onUpdate={onUpdate} onDelete={onDelete} onEdit={onEdit} />
                ))}
            </tbody>
        </table>
        <div className="mt-4 pt-3 border-t flex justify-end items-center gap-4 font-semibold">
            <span className="text-gray-600">Total Items: <span className="text-gray-800">{items.length}</span></span>
            <span className="text-gray-600">Estimated Total: <span className="text-lg text-gray-900">₹{estimatedTotal.toFixed(2)}</span></span>
        </div>
    </div>
  );
};

export default ItemList;

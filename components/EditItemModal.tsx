import React, { useState, useEffect } from 'react';
import { Item } from '../types';

interface EditItemModalProps {
  item: Item;
  onUpdate: (item: Item) => void;
  onClose: () => void;
}

const unitOptions = ['pcs', 'kg', 'g', 'L', 'ml', 'packet'];

const EditItemModal: React.FC<EditItemModalProps> = ({ item, onUpdate, onClose }) => {
  const [name, setName] = useState(item.name);
  const [qty, setQty] = useState(String(item.qty));
  const [unit, setUnit] = useState(item.unit || 'pcs');
  const [price, setPrice] = useState(String(item.estPrice || ''));

  useEffect(() => {
    setName(item.name);
    setQty(String(item.qty));
    setUnit(item.unit || 'pcs');
    setPrice(String(item.estPrice || ''));
  }, [item]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      alert('Item name cannot be empty.');
      return;
    }
    onUpdate({
      ...item,
      name: name.trim(),
      qty: parseFloat(qty) || 1,
      unit,
      estPrice: parseFloat(price) || 0,
    });
    alert('✅ Changes saved successfully!');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 animate-fade-in">
      <div className="bg-white rounded-xl p-6 shadow-2xl w-full max-w-md">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Edit Grocery Item</h2>
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label htmlFor="editItemName" className="block text-sm font-medium text-gray-700">Item Name</label>
            <input type="text" id="editItemName" value={name} onChange={e => setName(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="editPrice" className="block text-sm font-medium text-gray-700">Price (₹)</label>
              <input type="number" id="editPrice" value={price} onChange={e => setPrice(e.target.value)} step="0.01" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500" />
            </div>
            <div>
              <label htmlFor="editQuantity" className="block text-sm font-medium text-gray-700">Quantity</label>
              <input type="number" id="editQuantity" value={qty} onChange={e => setQty(e.target.value)} step="any" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500" />
            </div>
          </div>
          <div>
            <label htmlFor="editUnit" className="block text-sm font-medium text-gray-700">Unit Type</label>
            <select id="editUnit" value={unit} onChange={e => setUnit(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500">
              {unitOptions.map(u => <option key={u} value={u}>{u.charAt(0).toUpperCase() + u.slice(1)}</option>)}
            </select>
          </div>
          <div className="flex items-center gap-3 pt-2">
            <button type="submit" className="flex-1 px-4 py-2.5 rounded-lg font-semibold bg-green-600 text-white hover:bg-green-700">Save Changes</button>
            <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 rounded-lg font-semibold bg-gray-200 text-gray-700 hover:bg-gray-300">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditItemModal;

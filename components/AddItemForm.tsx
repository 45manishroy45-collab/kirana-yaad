import React, { useState } from 'react';
import { PlusIcon } from './icons';

interface AddItemFormProps {
  onAddItem: (item: { name: string; qty: number; unit: string; price: number }) => void;
}

const unitOptions = ['pcs', 'kg', 'g', 'L', 'ml', 'packet'];

const AddItemForm: React.FC<AddItemFormProps> = ({ onAddItem }) => {
  const [name, setName] = useState('');
  const [qty, setQty] = useState('1');
  const [unit, setUnit] = useState('pcs');
  const [price, setPrice] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const clearForm = () => {
    setName('');
    setQty('1');
    setUnit('pcs');
    setPrice('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      alert('Item name cannot be empty.');
      return;
    }
    setIsAdding(true);
    // Simulate network request for better UX
    setTimeout(() => {
      onAddItem({
        name: name.trim(),
        qty: parseFloat(qty) || 1,
        unit,
        price: parseFloat(price) || 0,
      });
      clearForm();
      setIsAdding(false);
      alert('✅ Item added successfully to your grocery list!');
    }, 500);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="itemName" className="block text-sm font-medium text-gray-700">Item Name</label>
          <input type="text" id="itemName" value={name} onChange={e => setName(e.target.value)} placeholder="e.g., Rice, Milk, Sugar" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500" />
        </div>
        <div>
          <label htmlFor="price" className="block text-sm font-medium text-gray-700">Price (₹)</label>
          <input type="number" id="price" value={price} onChange={e => setPrice(e.target.value)} placeholder="e.g., 50, 120.75" step="0.01" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500" />
        </div>
        <div>
          <label htmlFor="quantity" className="block text-sm font-medium text-gray-700">Quantity</label>
          <input type="number" id="quantity" value={qty} onChange={e => setQty(e.target.value)} placeholder="e.g., 1, 2.5, 500" step="any" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500" />
        </div>
        <div>
          <label htmlFor="unit" className="block text-sm font-medium text-gray-700">Unit Type</label>
          <select id="unit" value={unit} onChange={e => setUnit(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500">
            {unitOptions.map(u => <option key={u} value={u}>{u.charAt(0).toUpperCase() + u.slice(1)}</option>)}
          </select>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button type="submit" disabled={isAdding} className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-semibold bg-green-600 text-white hover:bg-green-700 transition-colors disabled:bg-green-300 disabled:cursor-wait">
          <PlusIcon /> {isAdding ? 'Adding item...' : 'Add to List'}
        </button>
        <button type="button" onClick={clearForm} className="px-4 py-2.5 rounded-lg font-semibold bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors">
          Clear Fields
        </button>
      </div>
    </form>
  );
};

export default AddItemForm;

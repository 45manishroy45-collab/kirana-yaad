import React, { useState } from 'react';
import { Item, Shop } from '../types';

interface OrderPanelProps {
  shop: Shop;
  items: Item[];
  onClose: () => void;
  onConfirmOrder: (isPaid: boolean) => void;
}

const OrderPanel: React.FC<OrderPanelProps> = ({ shop, items, onClose, onConfirmOrder }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  
  const total = items.reduce((sum, i) => sum + (Number(i.estPrice) || 0) * (i.qty || 1), 0);
  
  const handlePay = () => {
    setIsProcessing(true);
    setTimeout(() => {
      onConfirmOrder(true);
      setIsProcessing(false);
    }, 1200);
  };
  
  const handleSave = () => {
    onConfirmOrder(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl p-5 shadow-2xl w-full max-w-md animate-fade-in-up">
        <div className="flex justify-between items-center pb-3 border-b border-gray-200">
          <h2 className="font-bold text-lg text-gray-800">Order Confirmation</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700">&times;</button>
        </div>

        <div className="mt-4">
          <div className="text-sm text-gray-500">Shop: <span className="font-semibold text-gray-700">{shop.name}</span></div>
          <div className="text-sm text-gray-500 mt-2">Items:</div>
          <ul className="list-disc list-inside text-sm text-gray-700 mt-1 max-h-40 overflow-y-auto bg-gray-50 p-2 rounded-md">
            {items.map(item => (
              <li key={item.id}>{item.name} x{item.qty}{item.unit ? ` ${item.unit}` : ''} — ₹{item.estPrice || '—'}</li>
            ))}
          </ul>

          <div className="flex justify-between items-center mt-4 pt-3 border-t border-gray-200">
            <div className="text-gray-500">Estimated Total</div>
            <div className="font-extrabold text-xl text-gray-800">₹{total}</div>
          </div>
        </div>

        <div className="flex gap-3 mt-5">
          <button 
            onClick={handlePay}
            disabled={isProcessing}
            className="flex-1 px-4 py-2.5 rounded-lg font-semibold bg-[#2ea44f] text-white hover:bg-green-600 transition-colors disabled:bg-green-300 disabled:cursor-wait"
          >
            {isProcessing ? 'Processing...' : 'Pay (Mock)'}
          </button>
          <button onClick={handleSave} className="flex-1 px-4 py-2.5 rounded-lg font-semibold bg-gray-200 text-gray-600 hover:bg-gray-300 transition-colors">
            Save Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderPanel;

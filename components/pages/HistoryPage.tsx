import React, { useState } from 'react';
import { Order } from '../../types';

interface OrderDashboardPageProps {
  orders: Order[];
  onClearOrders: () => void;
}

const OrderDashboardPage: React.FC<OrderDashboardPageProps> = ({ orders, onClearOrders }) => {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  if (selectedOrder) {
    // Detail view
    return (
      <div className="animate-fade-in-up">
        <button onClick={() => setSelectedOrder(null)} className="text-green-600 font-semibold mb-4">
          &larr; Back to Orders
        </button>
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-xl font-bold text-gray-800">Order Details</h2>
              <p className="text-sm text-gray-500 font-mono">{selectedOrder.id}</p>
            </div>
            <div className={`text-xs font-bold px-2 py-1 rounded-md capitalize ${selectedOrder.paid ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
              {selectedOrder.paid ? 'Paid' : 'Saved'}
            </div>
          </div>
          <div className="mt-4 text-sm space-y-1">
            <p><span className="font-semibold text-gray-600">Date:</span> {new Date(selectedOrder.date).toLocaleString()}</p>
            <p><span className="font-semibold text-gray-600">Shop:</span> {selectedOrder.shop.name}</p>
          </div>
          <div className="mt-4">
            <h3 className="font-semibold text-gray-700 mb-2">Items</h3>
            <ul className="space-y-2">
              {selectedOrder.items.map(item => (
                <li key={item.id} className="flex justify-between items-center bg-gray-50 p-2 rounded-md">
                  <span>{item.name} <span className="text-gray-500">x{item.qty}{item.unit ? ` ${item.unit}` : ''}</span></span>
                  <span className="font-semibold text-gray-700">₹{((item.estPrice || 0) * item.qty).toFixed(2)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-4 pt-3 border-t text-right">
            <p className="text-gray-600">Total Amount</p>
            <p className="text-2xl font-bold text-gray-800">₹{selectedOrder.total.toFixed(2)}</p>
          </div>
        </div>
      </div>
    );
  }

  // List view
  return (
    <div className="animate-fade-in-up space-y-4">
        <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-800">Order Dashboard</h1>
            {orders.length > 0 && (
                <button onClick={onClearOrders} className="text-sm font-semibold text-red-500 hover:text-red-700">Clear All</button>
            )}
        </div>
        <p className="text-sm text-gray-600 -mt-2">All your saved orders appear here.</p>

        {orders.length === 0 ? (
            <div className="text-center text-gray-500 p-8 bg-white rounded-xl shadow-lg">
                <p>You have no saved orders yet.</p>
            </div>
        ) : (
            orders.map(order => (
                <div key={order.id} className="bg-white rounded-xl p-4 shadow-lg flex justify-between items-center">
                    <div>
                        <p className="font-bold text-gray-800 font-mono text-sm">{order.id}</p>
                        <p className="text-xs text-gray-500">{new Date(order.date).toLocaleDateString()}</p>
                        <p className="mt-2 text-sm text-gray-700">{order.items.length} Items • <span className="font-bold">₹{order.total.toFixed(2)}</span></p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                         <div className={`text-xs font-bold px-2 py-1 rounded-md capitalize ${order.paid ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                            {order.paid ? 'Paid' : 'Saved'}
                         </div>
                        <button onClick={() => setSelectedOrder(order)} className="px-4 py-2 text-sm rounded-lg font-semibold bg-green-600 text-white hover:bg-green-700">View Order</button>
                    </div>
                </div>
            ))
        )}
    </div>
  );
};

export default OrderDashboardPage;
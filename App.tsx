
import React, { useState, useEffect } from 'react';
import AuthPage from './components/AuthPage';
import Dashboard from './components/Dashboard';
// Fix: Import Item, Shop, and Order types
import { User, Item, Shop, Order } from './types';
import * as authService from './services/authService';

// Fix: Add mock data for shops to be managed by the App component
const MOCK_SHOPS: Shop[] = [
  { id: 1, name: 'Gupta General Store', category: 'Kirana', distance: 0.8, isOpen: true, items: ['Sugar', 'Bread', 'Milk'] },
  { id: 2, name: 'Modern Bazaar', category: 'Supermarket', distance: 1.5, isOpen: true, items: ['Onion', 'Atta', 'Paneer'] },
  { id: 3, name: '24/7 Store', category: 'Convenience', distance: 2.1, isOpen: false, items: ['Snacks', 'Drinks'] },
  { id: 4, name: 'Fresh Vegetables', category: 'Vegetable Stall', distance: 0.5, isOpen: true, items: ['Tomato', 'Potato'] },
];

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Fix: Add state for items, shops, and orders to be managed by the App component
  const [items, setItems] = useState<Item[]>([]);
  const [shops, setShops] = useState<Shop[]>(MOCK_SHOPS);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const user = authService.getCurrentUser();
    setCurrentUser(user);
    setIsLoading(false);
  }, []);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    // Fix: Reset state on new login for a clean slate
    setItems([]);
    setOrders([]);
  };

  const handleSignUp = (user: User) => {
    setCurrentUser(user);
    alert('✅ Welcome! Your account has been created.');
  };

  const handleLogout = () => {
    authService.logout();
    setCurrentUser(null);
  };
  
  const handleUpdateProfile = async (user: User) => {
    const updatedUser = await authService.updateUserProfile(user);
    setCurrentUser(updatedUser);
  };
  
  // Fix: Implement handlers required by DashboardProps
  const handleAddItems = (newItems: { name: string; qty: number; unit?: string; price?: number }[]) => {
    const itemsToAdd: Item[] = newItems.map(item => ({
      id: `item-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      ...item,
      estPrice: item.price,
      bought: false,
    }));
    setItems(prevItems => [...prevItems, ...itemsToAdd]);
  };

  const handleUpdateItem = (updatedItem: Item) => {
    setItems(prevItems => prevItems.map(item => (item.id === updatedItem.id ? updatedItem : item)));
  };

  const handleDeleteItem = (id: string) => {
    setItems(prevItems => prevItems.filter(item => item.id !== id));
  };
  
  const createOrderFromCurrentItems = (shop: Shop | null, isPaid: boolean): Order => {
    const itemsToOrder = items.filter(i => !i.bought);
    return {
      id: `order-${Date.now()}`,
      shop: shop || { id: 0, name: 'Unspecified Store', category: 'General', isOpen: false, items: [] },
      items: itemsToOrder,
      total: itemsToOrder.reduce((sum, i) => sum + (Number(i.estPrice) || 0) * (i.qty || 1), 0),
      date: new Date().toISOString(),
      paid: isPaid,
    };
  };

  const handleSaveOrderDirectly = async (): Promise<string | null> => {
    const newOrder = createOrderFromCurrentItems(null, false);
    setOrders(prevOrders => [newOrder, ...prevOrders]);
    setItems([]);
    return newOrder.id;
  };

  const handleConfirmOrder = (shop: Shop, isPaid: boolean) => {
    const newOrder = createOrderFromCurrentItems(shop, isPaid);
    setOrders(prevOrders => [newOrder, ...prevOrders]);
    setItems([]);
  };
  
  const handleClearOrders = () => {
    if (window.confirm("Are you sure you want to clear all order history? This cannot be undone.")) {
      setOrders([]);
    }
  };

  const handleGetLocation = async (): Promise<{ lat: number, lng: number }> => {
    // Mock location fetching for demo purposes
    return new Promise(resolve => setTimeout(() => resolve({ lat: 28.6139, lng: 77.2090 }), 500));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      {currentUser ? (
        <Dashboard 
          currentUser={currentUser}
          onUpdateProfile={handleUpdateProfile}
          onLogout={handleLogout}
          // Fix: Pass all required props to Dashboard
          items={items}
          shops={shops}
          orders={orders}
          onAddItems={handleAddItems}
          onUpdateItem={handleUpdateItem}
          onDeleteItem={handleDeleteItem}
          onSaveOrderDirectly={handleSaveOrderDirectly}
          onConfirmOrder={handleConfirmOrder}
          onClearOrders={handleClearOrders}
          onGetLocation={handleGetLocation}
        />
      ) : (
        <AuthPage onLogin={handleLogin} onSignUp={handleSignUp} />
      )}
    </div>
  );
};

export default App;

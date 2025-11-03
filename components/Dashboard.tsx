
import React, { useState } from 'react';
import Home from './pages/Home';
import OrderDashboardPage from './pages/HistoryPage';
import Profile from './pages/Profile';
import { HomeIcon, HistoryIcon, UserIcon } from './icons';
import { User, Order, Item, Shop } from '../types';

interface DashboardProps {
  currentUser: User;
  orders: Order[];
  items: Item[];
  shops: Shop[];
  onUpdateProfile: (user: User) => void;
  onLogout: () => void;
  onSaveOrderDirectly: () => Promise<string | null>;
  onConfirmOrder: (shop: Shop, isPaid: boolean) => void;
  onClearOrders: () => void;
  onAddItems: (newItems: { name: string; qty: number; unit?: string; price?: number }[]) => void;
  onUpdateItem: (updatedItem: Item) => void;
  onDeleteItem: (id: string) => void;
  onGetLocation: () => Promise<{ lat: number; lng: number }>;
}

type Page = 'home' | 'orders' | 'profile';

const Dashboard: React.FC<DashboardProps> = (props) => {
  const [activePage, setActivePage] = useState<Page>('home');
  const [orderingShop, setOrderingShop] = useState<Shop | null>(null);

  const handleOrderFromShop = (shopId: number) => {
    if (props.items.filter(i => !i.bought).length === 0) {
      alert("Your list is empty! Add items before placing an order.");
      return;
    }
    const shopToOrderFrom = props.shops.find(s => s.id === shopId);
    if (shopToOrderFrom) {
      setOrderingShop(shopToOrderFrom);
    } else {
      console.error(`Shop with ID ${shopId} not found.`);
      alert("Sorry, there was an error selecting that shop.");
    }
  };
  
  const handleConfirmOrderWithShop = (isPaid: boolean) => {
    if (orderingShop) {
      props.onConfirmOrder(orderingShop, isPaid);
    }
    setOrderingShop(null);
  };

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <Home 
                 currentUser={props.currentUser}
                 items={props.items}
                 shops={props.shops}
                 onAddItems={props.onAddItems}
                 onUpdateItem={props.onUpdateItem}
                 onDeleteItem={props.onDeleteItem}
                 onGetLocation={props.onGetLocation}
                 onOrderFromShop={handleOrderFromShop}
                 onSaveOrderDirectly={props.onSaveOrderDirectly}
                 onNavigateToProfile={() => setActivePage('profile')}
                 orderingShop={orderingShop}
                 onCloseOrderPanel={() => setOrderingShop(null)}
                 onConfirmOrderWithShop={handleConfirmOrderWithShop}
               />;
      case 'orders':
        return <OrderDashboardPage orders={props.orders} onClearOrders={props.onClearOrders} />;
      case 'profile':
        return <Profile currentUser={props.currentUser} onUpdateProfile={props.onUpdateProfile} onLogout={props.onLogout} />;
      default:
        return <Home 
                 currentUser={props.currentUser}
                 items={props.items}
                 shops={props.shops}
                 onAddItems={props.onAddItems}
                 onUpdateItem={props.onUpdateItem}
                 onDeleteItem={props.onDeleteItem}
                 onGetLocation={props.onGetLocation}
                 onOrderFromShop={handleOrderFromShop}
                 onSaveOrderDirectly={props.onSaveOrderDirectly}
                 onNavigateToProfile={() => setActivePage('profile')}
                 orderingShop={orderingShop}
                 onCloseOrderPanel={() => setOrderingShop(null)}
                 onConfirmOrderWithShop={handleConfirmOrderWithShop}
               />;
    }
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: <HomeIcon className="w-7 h-7 md:w-8 md:h-8" /> },
    { id: 'orders', label: 'Orders', icon: <HistoryIcon className="w-7 h-7 md:w-8 md:h-8" /> },
    { id: 'profile', label: 'Profile', icon: <UserIcon className="w-7 h-7 md:w-8 md:h-8" /> },
  ];

  return (
    <div className="pb-20"> {/* Padding at bottom to avoid content being hidden by nav bar */}
      <main className="p-4 max-w-3xl mx-auto">
        {renderPage()}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-upper flex justify-around z-40">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => setActivePage(item.id as Page)}
            className={`flex flex-col items-center justify-center w-full py-2 text-sm transition-colors duration-200 group ${
              activePage === item.id ? 'text-green-600 font-semibold' : 'text-gray-500 hover:text-green-500'
            }`}
          >
            <div className={`transition-transform duration-200 group-hover:scale-110 ${activePage === item.id ? '[filter:drop-shadow(0_0_4px_rgba(46,164,79,0.5))]' : ''}`}>
              {item.icon}
            </div>
            <span className="mt-1">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default Dashboard;

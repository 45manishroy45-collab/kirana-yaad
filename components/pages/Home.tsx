import React, { useState } from 'react';
import ItemList from '../ItemList';
import ShopsCard from '../ShopsCard';
import OrderPanel from '../OrderPanel';
import AddItemForm from '../AddItemForm';
import EditItemModal from '../EditItemModal';
import AdBanner from '../AdBanner';
import { Item, Shop, User } from '../../types';
import { SaveIcon } from '../icons';

interface HomeProps {
  currentUser: User;
  items: Item[];
  shops: Shop[];
  orderingShop: Shop | null;
  onAddItems: (newItems: { name: string; qty: number; unit?: string, price?: number }[]) => void;
  onUpdateItem: (updatedItem: Item) => void;
  onDeleteItem: (id: string) => void;
  onGetLocation: () => Promise<{ lat: number, lng: number }>;
  onOrderFromShop: (shopId: number) => void;
  onCloseOrderPanel: () => void;
  onConfirmOrderWithShop: (isPaid: boolean) => void;
  onSaveOrderDirectly: () => Promise<string | null>;
  onNavigateToProfile: () => void;
}

const Home: React.FC<HomeProps> = (props) => {
  const [isSaving, setIsSaving] = useState(false);
  const [savedOrderId, setSavedOrderId] = useState<string | null>(null);
  const [editingItem, setEditingItem] = useState<Item | null>(null);

  const handleSaveOrder = async () => {
    if (props.items.length === 0) {
      alert("Your list is empty. Add items before saving.");
      return;
    }
    setIsSaving(true);
    const orderId = await props.onSaveOrderDirectly();
    setIsSaving(false);
    if (orderId) {
      setSavedOrderId(orderId);
    } else {
      alert("❌ Something went wrong. Please try again.");
    }
  };

  const handleAddItem = (newItem: { name: string; qty: number; unit: string; price: number }) => {
    // Wrap single item in an array to match the expected type of onAddItems
    props.onAddItems([{ ...newItem, price: newItem.price }]);
  };

  return (
    <div className="space-y-4 animate-fade-in-up">
      <header className="flex items-center justify-between">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#2ea44f] to-[#ff8a00] flex items-center justify-center text-white font-bold text-base shadow-md">
          KY
        </div>
        <button 
          onClick={props.onNavigateToProfile} 
          className="focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 rounded-full"
          aria-label="Open Profile"
        >
          <img
            src={props.currentUser.profilePhoto || `https://api.dicebear.com/8.x/initials/svg?seed=${props.currentUser.displayName || props.currentUser.email}`}
            alt="User profile"
            className="w-9 h-9 rounded-full border-2 border-gray-300 hover:opacity-90 transition-opacity object-cover"
          />
        </button>
      </header>
      
      <div className="bg-white rounded-xl p-4 sm:p-6 shadow-lg">
        <strong className="text-gray-800 block mb-2 text-lg">Add New Item</strong>
        <p className="text-sm text-gray-500 mb-4">Manage your grocery items easily. Add new items, set their quantity, unit type, and price — all in one place.</p>
        <AddItemForm onAddItem={handleAddItem} />
      </div>
      
      <div className="bg-white rounded-xl p-4 sm:p-6 shadow-lg">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 mb-3">
            <strong className="text-gray-800 text-lg">Your Grocery List</strong>
            <button
              onClick={handleSaveOrder}
              disabled={isSaving || props.items.length === 0}
              className="flex items-center gap-2 px-4 py-2 rounded-lg font-semibold bg-blue-500 text-white hover:bg-blue-600 transition-colors disabled:bg-blue-300 disabled:cursor-not-allowed self-start sm:self-center"
            >
              <SaveIcon /> {isSaving ? 'Saving...' : 'Save Order'}
            </button>
        </div>
        <ItemList 
          items={props.items} 
          onUpdate={props.onUpdateItem} 
          onDelete={props.onDeleteItem}
          onEdit={(item) => setEditingItem(item)}
        />
      </div>
      
      <ShopsCard shops={props.shops} onGetLocation={props.onGetLocation} onOrder={props.onOrderFromShop} />
      
      <AdBanner />

      {props.orderingShop && (
        <OrderPanel
          shop={props.orderingShop}
          items={props.items.filter(i => !i.bought)}
          onClose={props.onCloseOrderPanel}
          onConfirmOrder={props.onConfirmOrderWithShop}
        />
      )}

      {savedOrderId && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-xl p-6 shadow-2xl w-full max-w-sm text-center animate-fade-in-up">
                  <div className="text-5xl mb-3">✅</div>
                  <h3 className="font-bold text-lg text-gray-800">Order Saved Successfully!</h3>
                  <p className="text-gray-600 my-2">Your Order ID: <span className="font-mono font-semibold bg-gray-100 p-1 rounded-md">{savedOrderId}</span></p>
                  <p className="text-sm text-gray-500">You can view this order in your Order Dashboard.</p>
                  <button onClick={() => setSavedOrderId(null)} className="mt-4 w-full px-6 py-2 rounded-lg font-semibold bg-green-600 text-white hover:bg-green-700">OK</button>
              </div>
          </div>
      )}

      {editingItem && (
        <EditItemModal
          item={editingItem}
          onUpdate={props.onUpdateItem}
          onClose={() => setEditingItem(null)}
        />
      )}
    </div>
  );
};

export default Home;
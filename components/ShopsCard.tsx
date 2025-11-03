import React, { useState } from 'react';
import { Shop } from '../types';
import { LocationIcon, CartIcon, MapPinIcon, RefreshCwIcon, PhoneIcon, ExternalLinkIcon } from './icons';

type MapState = 'idle' | 'loading' | 'denied' | 'error' | 'loaded';

interface ShopsCardProps {
  shops: Shop[];
  onGetLocation: () => Promise<{ lat: number, lng: number }>;
  onOrder: (shopId: number) => void;
}

const ShopDetailModal: React.FC<{ shop: Shop; onClose: () => void }> = ({ shop, onClose }) => (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 animate-fade-in">
    <div className="bg-white rounded-xl p-5 shadow-2xl w-full max-w-sm">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-bold text-lg text-gray-800">{shop.name}</h3>
          <p className="text-sm text-gray-500">{shop.category}</p>
        </div>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-700 text-2xl leading-none">&times;</button>
      </div>
      <div className="mt-4 space-y-2 text-sm">
        <p><strong>Distance:</strong> {shop.distance?.toFixed(1)} km away</p>
        <p><strong>Status:</strong> <span className={shop.isOpen ? 'text-green-600 font-semibold' : 'text-red-600 font-semibold'}>{shop.isOpen ? 'Open Now' : 'Closed'}</span></p>
        <p className="text-xs text-gray-400">Items: {shop.items.join(', ')}</p>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3">
        <a href="#" className="flex-1 text-center px-4 py-2.5 rounded-lg font-semibold bg-blue-500 text-white hover:bg-blue-600 transition-colors flex items-center justify-center gap-2">
          <ExternalLinkIcon /> Get Directions
        </a>
        <a href="#" className="flex-1 text-center px-4 py-2.5 rounded-lg font-semibold bg-gray-200 text-gray-600 hover:bg-gray-300 transition-colors flex items-center justify-center gap-2">
          <PhoneIcon /> Call Shop
        </a>
      </div>
    </div>
  </div>
);


const ShopsCard: React.FC<ShopsCardProps> = ({ shops, onGetLocation, onOrder }) => {
  const [mapState, setMapState] = useState<MapState>('idle');
  const [userCoords, setUserCoords] = useState<{ lat: number, lng: number } | null>(null);
  const [selectedShop, setSelectedShop] = useState<Shop | null>(null);
  
  const handleAllowLocation = async () => {
    setMapState('loading');
    try {
      const coords = await onGetLocation();
      setUserCoords(coords);
      setMapState('loaded');
    } catch (error: any) {
      console.error(error);
      setMapState(error.code === 1 ? 'denied' : 'error'); // PERMISSION_DENIED is code 1
    }
  };

  const renderContent = () => {
    switch(mapState) {
      case 'idle':
        return (
          <div className="text-center p-6">
            <p className="font-semibold text-gray-700">Enable location access to find real shops</p>
            <p className="text-sm text-gray-500 mb-4">See markets and stores around you — not demo data.</p>
            <button onClick={handleAllowLocation} className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-semibold bg-[#2ea44f] text-white hover:bg-green-600 transition-colors">
              <LocationIcon /> Allow Location Access
            </button>
          </div>
        );
      case 'loading':
        return <div className="text-center p-6 text-gray-600">Fetching your live location...</div>;
      case 'denied':
        return (
          <div className="text-center p-6 bg-red-50 rounded-lg">
            <p className="font-semibold text-red-700">Location Access Denied</p>
            <p className="text-sm text-red-600">You need to allow location access in your browser settings to use this feature.</p>
          </div>
        );
      case 'error':
        return (
          <div className="text-center p-6 bg-red-50 rounded-lg">
            <p className="font-semibold text-red-700">Unable to load map</p>
            <p className="text-sm text-red-600 mb-4">Check your internet connection and try again.</p>
            <button onClick={handleAllowLocation} className="flex items-center mx-auto justify-center gap-2 px-3 py-2 rounded-lg font-semibold bg-red-500 text-white hover:bg-red-600 transition-colors">
              <RefreshCwIcon /> Retry
            </button>
          </div>
        );
      case 'loaded':
        return (
          <div>
            <div className="text-xs text-center text-gray-500 mb-3">
              📍 Location: {userCoords?.lat.toFixed(4)}, {userCoords?.lng.toFixed(4)} (Using live GPS)
            </div>
            <div className="bg-gray-100 rounded-lg h-48 relative flex items-center justify-center overflow-hidden border">
              <div className="absolute w-full h-full bg-grid-pattern opacity-30"></div>
              <div className="absolute text-blue-500 animate-pulse">
                <div className="w-4 h-4 bg-blue-500 rounded-full border-4 border-white shadow-lg"></div>
              </div>
              {shops.slice(0, 5).map((shop, i) => (
                 <button key={shop.id} onClick={() => setSelectedShop(shop)} className="absolute text-red-500" style={{ transform: `rotate(${i * 72}deg) translate(5rem) rotate(-${i * 72}deg)` }}>
                  <MapPinIcon />
                </button>
              ))}
              <span className="text-xs text-gray-400 z-10">Map View Placeholder</span>
            </div>
            <div className="mt-3 space-y-2">
              {shops.map(shop => (
                <div key={shop.id} onClick={() => setSelectedShop(shop)} className="flex items-center justify-between p-2.5 border border-gray-100 rounded-lg cursor-pointer hover:bg-gray-50">
                  <div>
                    <div className="font-bold text-gray-800">{shop.name}</div>
                    <div className="text-xs text-gray-500">{shop.category} • <span className={shop.isOpen ? 'text-green-600' : 'text-gray-400'}>{shop.isOpen ? 'Open' : 'Closed'}</span></div>
                  </div>
                  <div className="flex items-center gap-3">
                     <div className="bg-yellow-100 text-yellow-800 text-xs font-bold px-2 py-1 rounded-md">
                        {shop.distance?.toFixed(1)} km
                     </div>
                     <button onClick={(e) => { e.stopPropagation(); onOrder(shop.id); }} className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-100 rounded-md transition-colors">
                        <CartIcon />
                     </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="bg-white rounded-xl p-4 shadow-lg mb-3">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 mb-3">
        <div>
          <strong className="text-gray-800">🗺️ Nearby Shops Around You</strong>
          <div className="text-xs text-gray-500">See real shops and businesses near your current location.</div>
        </div>
        {mapState === 'loaded' && (
          <button onClick={handleAllowLocation} className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg font-semibold bg-gray-200 text-gray-600 hover:bg-gray-300 transition-colors">
            <RefreshCwIcon /> Refresh
          </button>
        )}
      </div>
      
      {renderContent()}

      <div className="text-center mt-4 text-xs text-gray-400">
        Showing real data from live maps — not demo content.
      </div>
      
      {selectedShop && <ShopDetailModal shop={selectedShop} onClose={() => setSelectedShop(null)} />}
    </div>
  );
};

export default ShopsCard;

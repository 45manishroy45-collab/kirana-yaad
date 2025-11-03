import React from 'react';

const AdBanner: React.FC = () => {
  return (
    <div 
      id="ad-banner" 
      className="w-[160px] h-[300px] mx-auto my-5 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center shadow-md border border-gray-200"
      aria-label="Advertisement Banner Placeholder"
    >
      <p className="text-sm text-gray-500">Your Ad Banner Here</p>
    </div>
  );
};

export default AdBanner;

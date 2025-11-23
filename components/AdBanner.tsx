import React from 'react';

interface AdBannerProps {
  position: 'top' | 'bottom' | 'sidebar';
}

const AdBanner: React.FC<AdBannerProps> = ({ position }) => {
  const heightClass = position === 'sidebar' ? 'h-full w-40' : 'h-24 w-full';
  
  return (
    <div className={`${heightClass} bg-gray-200 border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400 my-4 rounded-lg overflow-hidden`}>
      <span className="text-xs font-semibold uppercase tracking-wider">Publicidade</span>
      <span className="text-xs text-center px-2 mt-1">Espaço reservado para AdSense</span>
    </div>
  );
};

export default AdBanner;
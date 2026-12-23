import React from 'react';

const MainLinkCard: React.FC = () => {
  return (
    <div className="mb-8">
      <a 
        href="https://www.vsttractors.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="block rounded-3xl overflow-hidden ring-1 ring-white/25 shadow-[0_20px_48px_-12px_rgb(6_30_14/0.55)] transition-transform duration-300 hover:scale-[1.01] active:scale-[0.99]"
      >
        <div className="relative">
          <img 
            src="/tractor-card.webp" 
            alt="VST Tillers Tractors" 
            width={898}
            height={506}
            className="block w-full h-auto"
          />
          
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/40 to-transparent px-5 pb-4 pt-8">
            <p className="text-white font-semibold text-[15px] min-[360px]:text-[17px]">
              Visit our website
            </p>
          </div>
        </div>
      </a>
    </div>
  );
};

export default MainLinkCard;
import React from 'react';

const MainLinkCard: React.FC = () => {
  return (
    <div className="mb-8 px-4">
      <a 
        href="https://www.vsttractors.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="block rounded-3xl overflow-hidden shadow-lg transition-all duration-200 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
      >
        <div className="relative">
          <img 
            src="/tractor-card.webp" 
            alt="VST Tillers Tractors" 
            width={898}
            height={506}
            className="block w-full h-auto"
          />
          
          <div className="absolute bottom-4 left-4">
            <p className="text-white font-semibold text-base sm:text-lg drop-shadow-lg">
              Visit our website
            </p>
          </div>
        </div>
      </a>
    </div>
  );
};

export default MainLinkCard;
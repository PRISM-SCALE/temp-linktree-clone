import React from 'react';

const MainLinkCard: React.FC = () => {
  return (
    <div className="mb-8 px-4">
      <a 
        href="https://www.vsttractors.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="block bg-white rounded-3xl overflow-hidden shadow-lg transition-all duration-200 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
      >
        <div className="relative">
          <img 
            src="/5d34a715-b0c3-4151-b5a2-7b2863021c65_image.webp" 
            alt="VST Tillers Tractors" 
            className="w-full object-cover"
          />
          
          <div className="absolute bottom-4 left-4">
            <h3 className="text-white font-semibold text-lg drop-shadow-lg">
              Visit our website
            </h3>
          </div>
        </div>
      </a>
    </div>
  );
};

export default MainLinkCard;
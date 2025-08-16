import React from 'react';

const ProfileSection: React.FC = () => {
  return (
    <div className="text-center mb-8">
      <div className="w-24 h-24 bg-white rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg overflow-hidden">
        <img 
          src="/d26717df-3a3f-4b61-a3a6-e5617b5398ed_vst-tillers-tract--600.webp" 
          alt="VST Tillers Tractors Logo" 
          className="w-24 h-24 object-cover"
        />
      </div>
      
      <h1 className="text-2xl font-bold text-white mb-3">
        VST Tillers Tractors
      </h1>
      
      <p className="text-white/90 text-sm leading-relaxed px-4">
        Welcome to VST Tillers Tractors! Tap the card to explore our site & follow our socials below for the latest updates, news & innovations.
      </p>
    </div>
  );
};

export default ProfileSection;
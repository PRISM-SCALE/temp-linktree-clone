import React from "react";

const ProfileSection: React.FC = () => {
  return (
    <div className="text-center mb-8">
      <div className="flex items-center justify-center">
        <img
          src="/headerlogo.webp"
          alt="VST Tillers Tractors Logo"
          className="h-24 w-auto object-contain block"
        />
      </div>

      <h1 className="text-2xl font-bold text-white mb-3">
        VST Tillers Tractors
      </h1>

      <p className="text-white/90 text-sm leading-relaxed px-4">
        Welcome to VST Tillers Tractors! Tap the card to explore our site &
        follow our socials below for the latest updates, news & innovations.
      </p>
    </div>
  );
};

export default ProfileSection;

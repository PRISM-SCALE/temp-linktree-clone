import React from "react";

const ProfileSection: React.FC = () => {
  return (
    <div className="text-center mb-8">
      <div className="flex items-center justify-center">
        <img
          src="https://prismscales3.s3.ap-southeast-1.amazonaws.com/branding-prismscale-assets/vst-tractor-and-tiller-parts-removebg-preview.png"
          alt="VST Tillers Tractors Logo"
          className="h-24 w-auto object-contain block"
        />
      </div>

      <p className="text-white/90 text-sm leading-relaxed px-4">
        Welcome to VST Tillers Tractors! Tap the card to explore our site &
        follow our socials below for the latest updates, news & innovations.
      </p>
    </div>
  );
};

export default ProfileSection;

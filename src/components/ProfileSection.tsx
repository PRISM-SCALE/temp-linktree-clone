import React from "react";

const ProfileSection: React.FC = () => {
  return (
    <div className="text-center mb-8">
      <div className="flex items-center justify-center">
        <img
          src="https://prismscales3.s3.ap-southeast-1.amazonaws.com/branding-prismscale-assets/Gemini_Generated_Image_gf9iiagf9iiagf9i.png"
          alt="VST Tillers Tractors Logo"
          className="h-32 w-auto object-contain block mix-blend-screen"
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

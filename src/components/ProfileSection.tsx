import React from "react";

const ProfileSection: React.FC = () => {
  return (
    <div className="text-center mb-7">
      <div className="flex items-center justify-center mb-5">
        <img
          src="/vst-logo.webp"
          alt="VST Tillers Tractors Logo"
          width={640}
          height={220}
          className="w-52 h-auto"
        />
      </div>

      <p className="mx-auto max-w-sm text-pretty text-white/90 text-[15px] leading-relaxed min-[400px]:text-base min-[400px]:leading-relaxed">
        Welcome to VST Tillers Tractors! Tap the card to explore our site &
        follow our socials below for the latest updates, news & innovations.
      </p>
    </div>
  );
};

export default ProfileSection;

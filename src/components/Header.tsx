import React from 'react';
import { Share } from 'lucide-react';

const handleShare = async () => {
  if (navigator.share) {
    try {
      await navigator.share({
        title: 'VST Tillers Tractors',
        text: 'Welcome to VST Tillers Tractors! Explore our site & follow our socials for the latest updates, news & innovations.',
        url: window.location.href,
      });
    } catch (error) {
      console.log('Error sharing:', error);
    }
  } else {
    // Fallback for browsers that don't support Web Share API
    try {
      await navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    } catch (error) {
      console.log('Error copying to clipboard:', error);
    }
  }
};

const Header: React.FC = () => {
  return (
    <div className="flex justify-end items-center mb-4">
      <button 
        type="button"
        aria-label="Share this page"
        onClick={handleShare}
        className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-200 hover:bg-white/30 hover:scale-110"
      >
        <Share className="w-5 h-5 text-white" />
      </button>
    </div>
  );
};

export default Header;
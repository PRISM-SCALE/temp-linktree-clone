import React from 'react';
import { Share } from 'lucide-react';

const showLink = () => window.prompt('Copy this link to share:', window.location.href);

const handleShare = async () => {
  if (navigator.share) {
    try {
      await navigator.share({
        title: 'VST Tillers Tractors',
        text: 'Welcome to VST Tillers Tractors! Explore our site & follow our socials for the latest updates, news & innovations.',
        url: window.location.href,
      });
    } catch (error) {
      // Closing the share sheet is not a failure
      if ((error as Error).name !== 'AbortError') showLink();
    }
  } else {
    // Fallback for browsers that don't support Web Share API
    try {
      await navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    } catch {
      showLink();
    }
  }
};

const Header: React.FC = () => {
  return (
    <div className="flex justify-end items-center">
      <button 
        type="button"
        aria-label="Share this page"
        onClick={handleShare}
        className="glass w-11 h-11 rounded-full flex items-center justify-center"
      >
        <Share className="w-5 h-5 text-white" />
      </button>
    </div>
  );
};

export default Header;
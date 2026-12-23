import React, { useState } from 'react';
import { Share } from 'lucide-react';

const Header: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'VST Tillers Tractors',
          text: 'Welcome to VST Tillers Tractors! Explore our site & follow our socials for the latest updates, news & innovations.',
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch (error) {
      console.log('Error sharing:', error);
    }
  };

  return (
    <header className="flex items-center justify-between gap-3">
      <h1>
        <img
          src="/vst-logo.webp"
          alt="VST Tillers Tractors"
          width={640}
          height={220}
          className="h-auto w-[min(192px,62vw)]"
        />
      </h1>
      <button
        type="button"
        aria-label="Share this page"
        onClick={handleShare}
        className="glass-control flex h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-full text-sm font-medium min-[360px]:px-4"
      >
        <Share className="h-[18px] w-[18px]" aria-hidden="true" />
        <span className="hidden min-[360px]:inline" aria-live="polite">
          {copied ? 'Copied' : 'Share'}
        </span>
      </button>
    </header>
  );
};

export default Header;

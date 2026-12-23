import React from 'react';
import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';

const SocialLinks: React.FC = () => {
  const socialPlatforms = [
    { name: 'Facebook', icon: Facebook, href: 'https://www.facebook.com/vsttillers' },
    { name: 'Instagram', icon: Instagram, href: 'https://instagram.com/vsttillerstractors' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/company/vsttillers' },
    { name: 'YouTube', icon: Youtube, href: 'https://www.youtube.com/channel/UCQJAWpkrWaBwhfxvc0H8ahw' },
    { 
      name: 'X', 
      icon: () => (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      ), 
      href: 'https://x.com/VST_Tillers' 
    },
  ];

  return (
    <div className="flex justify-between w-full max-w-[336px] mx-auto mb-8">
      {socialPlatforms.map((platform, index) => {
        const IconComponent = platform.icon;
        return (
          <a
            key={index}
            href={platform.href}
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-200 hover:bg-white/30 hover:scale-110 active:scale-95"
            aria-label={platform.name}
          >
            <IconComponent className="w-6 h-6 text-white" />
          </a>
        );
      })}
    </div>
  );
};

export default SocialLinks;

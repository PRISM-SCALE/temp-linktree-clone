import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const MainLinkCard: React.FC = () => {
  return (
    <a
      href="https://www.vsttractors.com/"
      target="_blank"
      rel="noopener noreferrer"
      className="pressable block overflow-hidden rounded-[20px] border border-white/30"
    >
      <img
        src="/tractor-card.webp"
        alt="VST tractor on a green field"
        width={898}
        height={506}
        className="block h-auto w-full"
      />
      <span className="flex items-center justify-between gap-3 bg-[rgba(10,38,20,0.8)] px-4 py-3">
        <span>
          <span className="block text-[17px] font-bold leading-snug">Visit our website</span>
          <span className="block text-[13px] text-[#E3F3DF]">vsttractors.com</span>
        </span>
        <span className="glass-control flex h-10 w-10 shrink-0 items-center justify-center rounded-full">
          <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
        </span>
      </span>
    </a>
  );
};

export default MainLinkCard;

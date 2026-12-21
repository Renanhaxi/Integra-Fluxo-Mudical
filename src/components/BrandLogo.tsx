import React from 'react';
import { siteConfig } from '../data/siteConfig';

interface BrandLogoProps {
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = 'h-7' }) => {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <img
        src="/brand/integra-mark-original.png"
        alt=""
        aria-hidden="true"
        className="h-full w-auto aspect-square object-contain mix-blend-screen scale-[1.18]"
      />
      <span className="font-display text-[1.18rem] sm:text-[1.28rem] font-bold tracking-[0.14em] leading-none text-white">
        {siteConfig.brand.name}
      </span>
    </span>
  );
};

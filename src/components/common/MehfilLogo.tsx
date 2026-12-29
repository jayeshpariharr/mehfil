import React from 'react';
import { BRAND } from '../../config/brandConfig';

interface MehfilLogoProps {
  variant?: 'default' | 'white' | 'icon';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  className?: string;
}

export const MehfilLogo: React.FC<MehfilLogoProps> = ({
  variant = 'default',
  size = 'md',
  showTagline = false,
  className = '',
}) => {
  if (variant === 'icon') {
    const dim = size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-12 h-12' : size === 'xl' ? 'w-16 h-16' : 'w-9 h-9';
    return (
      <img
        src={BRAND.icon}
        alt="Mehfil"
        className={`${dim} rounded-xl object-contain shrink-0 ${className}`}
      />
    );
  }

  const heightCls =
    size === 'sm' ? 'h-6' : size === 'lg' ? 'h-10' : size === 'xl' ? 'h-14' : 'h-7 sm:h-8';

  return (
    <span className={`inline-flex flex-col items-start select-none ${className}`}>
      <img
        src={variant === 'white' ? BRAND.logoWhite : BRAND.logoLight}
        alt="mehfil"
        className={`${heightCls} w-auto object-contain block`}
      />
      {showTagline && (
        <span
          className={`text-[11px] font-medium mt-1.5 tracking-tight ${
            variant === 'white' ? 'text-white/75' : 'text-[#491039]/75'
          }`}
        >
          {BRAND.tagline}
        </span>
      )}
    </span>
  );
};

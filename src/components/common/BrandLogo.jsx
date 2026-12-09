import React from 'react';

/**
 * BrandLogo Component for Marusthali Achar
 *
 * Variants:
 * - 'full': Circular logo image + Typography (used in Header, Drawer, modals)
 * - 'badge': Circular Heritage Seal (used in Footer, product cards, trust stamps)
 * - 'icon': Emblem-only standalone circular logo
 */
export const BrandLogo = ({
  variant = 'full',
  size = 'md',
  className = '',
  onClick
}) => {
  const badgeSizes = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-24 h-24 sm:w-28 sm:h-28',
    xl: 'w-32 h-32 sm:w-36 sm:h-36'
  };

  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12'
  };

  // Variant: Badge (Used in Footer circular seal)
  if (variant === 'badge') {
    return (
      <div
        onClick={onClick}
        className={`relative rounded-full overflow-hidden cursor-pointer border border-[#E2D6C3] bg-[#FFFDF9] ${badgeSizes[size] || badgeSizes.lg} ${className}`}
        title="Marusthali Achar - Return to Home"
      >
        <img
          src="/images/marusthali-logo.png"
          alt="Marusthali Achar Logo"
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  // Variant: Icon Only
  if (variant === 'icon') {
    return (
      <div
        onClick={onClick}
        className={`inline-block rounded-full overflow-hidden ${iconSizes[size] || iconSizes.md} ${className} cursor-pointer`}
      >
        <img
          src="/images/marusthali-logo.png"
          alt="Marusthali Achar Logo"
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  // Variant: Full (Logo + Brand Name for Header)
  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-2.5 sm:gap-3 group cursor-pointer select-none ${className}`}
      title="Marusthali Achar - Home"
    >
      <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden shrink-0 border border-[#E2D6C3] bg-[#FFFDF9]">
        <img
          src="/images/marusthali-logo.png"
          alt="Marusthali Achar Logo"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex items-center gap-1.5 leading-none">
        <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#1F110B] group-hover:text-[#B45309] transition-colors">
          Marusthali
        </span>
        <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#B45309]">
          Achar
        </span>
      </div>
    </div>
  );
};

export default BrandLogo;

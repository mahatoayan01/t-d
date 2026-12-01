import React from 'react';

/**
 * Circular T&D monogram crest echoing the salon's real matte-black & metallic gold emblem.
 */
export function BrandCrest({ size = 'md', dark = true }) {
  const dims =
    size === 'sm'
      ? 'h-9 w-9 text-sm'
      : size === 'lg'
      ? 'h-14 w-14 text-xl'
      : 'h-11 w-11 text-base';

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full border-2 border-[#C79A4B] font-serif-display font-semibold tracking-tight shadow-sm ${dims} ${
        dark ? 'bg-[#1F1719] text-[#FBF6F1]' : 'bg-[#5B1526] text-[#FBF6F1]'
      }`}
      aria-hidden="true"
    >
      T<span className="text-[#DFBD7C]">&amp;</span>D
    </span>
  );
}

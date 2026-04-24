import React from 'react';
import { cn } from '../../lib/utils';

/**
 * APEPDCL brand mark.  Uses the official `Elogo.png` sourced from
 * https://www.apeasternpower.com/.  Kept as a drop-in replacement for the
 * placeholder <Zap> icon that the scaffold used, so it can be slotted in
 * anywhere the brand mark is expected.
 *
 * Sizes map to tailwind h-/w- utilities so the caller doesn't have to
 * remember pixel values.
 */
const SIZE_MAP = {
  xs: 'h-6 w-6',
  sm: 'h-8 w-8',
  md: 'h-10 w-10',
  lg: 'h-14 w-14',
  xl: 'h-20 w-20',
};

export default function Logo({ size = 'md', className = '', alt = 'APEPDCL' }) {
  const sizeCls = SIZE_MAP[size] || SIZE_MAP.md;
  return (
    <img
      src="/brand/apepdcl-logo.png"
      alt={alt}
      className={cn(sizeCls, 'object-contain select-none', className)}
      draggable={false}
    />
  );
}

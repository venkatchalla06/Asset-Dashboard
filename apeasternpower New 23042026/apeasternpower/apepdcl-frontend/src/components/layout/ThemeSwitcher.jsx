import React from 'react';
import { Palette } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useTheme } from '../../context/ThemeContext';

/**
 * 10 corporate UI palettes — switches Tailwind `brand-*` via CSS variables (see brand-themes.css).
 * @param {'dark' | 'light'} [variant='dark'] — `light` for white header rows (matches apeasternpower.com top band).
 */
export default function ThemeSwitcher({ className, variant = 'dark' }) {
  const { theme, setTheme, themes } = useTheme();
  const isLight = variant === 'light';

  return (
    <div className={cn('flex items-center gap-1.5 min-w-0', className)}>
      <Palette
        size={13}
        className={cn('shrink-0 opacity-90 hidden sm:block', isLight ? 'text-neutral-500' : 'text-brand-300')}
        aria-hidden
      />
      <select
        value={theme}
        onChange={(e) => setTheme(e.target.value)}
        className={cn(
          'min-w-0 max-w-[9.5rem] sm:max-w-[13rem] truncate rounded-md py-1 pl-2 pr-7 text-[10px] sm:text-xs shadow-sm',
          'focus:outline-none focus:ring-1',
          isLight
            ? 'border border-neutral-300 bg-white text-neutral-800 focus:border-brand-600 focus:ring-brand-500/40'
            : 'border border-white/25 bg-black/25 text-white focus:border-white/40 focus:ring-white/30',
        )}
        aria-label="Corporate UI theme"
        title="Switch between 10 corporate presentation themes"
      >
        {themes.map((t) => (
          <option key={t.id} value={t.id}>
            {t.name}
          </option>
        ))}
      </select>
    </div>
  );
}

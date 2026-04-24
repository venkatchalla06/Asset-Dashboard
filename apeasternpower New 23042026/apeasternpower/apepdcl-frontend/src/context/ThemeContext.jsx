import React, { createContext, useContext, useState, useEffect, useRef } from 'react';

const ThemeContext = createContext();

export const themes = [
  {
    id: 'default',
    name: '01 · APEPDCL Classic (legacy portal)',
    color: '#19559f',
    desc: 'Primary blue and tints aligned with www.apeasternpower.com',
  },
  { id: 'fluent', name: '02 · Pacific Trust', color: '#0078d4', desc: 'Microsoft-style corporate blue' },
  { id: 'material', name: '03 · Indigo Enterprise', color: '#3f51b5', desc: 'Material-inspired hierarchy' },
  { id: 'atlassian', name: '04 · Operations Blue', color: '#0052cc', desc: 'Dense operational corporate UI' },
  { id: 'fiori', name: '05 · SAP Fiori Pro', color: '#0070b1', desc: 'Business suite / tile aesthetic' },
  { id: 'glass', name: '06 · Crystal Enterprise', color: '#1E5A96', desc: 'Crisp glass corporate (subtle depth)' },
  { id: 'neumorphism', name: '07 · Soft Slate Office', color: '#3B5B8A', desc: 'Soft embossed corporate panels' },
  { id: 'fintech', name: '08 · Slate & Sky Capital', color: '#0284c7', desc: 'Fintech / data-forward corporate' },
  { id: 'minimalist', name: '09 · Monochrome Boardroom', color: '#475569', desc: 'Ultra-neutral executive grey' },
  { id: 'gradient', name: '10 · Indigo Signature', color: '#4F46E5', desc: 'Signature indigo corporate accent' },
];

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(localStorage.getItem('apepdcl_theme') || 'default');
  const [autoPreview, setAutoPreview] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('apepdcl_theme', theme);
  }, [theme]);

  useEffect(() => {
    if (autoPreview) {
      timerRef.current = setInterval(() => {
        setTheme(current => {
          const currentIndex = themes.findIndex(t => t.id === current);
          const nextIndex = (currentIndex + 1) % themes.length;
          return themes[nextIndex].id;
        });
      }, 3000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [autoPreview]);

  return (
    <ThemeContext.Provider value={{ 
      theme, 
      setTheme, 
      themes, 
      autoPreview, 
      setAutoPreview 
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (ctx === undefined) {
    return {
      theme: 'default',
      setTheme: () => {},
      themes,
      autoPreview: false,
      setAutoPreview: () => {},
    };
  }
  return ctx;
}

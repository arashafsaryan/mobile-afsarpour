'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'mobile-afsarpour-theme';
const ThemeContext = createContext(null);

function getInitialTheme() {
  if (typeof document === 'undefined') return 'light';
  const attr = document.documentElement.dataset.theme;
  return attr === 'dark' ? 'dark' : 'light';
}

/**
 * Central theme controller for the public storefront.
 * Light is the default on first visit. The initial value is set before paint
 * by the inline script in app/layout.js so there is no flash.
 */
export default function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState('light');

  useEffect(() => {
    setThemeState(getInitialTheme());
  }, []);

  const applyTheme = useCallback((next) => {
    setThemeState(next);
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.theme = next;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch (error) {
      /* storage may be blocked; theme still applies for this session */
    }
  }, []);

  const toggleTheme = useCallback(() => {
    applyTheme(theme === 'dark' ? 'light' : 'dark');
  }, [applyTheme, theme]);

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    document.documentElement.dataset.theme = theme;

    const meta = document.querySelector('meta[name="theme-color"]:not([media])');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#111827' : '#F8FAFF');
    }
    return undefined;
  }, [theme]);

  const value = useMemo(() => ({ theme, setTheme: applyTheme, toggleTheme }), [theme, applyTheme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    return {
      theme: 'light',
      setTheme: () => {},
      toggleTheme: () => {},
    };
  }
  return context;
}

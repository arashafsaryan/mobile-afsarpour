'use client';

import { useEffect } from 'react';

/** Registers Ctrl/Cmd + K to open the command palette. */
export function useSearchShortcut(onOpen) {
  useEffect(() => {
    const handler = (event) => {
      const isShortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k';
      if (!isShortcut) return;
      event.preventDefault();
      onOpen();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onOpen]);
}

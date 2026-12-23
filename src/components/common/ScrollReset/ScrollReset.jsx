'use client';

import { useEffect } from 'react';

/** Jump to the top of the page at once, without the CSS smooth-scroll animation. */
export function resetScrollInstant() {
  try {
    // `instant` skips the CSS smooth-scroll on <html>, so the jump is immediate.
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  } catch {
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    root.style.scrollBehavior = previous;
  }
}

/**
 * When a visitor leaves a scrolled page through an internal link, start the
 * next page at the top right away. Without this, the loading view of the new
 * page would keep the old scroll offset and show the footer first.
 */
export default function ScrollReset() {
  useEffect(() => {
    const onClick = (event) => {
      if (event.defaultPrevented) return;
      if (event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = event.target.closest?.('a[href]');
      if (!anchor) return;
      if (anchor.target && anchor.target !== '_self') return;
      if (anchor.hasAttribute('download')) return;

      let url;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;

      // Same page (for example a home anchor like /#articles): keep the
      // browser's own anchor scroll.
      if (
        url.pathname === window.location.pathname &&
        url.search === window.location.search
      ) {
        return;
      }

      resetScrollInstant();
    };

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return null;
}

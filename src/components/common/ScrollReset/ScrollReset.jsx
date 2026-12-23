'use client';

import { useEffect } from 'react';

const STORAGE_KEY = 'afsarpour:scroll-positions';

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

const currentKey = () => `${window.location.pathname}${window.location.search}`;

function readPositions() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

/** Remember where the visitor was on the current page, for browser back/forward. */
export function saveScrollForCurrentPage() {
  cancelScrollRestore();
  const key = currentKey();
  const y = window.scrollY;
  if (!key || y <= 0) return;
  try {
    const positions = readPositions();
    positions[key] = y;
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(positions));
  } catch {
    // Storage can be full or blocked; navigation still works without it.
  }
}

/** Save the current position and start the next page at the top. */
export function prepareForNavigation() {
  saveScrollForCurrentPage();
  resetScrollInstant();
}

let stopActiveRestore = null;

function cancelScrollRestore() {
  if (!stopActiveRestore) return;
  stopActiveRestore();
  stopActiveRestore = null;
}

/**
 * Scroll back to a saved position once the page is tall enough to reach it.
 * The page can show its loading view first, so wait for the content to render.
 */
function restoreScroll(y) {
  cancelScrollRestore();
  if (!(y > 0)) return;

  let rafId = 0;
  let confirmId = 0;
  const started = performance.now();

  const events = ['wheel', 'touchstart', 'keydown', 'mousedown'];
  const onUserAction = () => {
    cancelScrollRestore();
  };
  events.forEach((name) => window.addEventListener(name, onUserAction, { passive: true }));

  const stop = () => {
    cancelAnimationFrame(rafId);
    clearTimeout(confirmId);
    events.forEach((name) => window.removeEventListener(name, onUserAction));
  };
  stopActiveRestore = stop;

  const apply = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (max < y - 1) return false;
    window.scrollTo({ top: y, left: 0, behavior: 'instant' });
    return Math.abs(window.scrollY - y) <= 1;
  };

  const tick = () => {
    if (apply()) {
      // Give the layout a moment to settle, then stop watching.
      confirmId = setTimeout(() => {
        stop();
        if (stopActiveRestore === stop) stopActiveRestore = null;
      }, 250);
      return;
    }
    if (performance.now() - started > 5000) {
      stop();
      if (stopActiveRestore === stop) stopActiveRestore = null;
      return;
    }
    rafId = requestAnimationFrame(tick);
  };

  rafId = requestAnimationFrame(tick);
}

/**
 * Start each new page at the top right away, so the loading view never shows
 * the footer first. Keep the old scroll position so browser back returns to
 * the same place on the previous page.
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

      prepareForNavigation();
    };

    const onPopState = () => {
      const y = readPositions()[currentKey()];
      if (typeof y === 'number') restoreScroll(y);
    };

    document.addEventListener('click', onClick, true);
    window.addEventListener('popstate', onPopState);
    return () => {
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('popstate', onPopState);
      cancelScrollRestore();
    };
  }, []);

  return null;
}

'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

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

let pendingNavigationUntil = 0;

/** Save the current position before a route change. The new page starts at the top. */
export function prepareForNavigation() {
  saveScrollForCurrentPage();
  pendingNavigationUntil = performance.now() + 8000;
}

function clearPendingNavigation() {
  pendingNavigationUntil = 0;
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

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/**
 * Save the old scroll position on link clicks, then start each new page at the
 * top when its view renders (before the first paint). The old page stays where
 * it was until the new page replaces it, so it never flashes at its top.
 * Browser back/forward restores the saved position on the previous page.
 */
export default function ScrollReset() {
  const pathname = usePathname();
  const previousPathnameRef = useRef(pathname);
  const poppedRef = useRef(false);

  // A new route is rendered: show it from the top, before the browser paints.
  useIsomorphicLayoutEffect(() => {
    if (previousPathnameRef.current === pathname) return;
    previousPathnameRef.current = pathname;
    if (poppedRef.current) {
      poppedRef.current = false;
      return;
    }
    clearPendingNavigation();
    cancelScrollRestore();
    resetScrollInstant();
  }, [pathname]);

  useEffect(() => {
    // The loading view is part of the new page. Move to the top as soon as it
    // mounts, before the browser paints, so the old page never shows its top.
    const observer = new MutationObserver(() => {
      if (pendingNavigationUntil <= performance.now()) {
        if (pendingNavigationUntil) clearPendingNavigation();
        return;
      }
      if (!document.querySelector('[data-page-loading="true"]')) return;
      clearPendingNavigation();
      resetScrollInstant();
    });
    observer.observe(document.body, { childList: true, subtree: true });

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

      // Same path with a new query: the pathname does not change, so reset now.
      if (url.pathname === window.location.pathname) {
        resetScrollInstant();
      }
    };

    const onPopState = () => {
      clearPendingNavigation();
      poppedRef.current = true;
      window.setTimeout(() => {
        poppedRef.current = false;
      }, 600);
      const y = readPositions()[currentKey()];
      if (typeof y === 'number') restoreScroll(y);
    };

    const history = window.history;
    const previousRestoration = history.scrollRestoration;
    try {
      history.scrollRestoration = 'manual';
    } catch {
      // Older browsers may not allow this; the manual restore still works.
    }

    document.addEventListener('click', onClick, true);
    window.addEventListener('popstate', onPopState);
    return () => {
      observer.disconnect();
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('popstate', onPopState);
      cancelScrollRestore();
      try {
        history.scrollRestoration = previousRestoration;
      } catch {
        // Ignore.
      }
    };
  }, []);

  return null;
}

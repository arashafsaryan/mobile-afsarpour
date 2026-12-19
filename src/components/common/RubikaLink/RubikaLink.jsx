"use client";

import { site } from "@/config/site";

const MOBILE_UA = /Android|iPhone|iPad|iPod|Mobile|Rubika/i;

const isMobileDevice = () => {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent || "";
  if (MOBILE_UA.test(ua)) return true;
  // iPadOS reports a desktop Mac user agent but has touch support.
  return navigator.maxTouchPoints > 1 && /Macintosh/i.test(ua);
};

/**
 * Rubika profile link that opens the Rubika app directly on phones.
 * On mobile it tries the app deep link first and falls back to the web page
 * if the app is not installed. On desktop it keeps the normal web link.
 */
export default function RubikaLink({ children, onClick, ...props }) {
  const handleClick = (event) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!isMobileDevice()) return;

    event.preventDefault();

    let fallbackTimer;
    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") cleanup();
    };
    const cleanup = () => {
      window.clearTimeout(fallbackTimer);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    fallbackTimer = window.setTimeout(() => {
      cleanup();
      if (document.visibilityState === "visible") {
        window.location.href = site.rubika;
      }
    }, 2200);

    window.location.href = site.rubikaDeepLink;
  };

  return (
    <a
      href={site.rubika}
      target="_blank"
      rel="noopener noreferrer"
      {...props}
      onClick={handleClick}
    >
      {children}
    </a>
  );
}

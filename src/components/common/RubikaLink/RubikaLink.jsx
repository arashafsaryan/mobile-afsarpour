"use client";

import { useEffect, useRef, useState } from "react";
import { useSite } from "@/components/common/SiteProvider/SiteProvider";
import { buildRubikaAppLink, buildRubikaLink } from "@/utils/rubika";
import styles from "./RubikaLink.module.css";

const MOBILE_UA = /Android|iPhone|iPad|iPod|Mobile|Rubika/i;

const isMobileDevice = () => {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent || "";
  if (MOBILE_UA.test(ua)) return true;
  // iPadOS reports a desktop Mac user agent but has touch support.
  return navigator.maxTouchPoints > 1 && /Macintosh/i.test(ua);
};

const copyText = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(area);
      return ok;
    } catch (fallbackError) {
      return false;
    }
  }
};

/**
 * Rubika chat link that opens the Rubika app directly on phones.
 * When a message is given, it is copied to the clipboard so the visitor only
 * needs to paste and send it inside the chat.
 */
export default function RubikaLink({ children, onClick, message, ...props }) {
  const site = useSite();
  const [toast, setToast] = useState("");
  const timerRef = useRef(null);
  const webLink = buildRubikaLink(message, site.rubikaHandle);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const showToast = (text) => {
    setToast(text);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setToast(""), 3200);
  };

  const handleClick = async (event) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    if (message) {
      const copied = await copyText(message);
      if (copied) showToast("متن پیام کپی شد؛ در چت روبیکا بچسبانید و ارسال کنید.");
    }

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
        window.location.href = webLink;
      }
    }, 2200);

    window.location.href = buildRubikaAppLink(message, site.rubikaHandle);
  };

  return (
    <>
      <a
        href={webLink}
        target="_blank"
        rel="noopener noreferrer"
        {...props}
        onClick={handleClick}
      >
        {children}
      </a>
      {toast ? (
        <span className={styles.toast} role="status">
          {toast}
        </span>
      ) : null}
    </>
  );
}

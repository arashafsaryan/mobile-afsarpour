"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Phone, Search } from "lucide-react";
import { navigation } from "@/data/navigation";
import { site } from "@/config/site";
import { useSearchShortcut } from "@/hooks/useSearchShortcut";
import SearchOverlay from "@/components/search/SearchOverlay/SearchOverlay";
import MobileMenu from "@/components/navigation/MobileMenu/MobileMenu";
import ThemeToggle from "@/components/common/ThemeToggle/ThemeToggle";
import styles from "./Header.module.css";

export default function Header({ products = [], logoSrc = "" }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useSearchShortcut(() => setSearchOpen(true));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={styles.header} data-scrolled={scrolled}>
        <div className={styles.bar}>
          <Link
            href="/"
            className={styles.brand}
            aria-label={`${site.name} — صفحه اصلی`}
          >
            <span className={styles.mark} data-logo={Boolean(logoSrc)} aria-hidden="true">
              {logoSrc ? (
                <Image
                  src={logoSrc}
                  alt=""
                  width={38}
                  height={38}
                  className={styles.logoImage}
                  priority
                />
              ) : (
                <span>MA</span>
              )}
            </span>
            <span className={styles.brandText}>
              <span className={styles.brandName}>{site.name}</span>
              <span className={styles.brandSub}>MOBILE · DEHDASHT</span>
            </span>
          </Link>

          <nav className={styles.nav} aria-label="ناوبری اصلی">
            {navigation.primary.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={styles.link}
                  data-active={active}
                  aria-current={active ? "page" : undefined}
                >
                  <span className={styles.linkText}>{item.title}</span>
                  {active ? (
                    <motion.span
                      layoutId="nav-indicator"
                      className={styles.indicator}
                      transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className={styles.actions}>
            <ThemeToggle />

            <button
              type="button"
              className={styles.searchButton}
              onClick={() => setSearchOpen(true)}
              aria-label="جستجو در سایت"
            >
              <Search
                size={15}
                strokeWidth={1.9}
                className={styles.searchIcon}
              />
              <span className={styles.searchLabel}>جستجو</span>
              <kbd className={styles.kbd}>Ctrl K</kbd>
            </button>

            <a
              href={`tel:${site.phone}`}
              className={styles.phoneButton}
              aria-label={`تماس با ${site.phoneDisplay}`}
            >
              <Phone size={15} strokeWidth={2} />
              <span className={styles.phoneLabel}>{site.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </header>

      {/* داک ناوبری آیکنی پایین صفحه مخصوص موبایل و تبلت */}
      <MobileMenu />

      <AnimatePresence>
        {searchOpen ? (
          <SearchOverlay
            key="search"
            products={products}
            onClose={() => setSearchOpen(false)}
          />
        ) : null}
      </AnimatePresence>
    </>
  );
}

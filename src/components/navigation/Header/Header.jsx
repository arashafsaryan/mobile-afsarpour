'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, Search } from 'lucide-react';
import { navigation } from '@/data/navigation';
import { site } from '@/config/site';
import { useSearchShortcut } from '@/hooks/useSearchShortcut';
import SearchOverlay from '@/components/search/SearchOverlay/SearchOverlay';
import MobileMenu from '@/components/navigation/MobileMenu/MobileMenu';
import styles from './Header.module.css';

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useSearchShortcut(() => setSearchOpen(true));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className={styles.header} data-scrolled={scrolled}>
        <div className={styles.bar}>
          <Link href="/" className={styles.brand} aria-label={`${site.name} — صفحه اصلی`}>
            <span className={styles.mark} aria-hidden="true">
              <span>MA</span>
            </span>
            <span className={styles.brandText}>
              <span className={styles.brandName}>{site.name}</span>
              <span className={styles.brandSub}>MOBILE · DEHDASHT</span>
            </span>
          </Link>

          <nav className={styles.nav} aria-label="ناوبری اصلی">
            {navigation.primary.map((item) => {
              const active =
                item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={styles.link}
                  data-active={active}
                  aria-current={active ? 'page' : undefined}
                >
                  {item.title}
                  {active ? (
                    <motion.span
                      layoutId="nav-indicator"
                      className={styles.indicator}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.searchButton}
              onClick={() => setSearchOpen(true)}
              aria-label="جستجو در سایت"
            >
              <Search size={16} strokeWidth={1.8} />
              <span className={styles.searchLabel}>جستجو</span>
              <kbd className={styles.kbd}>Ctrl K</kbd>
            </button>

            <a href={`tel:${site.phone}`} className={styles.phoneButton}>
              <Phone size={15} strokeWidth={1.8} />
              <span>{site.phoneDisplay}</span>
            </a>

            <button
              type="button"
              className={styles.menuButton}
              onClick={() => setMenuOpen(true)}
              aria-label="باز کردن منو"
              aria-expanded={menuOpen}
            >
              <Menu size={20} strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {searchOpen ? <SearchOverlay key="search" onClose={() => setSearchOpen(false)} /> : null}
        {menuOpen ? <MobileMenu key="menu" onClose={() => setMenuOpen(false)} /> : null}
      </AnimatePresence>
    </>
  );
}

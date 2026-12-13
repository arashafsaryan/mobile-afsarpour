'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { Phone, MessageCircle, MapPin, X } from 'lucide-react';
import { navigation } from '@/data/navigation';
import { site } from '@/config/site';
import { buildWhatsAppLink, generalInquiryMessage } from '@/utils/whatsapp';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll';
import styles from './MobileMenu.module.css';

export default function MobileMenu({ onClose }) {
  useLockBodyScroll(true);
  const prefersReduced = useReducedMotion();

  const items = [
    ...navigation.primary,
    { title: 'جستجو در سایت', href: '/products' },
  ];

  return (
    <motion.div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label="منوی سایت"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <button type="button" className={styles.backdrop} onClick={onClose} aria-label="بستن منو" />

      <motion.nav
        className={styles.panel}
        initial={{ x: prefersReduced ? 0 : '100%' }}
        animate={{ x: 0 }}
        exit={{ x: prefersReduced ? 0 : '100%' }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className={styles.top}>
          <span className={styles.eyebrow}>MOBILE AFSARPOUR</span>
          <button type="button" className={styles.close} onClick={onClose} aria-label="بستن منو">
            <X size={20} strokeWidth={1.6} />
          </button>
        </div>

        <ul className={styles.links}>
          {items.map((item, index) => (
            <motion.li
              key={item.href + item.title}
              initial={{ opacity: 0, x: prefersReduced ? 0 : 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.08 + index * 0.05, duration: 0.4 }}
            >
              <Link href={item.href} className={styles.link} onClick={onClose}>
                <span className={styles.index}>{`0${index + 1}`}</span>
                {item.title}
              </Link>
            </motion.li>
          ))}
        </ul>

        <div className={styles.contact}>
          <a href={`tel:${site.phone}`} className={styles.contactRow}>
            <Phone size={16} strokeWidth={1.7} />
            <span dir="ltr">{site.phoneDisplay}</span>
          </a>
          <a
            href={buildWhatsAppLink(generalInquiryMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.contactRow}
          >
            <MessageCircle size={16} strokeWidth={1.7} />
            <span>پیام در واتس‌اپ</span>
          </a>
          <p className={styles.address}>
            <MapPin size={16} strokeWidth={1.7} />
            <span>{site.address}</span>
          </p>
        </div>
      </motion.nav>
    </motion.div>
  );
}

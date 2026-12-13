'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppLink, generalInquiryMessage } from '@/utils/whatsapp';
import styles from './FloatingWhatsApp.module.css';

export default function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.a
      href={buildWhatsAppLink(generalInquiryMessage())}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.float}
      aria-label="ارتباط با موبایل افسرپور در واتس‌اپ"
      initial={false}
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 16, pointerEvents: visible ? 'auto' : 'none' }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className={styles.pulse} aria-hidden="true" />
      <span className={styles.iconWrap}>
        <MessageCircle size={20} strokeWidth={1.9} />
      </span>
      <span className={styles.label}>مشاوره در واتس‌اپ</span>
    </motion.a>
  );
}

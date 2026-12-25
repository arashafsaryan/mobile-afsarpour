'use client';

import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { useSite } from '@/components/common/SiteProvider/SiteProvider';
import { buildWhatsAppLink, generalInquiryMessage } from '@/utils/whatsapp';
import styles from './FloatingWhatsApp.module.css';

export default function FloatingWhatsApp() {
  const site = useSite();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={buildWhatsAppLink(generalInquiryMessage(), site.whatsapp)}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.float}
      data-visible={visible}
      aria-label="ارتباط با موبایل افسرپور در واتس‌اپ"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
    >
      <span className={styles.iconWrap}>
        <MessageCircle size={19} strokeWidth={1.9} aria-hidden="true" />
      </span>
      <span className={styles.label}>مشاوره در واتس‌اپ</span>
    </a>
  );
}

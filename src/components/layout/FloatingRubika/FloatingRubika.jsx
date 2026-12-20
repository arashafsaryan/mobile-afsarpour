'use client';

import { useEffect, useState } from 'react';
import { Send } from 'lucide-react';
import RubikaLink from '@/components/common/RubikaLink/RubikaLink';
import { generalInquiryMessage } from '@/utils/whatsapp';
import styles from './FloatingRubika.module.css';

export default function FloatingRubika() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <RubikaLink
      message={generalInquiryMessage()}
      className={styles.float}
      data-visible={visible}
      aria-label="ارتباط با موبایل افسرپور در روبیکا"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
    >
      <span className={styles.iconWrap}>
        <Send size={19} strokeWidth={1.9} aria-hidden="true" />
      </span>
      <span className={styles.label}>مشاوره در روبیکا</span>
    </RubikaLink>
  );
}

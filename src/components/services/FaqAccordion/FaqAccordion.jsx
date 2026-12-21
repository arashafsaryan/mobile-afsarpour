'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading/SectionHeading';
import { repairFaq } from '@/data/services';
import styles from './FaqAccordion.module.css';

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className={styles.section}>
      <div className={`container ${styles.inner}`}>
        <SectionHeading
          eyebrow="FAQ"
          title="سؤال‌های پرتکرار"
          description="اگر پاسخ سؤال خود را پیدا نکردید، در واتس‌اپ بپرسید."
        />

        <div className={styles.list}>
          {repairFaq.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.q} className={styles.item} data-open={isOpen}>
                <button
                  type="button"
                  className={styles.question}
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                  id={`faq-trigger-${index}`}
                >
                  <span>{item.q}</span>
                  <span className={styles.plus} data-open={isOpen}>
                    <Plus size={16} strokeWidth={2} />
                  </span>
                </button>
                <div
                  className={styles.answerWrap}
                  data-open={isOpen}
                  aria-hidden={!isOpen}
                >
                  <div
                    id={`faq-panel-${index}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${index}`}
                    className={styles.answer}
                  >
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

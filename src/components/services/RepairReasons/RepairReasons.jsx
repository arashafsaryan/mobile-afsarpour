import { MessagesSquare, Microscope, PhoneCall, ScanLine } from 'lucide-react';
import Reveal from '@/components/common/Reveal/Reveal';
import { repairReasons } from '@/data/services';
import styles from './RepairReasons.module.css';

const icons = { ScanLine, Microscope, MessagesSquare, PhoneCall };

export default function RepairReasons() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.inner}`}>
        <Reveal className={styles.intro}>
          <span className={styles.eyebrow}>WHY CONTACT US</span>
          <h2 className={styles.title}>
            چرا برای تعمیر
            <br />
            با ما تماس بگیرید؟
          </h2>
          <p className={styles.text}>
            تعمیر موبایل به دقت و صبر نیاز دارد. این چهار اصل، مسیر کار ما را مشخص می‌کند.
          </p>
        </Reveal>

        <div className={styles.grid}>
          {repairReasons.map((reason, index) => {
            const Icon = icons[reason.icon] || ScanLine;
            return (
              <Reveal key={reason.title} delay={index * 0.06} className={styles.card}>
                <span className={styles.icon}>
                  <Icon size={18} strokeWidth={1.7} />
                </span>
                <h3 className={styles.cardTitle}>{reason.title}</h3>
                <p className={styles.cardText}>{reason.text}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

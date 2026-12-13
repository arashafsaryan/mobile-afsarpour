import { Award, HeartHandshake, Info, ShieldCheck } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading/SectionHeading';
import Reveal from '@/components/common/Reveal/Reveal';
import styles from './Values.module.css';

const values = [
  {
    icon: ShieldCheck,
    title: 'صداقت در توضیح',
    text: 'اگر محصول یا خدمتی مناسب نیاز شما نیست، همان را می‌گوییم.',
  },
  {
    icon: Info,
    title: 'شفافیت در هزینه',
    text: 'هزینه‌ها پیش از شروع کار اعلام می‌شود و بدون توافق شما کاری انجام نمی‌شود.',
  },
  {
    icon: Award,
    title: 'دقت در جزئیات',
    text: 'بررسی دقیق دستگاه و توجه به جزئیات، بخش اصلی کار ما است.',
  },
  {
    icon: HeartHandshake,
    title: 'ارتباط انسانی',
    text: 'هر مشتری با شرایط خودش راهنمایی می‌شود، نه با پاسخ‌های آماده.',
  },
];

export default function Values() {
  return (
    <section className={styles.section}>
      <div className="container">
        <SectionHeading
          eyebrow="OUR VALUES"
          title="ارزش‌های کاری ما"
          description="این اصول، رفتار روزمره ما در فروشگاه را مشخص می‌کنند."
          align="center"
        />

        <div className={styles.grid}>
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <Reveal key={value.title} delay={index * 0.07} className={styles.item}>
                <span className={styles.icon}>
                  <Icon size={20} strokeWidth={1.6} />
                </span>
                <h3 className={styles.title}>{value.title}</h3>
                <p className={styles.text}>{value.text}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

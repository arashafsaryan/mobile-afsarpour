import { BadgeCheck, Handshake, Headphones, Microscope, ShieldCheck } from 'lucide-react';
import Reveal from '@/components/common/Reveal/Reveal';
import styles from './WhyUs.module.css';

const reasons = [
  {
    icon: BadgeCheck,
    title: 'بررسی اصالت و وضعیت دستگاه',
    text: 'پیش از خرید، وضعیت گوشی بررسی و توضیح داده می‌شود تا با آگاهی انتخاب کنید.',
  },
  {
    icon: Handshake,
    title: 'مشاوره مستقیم با مدیر فروشگاه',
    text: 'شما با احمدرضا افسرپور صحبت می‌کنید؛ بدون واسطه و بدون پاسخ‌های کلی.',
  },
  {
    icon: Microscope,
    title: 'تعمیرات با ابزار تخصصی',
    text: 'عیب‌یابی و تعمیر با میکروسکوپ و ابزار دقیق، متناسب با نوع مشکل دستگاه.',
  },
  {
    icon: Headphones,
    title: 'پشتیبانی بعد از خرید',
    text: 'برای تنظیمات، لوازم جانبی و سؤال‌های بعد از خرید می‌توانید پیام بدهید.',
  },
  {
    icon: ShieldCheck,
    title: 'توضیح شفاف هزینه‌ها',
    text: 'هزینه‌ها پیش از شروع کار اعلام می‌شود؛ بدون هزینه پنهان.',
  },
];

export default function WhyUs() {
  return (
    <section className={styles.section} aria-labelledby="why-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.intro}>
          <Reveal>
            <span className={styles.eyebrow}>WHY AFSARPOUR</span>
            <h2 className={styles.title} id="why-title">
              چرا موبایل افسرپور؟
            </h2>
            <p className={styles.text}>
              یک فروشگاه محلی می‌تواند تجربه‌ای حرفه‌ای و قابل اعتماد بسازد. این اصول، پایه کار ما
              است.
            </p>
            <div className={styles.badge}>
              <span className={styles.badgeDot} />
              پاسخ‌گویی مستقیم · دهدشت
            </div>
          </Reveal>
        </div>

        <ul className={styles.list}>
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <li key={reason.title} className={styles.item}>
                <Reveal delay={index * 0.05} className={styles.itemInner}>
                  <span className={styles.index}>{`0${index + 1}`}</span>
                  <span className={styles.icon}>
                    <Icon size={18} strokeWidth={1.6} />
                  </span>
                  <div className={styles.itemText}>
                    <h3 className={styles.itemTitle}>{reason.title}</h3>
                    <p className={styles.itemDesc}>{reason.text}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

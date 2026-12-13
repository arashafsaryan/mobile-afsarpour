import { Check, CircuitBoard, Cpu, SearchCheck, Wrench } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading/SectionHeading';
import Reveal from '@/components/common/Reveal/Reveal';
import { services } from '@/data/services';
import styles from './ServiceGrid.module.css';

const icons = { Wrench, SearchCheck, CircuitBoard, Cpu };

export default function ServiceGrid() {
  return (
    <section id="services" className={styles.section}>
      <div className="container">
        <SectionHeading
          eyebrow="WHAT WE DO"
          title="خدمات تعمیرات"
          description="خدمات در سطح عمومی و بر اساس بررسی دستگاه ارائه می‌شود. برای شرایط دقیق دستگاه خود، تماس بگیرید."
        />

        <div className={styles.grid}>
          {services.map((service, index) => {
            const Icon = icons[service.icon] || Wrench;
            return (
              <Reveal key={service.slug} delay={index * 0.06} className={styles.cardWrap}>
                <article id={service.slug} className={styles.card}>
                  <div className={styles.cardTop}>
                    <span className={styles.icon}>
                      <Icon size={22} strokeWidth={1.5} />
                    </span>
                    <span className={styles.index}>{`0${index + 1}`}</span>
                  </div>
                  <h3 className={styles.title}>{service.title}</h3>
                  <p className={styles.detail}>{service.detail}</p>
                  <ul className={styles.points}>
                    {service.points.map((point) => (
                      <li key={point}>
                        <Check size={12} strokeWidth={2.6} />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

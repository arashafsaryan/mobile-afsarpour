import { Quote, Star } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading/SectionHeading';
import Reveal from '@/components/common/Reveal/Reveal';
import { testimonials, testimonialsNote } from '@/data/testimonials';
import styles from './Testimonials.module.css';

export default function Testimonials() {
  return (
    <section className={styles.section} aria-labelledby="testimonials-title">
      <div className="container">
        <SectionHeading
          eyebrow="CUSTOMER VOICES"
          title="تجربه مشتریان"
          description="بازخورد مشتریان، معیار ما برای بهتر شدن است."
          id="testimonials-title"
          action={<span className={styles.sampleBadge}>نمونه نمایشی</span>}
        />

        <div className={styles.grid}>
          {testimonials.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08} className={styles.card}>
              <Quote size={22} strokeWidth={1.3} className={styles.quote} aria-hidden="true" />
              <p className={styles.text}>{item.text}</p>
              <div className={styles.footer}>
                <div className={styles.person}>
                  <span className={styles.avatar}>{item.name.slice(0, 1)}</span>
                  <span className={styles.personText}>
                    <span className={styles.name}>{item.name}</span>
                    <span className={styles.role}>{item.role}</span>
                  </span>
                </div>
                <span className={styles.stars} aria-label={`${item.rating} از ۵`}>
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star
                      key={starIndex}
                      size={12}
                      strokeWidth={1.5}
                      className={starIndex < item.rating ? styles.starOn : styles.starOff}
                    />
                  ))}
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        <p className={styles.note}>{testimonialsNote}</p>
      </div>
    </section>
  );
}

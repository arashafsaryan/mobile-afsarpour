import { BadgeCheck, MessageCircle, Microscope, Wrench } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading/SectionHeading';
import Reveal from '@/components/common/Reveal/Reveal';
import { repairSteps } from '@/data/services';
import styles from './ProcessSteps.module.css';

const icons = { MessageCircle, Microscope, Wrench, BadgeCheck };

export default function ProcessSteps() {
  return (
    <section className={styles.section}>
      <div className="container">
        <SectionHeading
          eyebrow="THE PROCESS"
          title="مسیر تعمیر دستگاه"
          description="چهار مرحله ساده، از اولین پیام تا تحویل دستگاه."
        />

        <div className={styles.steps}>
          {repairSteps.map((step, index) => {
            const Icon = icons[step.icon] || Wrench;
            return (
              <Reveal key={step.step} delay={index * 0.08} className={styles.step}>
                <span className={styles.stepNum}>{step.step}</span>
                <span className={styles.stepIcon}>
                  <Icon size={18} strokeWidth={1.7} />
                </span>
                <h3 className={styles.title}>{step.title}</h3>
                <p className={styles.text}>{step.text}</p>
                {index < repairSteps.length - 1 ? (
                  <span className={styles.connector} aria-hidden="true" />
                ) : null}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

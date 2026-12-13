import Link from 'next/link';
import { ArrowLeft, Microscope, SearchCheck, CircuitBoard, Cpu } from 'lucide-react';
import OwnerPhoto from '@/components/common/OwnerPhoto/OwnerPhoto';
import Reveal from '@/components/common/Reveal/Reveal';
import { services } from '@/data/services';
import { ownerImages } from '@/utils/assets';
import styles from './RepairFeature.module.css';

const icons = { Microscope, SearchCheck, CircuitBoard, Cpu };

export default function RepairFeature() {
  return (
    <section id="repair" className={styles.section}>
      <div className={`container ${styles.inner}`}>
        <Reveal className={styles.media}>
          <OwnerPhoto
            src={ownerImages.repair}
            alt="احمدرضا افسرپور در حال بررسی برد گوشی با میکروسکوپ در فروشگاه موبایل افسرپور"
            aspect="4 / 5"
            sizes="(max-width: 980px) 92vw, 40vw"
            objectPosition="center 30%"
          />
          <div className={styles.mediaOverlay} aria-hidden="true" />
          <div className={styles.mediaTag}>
            <Microscope size={15} strokeWidth={1.8} />
            کارگاه تعمیرات · موبایل افسرپور
          </div>
          <span className={styles.mediaIndex}>SERVICE / 01</span>
        </Reveal>

        <div className={styles.content}>
          <Reveal>
            <span className={styles.eyebrow}>REPAIR STUDIO</span>
            <h2 className={styles.title}>
              تعمیراتی که با
              <span className={styles.accent}> بررسی دقیق</span> شروع می‌شود
            </h2>
            <p className={styles.description}>
              پیش از هر تعمیر، دستگاه شما بررسی می‌شود تا علت واقعی مشکل مشخص گردد. سپس مسیر
              تعمیر و هزینه به‌صورت شفاف توضیح داده می‌شود.
            </p>
          </Reveal>

          <div className={styles.serviceList}>
            {services.map((service, index) => {
              const Icon = icons[service.icon] || Microscope;
              return (
                <Reveal key={service.slug} delay={index * 0.06}>
                  <Link href={`/services#${service.slug}`} className={styles.serviceRow}>
                    <span className={styles.serviceIcon}>
                      <Icon size={17} strokeWidth={1.7} />
                    </span>
                    <span className={styles.serviceText}>
                      <span className={styles.serviceTitle}>{service.title}</span>
                      <span className={styles.serviceSummary}>{service.summary}</span>
                    </span>
                    <ArrowLeft size={16} strokeWidth={1.8} className={styles.serviceArrow} />
                  </Link>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.1}>
            <Link href="/services" className={styles.cta}>
              مشاهده صفحه خدمات تعمیرات
              <ArrowLeft size={16} strokeWidth={1.9} />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

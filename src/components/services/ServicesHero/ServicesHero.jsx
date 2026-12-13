import { ArrowLeft, MessageCircle, Microscope } from 'lucide-react';
import OwnerPhoto from '@/components/common/OwnerPhoto/OwnerPhoto';
import { buildWhatsAppLink, serviceInquiryMessage } from '@/utils/whatsapp';
import { ownerImages } from '@/utils/assets';
import styles from './ServicesHero.module.css';

export default function ServicesHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.grid} />
        <div className={styles.glow} />
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <span className={styles.eyebrow}>
            <Microscope size={13} strokeWidth={1.9} />
            REPAIR & DIAGNOSTICS
          </span>
          <h1 className={styles.title}>
            تعمیرات تخصصی موبایل
            <span className={styles.sub}>با بررسی دقیق، پیش از هر اقدام</span>
          </h1>
          <p className={styles.lead}>
            از عیب‌یابی و بررسی مشکلات دستگاه تا تعمیرات سخت‌افزاری و نرم‌افزاری؛ در فروشگاه
            موبایل افسرپور دستگاه شما ابتدا بررسی می‌شود و سپس مسیر تعمیر توضیح داده می‌شود.
          </p>

          <div className={styles.actions}>
            <a
              href={buildWhatsAppLink(serviceInquiryMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primary}
            >
              <MessageCircle size={17} strokeWidth={1.9} />
              پرسش درباره تعمیرات
            </a>
            <a href="#services" className={styles.secondary}>
              مشاهده خدمات
              <ArrowLeft size={16} strokeWidth={1.9} />
            </a>
          </div>

          <ul className={styles.facts}>
            <li>
              <span className={styles.factNum}>۰۱</span>
              بررسی پیش از تعمیر
            </li>
            <li>
              <span className={styles.factNum}>۰۲</span>
              ابزار کارگاهی تخصصی
            </li>
            <li>
              <span className={styles.factNum}>۰۳</span>
              توضیح شفاف هزینه
            </li>
          </ul>
        </div>

        <div className={styles.visual}>
          <div className={styles.frameGlow} aria-hidden="true" />
          <OwnerPhoto
            src={ownerImages.repair}
            alt="تعمیر تخصصی موبایل با میکروسکوپ توسط احمدرضا افسرپور در دهدشت"
            aspect="4 / 5"
            priority
            sizes="(max-width: 960px) 92vw, 42vw"
            objectPosition="center 30%"
          />
          <div className={styles.tag}>
            <Microscope size={15} strokeWidth={1.8} />
            <span>کارگاه تعمیرات · دهدشت</span>
          </div>
          <span className={styles.corner} aria-hidden="true">
            AFSARPOUR SERVICE
          </span>
        </div>
      </div>
    </section>
  );
}

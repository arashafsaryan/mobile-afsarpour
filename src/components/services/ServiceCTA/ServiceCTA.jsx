import { Instagram, MessageCircle, Phone } from 'lucide-react';
import Reveal from '@/components/common/Reveal/Reveal';
import RubikaLink from '@/components/common/RubikaLink/RubikaLink';
import { getSiteInfo } from '@/lib/server/siteInfo';
import { buildWhatsAppLink, serviceInquiryMessage } from '@/utils/whatsapp';
import styles from './ServiceCTA.module.css';

export default function ServiceCTA() {
  const site = getSiteInfo();
  return (
    <section className={styles.section}>
      <div className="container">
        <Reveal className={styles.panel}>
          <div className={styles.scanline} aria-hidden="true" />
          <div className={styles.content}>
            <span className={styles.eyebrow}>SERVICE REQUEST</span>
            <h2 className={styles.title}>مشکل دستگاه را توضیح دهید</h2>
            <p className={styles.text}>
              برای بررسی اولیه، مدل گوشی و مشکل آن را در واتس‌اپ بنویسید. راهنمایی اولیه و زمان
              مراجعه اعلام می‌شود.
            </p>
          </div>
          <div className={styles.actions}>
            <a
              href={buildWhatsAppLink(serviceInquiryMessage(), site.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primary}
            >
              <MessageCircle size={18} strokeWidth={1.9} />
              درخواست بررسی دستگاه
            </a>
            <RubikaLink message={serviceInquiryMessage()} className={styles.secondary}>
              <MessageCircle size={17} strokeWidth={1.8} />
              پیام در روبیکا
            </RubikaLink>
            <a href={`tel:${site.phone}`} className={styles.secondary}>
              <Phone size={17} strokeWidth={1.8} />
              <span dir="ltr">{site.phoneDisplay}</span>
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondary}
            >
              <Instagram size={17} strokeWidth={1.8} />
              اینستاگرام
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

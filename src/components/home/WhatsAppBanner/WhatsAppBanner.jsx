import { ArrowUpLeft, MessageCircle, Phone, Send } from 'lucide-react';
import Reveal from '@/components/common/Reveal/Reveal';
import RubikaLink from '@/components/common/RubikaLink/RubikaLink';
import { getSiteInfo } from '@/lib/server/siteInfo';
import { buildWhatsAppLink, generalInquiryMessage } from '@/utils/whatsapp';
import styles from './WhatsAppBanner.module.css';

export default function WhatsAppBanner() {
  const site = getSiteInfo();
  return (
    <section className={styles.section} id="contact">
      <div className="container">
        <Reveal className={styles.panel}>
          <div className={styles.glow} aria-hidden="true" />
          <div className={styles.rings} aria-hidden="true">
            <span />
            <span />
            <span />
          </div>

          <div className={styles.content}>
            <span className={styles.eyebrow}>LET&apos;S TALK</span>
            <h2 className={styles.title}>
              انتخاب گوشی یا تعمیر دستگاه؟
              <br />
              <span className={styles.accent}>همین حالا پیام بدهید.</span>
            </h2>
            <p className={styles.text}>
              سؤال خود را در واتس‌اپ یا روبیکا بفرستید تا سریع‌تر راهنمایی بگیرید. برای تماس مستقیم
              هم شماره فروشگاه در دسترس است.
            </p>
          </div>

          <div className={styles.actions}>
            <a
              href={buildWhatsAppLink(generalInquiryMessage(), site.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primary}
            >
              <MessageCircle size={18} strokeWidth={1.9} />
              گفتگو در واتس‌اپ
              <ArrowUpLeft size={15} strokeWidth={2} />
            </a>
            <RubikaLink
              message={generalInquiryMessage()}
              className={`${styles.secondary} ${styles.rubika}`}
            >
              <Send size={16} strokeWidth={1.8} />
              گفتگو در روبیکا
            </RubikaLink>
            <a href={`tel:${site.phone}`} className={styles.secondary}>
              <Phone size={17} strokeWidth={1.8} />
              <span dir="ltr">{site.phoneDisplay}</span>
            </a>
            <span className={styles.address}>
              {site.address} · {site.hoursShort}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

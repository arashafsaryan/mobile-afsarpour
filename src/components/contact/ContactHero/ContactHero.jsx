import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import OwnerPhoto from '@/components/common/OwnerPhoto/OwnerPhoto';
import { site } from '@/config/site';
import { buildWhatsAppLink, contactInquiryMessage } from '@/utils/whatsapp';
import { ownerImages } from '@/utils/assets';
import styles from './ContactHero.module.css';

export default function ContactHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.glow} />
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <span className={styles.eyebrow}>CONTACT</span>
          <h1 className={styles.title}>
            با ما <span className={styles.accent}>در تماس</span> باشید
          </h1>
          <p className={styles.lead}>
            برای خرید، مشاوره یا تعمیر دستگاه می‌توانید تماس بگیرید یا پیام بدهید. پاسخ مستقیم از
            طرف احمدرضا افسرپور انجام می‌شود.
          </p>

          <div className={styles.actions}>
            <a href={`tel:${site.phone}`} className={styles.primary}>
              <Phone size={17} strokeWidth={1.9} />
              <span dir="ltr">{site.phoneDisplay}</span>
            </a>
            <a
              href={buildWhatsAppLink(contactInquiryMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondary}
            >
              <MessageCircle size={17} strokeWidth={1.8} />
              پیام در واتس‌اپ
            </a>
          </div>

          <ul className={styles.details}>
            <li>
              <span className={styles.detailIcon}>
                <MapPin size={15} strokeWidth={1.8} />
              </span>
              <div>
                <span className={styles.detailLabel}>آدرس فروشگاه</span>
                <span className={styles.detailValue}>{site.address}</span>
              </div>
            </li>
            <li>
              <span className={styles.detailIcon}>
                <Clock size={15} strokeWidth={1.8} />
              </span>
              <div>
                <span className={styles.detailLabel}>ساعات کاری</span>
                <span className={styles.detailValue} data-placeholder="true">
                  {site.hoursPlaceholder}
                </span>
              </div>
            </li>
          </ul>
        </div>

        <div className={styles.card}>
          <div className={styles.cardPhoto}>
            <OwnerPhoto
              src={ownerImages.hero}
              alt="احمدرضا افسرپور، مدیر فروشگاه موبایل افسرپور"
              aspect="1 / 1"
              priority
              sizes="(max-width: 900px) 60vw, 22vw"
              objectPosition="center 15%"
            />
          </div>
          <div className={styles.cardBody}>
            <span className={styles.cardName}>{site.owner}</span>
            <span className={styles.cardRole}>مدیر فروشگاه · موبایل افسرپور</span>
            <a href={`tel:${site.phone}`} className={styles.cardPhone} dir="ltr">
              {site.phoneDisplay}
            </a>
            <a
              href={buildWhatsAppLink(contactInquiryMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.cardWa}
            >
              <MessageCircle size={15} strokeWidth={1.9} />
              گفتگو در واتس‌اپ
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

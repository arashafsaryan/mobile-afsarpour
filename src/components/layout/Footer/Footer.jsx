import Link from 'next/link';
import { Instagram, MapPin, MessageCircle, Phone, ArrowUpLeft } from 'lucide-react';
import { navigation } from '@/data/navigation';
import { site } from '@/config/site';
import { buildWhatsAppLink, generalInquiryMessage } from '@/utils/whatsapp';
import styles from './Footer.module.css';

export default function Footer() {
  const year = new Intl.DateTimeFormat('fa-IR', { year: 'numeric' }).format(new Date());

  return (
    <footer className={styles.footer}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={`container ${styles.inner}`}>
        <div className={styles.top}>
          <div className={styles.brandCol}>
            <Link href="/" className={styles.brand}>
              <span className={styles.mark}>MA</span>
              <span>
                <span className={styles.brandName}>{site.name}</span>
                <span className={styles.brandSub}>MOBILE AFSARPOUR</span>
              </span>
            </Link>
            <p className={styles.about}>
              خرید و فروش انواع موبایل، فروش قطعات و لوازم جانبی، و تعمیرات تخصصی موبایل در دهدشت.
            </p>
            <div className={styles.contactList}>
              <a href={`tel:${site.phone}`} className={styles.contactItem}>
                <Phone size={15} strokeWidth={1.7} />
                <span dir="ltr">{site.phoneDisplay}</span>
              </a>
              <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className={styles.contactItem}>
                <MapPin size={15} strokeWidth={1.7} />
                <span>{site.address}</span>
              </a>
            </div>
          </div>

          <div className={styles.linkCols}>
            {navigation.footer.map((group) => (
              <div key={group.title} className={styles.linkGroup}>
                <h3 className={styles.groupTitle}>{group.title}</h3>
                <ul className={styles.list}>
                  {group.links.map((link) => (
                    <li key={link.href + link.title}>
                      <Link href={link.href} className={styles.link}>
                        {link.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.middle}>
          <p className={styles.ctaText}>برای مشاوره خرید یا تعمیر دستگاه، مستقیم پیام بدهید.</p>
          <a
            href={buildWhatsAppLink(generalInquiryMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.cta}
          >
            <MessageCircle size={17} strokeWidth={1.8} />
            واتس‌اپ موبایل افسرپور
            <ArrowUpLeft size={15} strokeWidth={1.8} />
          </a>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>
            © {year} {site.name} — کلیه حقوق محفوظ است.
          </p>
          <div className={styles.socials}>
            <a
              href={buildWhatsAppLink(generalInquiryMessage())}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="واتس‌اپ"
              className={styles.social}
            >
              <MessageCircle size={16} strokeWidth={1.7} />
            </a>
            <a
              href={`tel:${site.phone}`}
              aria-label="تماس تلفنی"
              className={styles.social}
            >
              <Phone size={16} strokeWidth={1.7} />
            </a>
            <span className={styles.socialMuted} title="شبکه اجتماعی ثبت نشده است">
              <Instagram size={16} strokeWidth={1.7} />
            </span>
          </div>
          <p className={styles.owner}>مدیریت: {site.owner}</p>
        </div>
      </div>
    </footer>
  );
}

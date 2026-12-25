import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowUpLeft,
  Clock,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import RubikaLink from '@/components/common/RubikaLink/RubikaLink';
import { navigation } from '@/data/navigation';
import { getSiteInfo } from '@/lib/server/siteInfo';
import { ownerImages } from '@/utils/assets';
import { buildWhatsAppLink, generalInquiryMessage } from '@/utils/whatsapp';
import styles from './Footer.module.css';

export default function Footer() {
  const site = getSiteInfo();
  const year = new Intl.DateTimeFormat('fa-IR', { year: 'numeric' }).format(new Date());
  const logoSrc = ownerImages.logo;

  return (
    <footer className={styles.footer}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={`container ${styles.inner}`}>
        <div className={styles.top}>
          <div className={styles.brandCol}>
            <Link href="/" className={styles.brand} aria-label={`${site.name} — صفحه اصلی`}>
              <span className={styles.mark} data-logo={Boolean(logoSrc)}>
                {logoSrc ? (
                  <Image
                    src={logoSrc}
                    alt="نشان فروشگاه موبایل افسرپور"
                    width={42}
                    height={42}
                    className={styles.logoImage}
                  />
                ) : (
                  'MA'
                )}
              </span>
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
              <a href={`mailto:${site.email}`} className={styles.contactItem}>
                <Mail size={15} strokeWidth={1.7} />
                <span dir="ltr" className={styles.emailText}>
                  {site.email}
                </span>
              </a>
              <span className={styles.contactItem}>
                <Clock size={15} strokeWidth={1.7} />
                <span>{site.hoursShort}</span>
              </span>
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
          <div className={styles.middleActions}>
            <a
              href={buildWhatsAppLink(generalInquiryMessage(), site.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.cta}
            >
              <MessageCircle size={17} strokeWidth={1.8} />
              واتس‌اپ موبایل افسرپور
              <ArrowUpLeft size={15} strokeWidth={1.8} />
            </a>
            <RubikaLink
              message={generalInquiryMessage()}
              className={`${styles.cta} ${styles.ctaRubika}`}
            >
              <Send size={16} strokeWidth={1.8} />
              روبیکا موبایل افسرپور
              <ArrowUpLeft size={15} strokeWidth={1.8} />
            </RubikaLink>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>
            © {year} {site.name} — کلیه حقوق محفوظ است.
          </p>
          <div className={styles.socials}>
            <a
              href={buildWhatsAppLink(generalInquiryMessage(), site.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="واتس‌اپ موبایل افسرپور"
              className={styles.social}
            >
              <MessageCircle size={16} strokeWidth={1.7} />
            </a>
            <RubikaLink
              message={generalInquiryMessage()}
              aria-label="روبیکا موبایل افسرپور"
              className={`${styles.social} ${styles.socialRubika}`}
            >
              <Send size={15} strokeWidth={1.7} />
            </RubikaLink>
            <a
              href={`tel:${site.phone}`}
              aria-label="تماس تلفنی"
              className={styles.social}
            >
              <Phone size={16} strokeWidth={1.7} />
            </a>
            <a
              href={`mailto:${site.email}`}
              aria-label="ارسال ایمیل به موبایل افسرپور"
              className={styles.social}
            >
              <Mail size={16} strokeWidth={1.7} />
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`اینستاگرام موبایل افسرپور (${site.instagramHandle})`}
              title={`اینستاگرام: ${site.instagramHandle}`}
              className={styles.social}
            >
              <Instagram size={16} strokeWidth={1.7} />
            </a>
          </div>
          <p className={styles.owner}>مدیریت: {site.owner}</p>
        </div>
      </div>
    </footer>
  );
}

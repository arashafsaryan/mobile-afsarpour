import { Clock, Instagram, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import OwnerPhoto from "@/components/common/OwnerPhoto/OwnerPhoto";
import RubikaLink from "@/components/common/RubikaLink/RubikaLink";
import { getSiteInfo } from "@/lib/server/siteInfo";
import { buildWhatsAppLink, contactInquiryMessage } from "@/utils/whatsapp";
import { ownerImages } from "@/utils/assets";
import styles from "./ContactHero.module.css";

export default function ContactHero() {
  const site = getSiteInfo();
  const whatsappLink = buildWhatsAppLink(contactInquiryMessage(), site.whatsapp);

  return (
    <section className={styles.hero}>
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.glow} />
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <span className={styles.eyebrow}>
            <span className={styles.eyebrowLine} />
            CONTACT & SUPPORT
          </span>

          <h1 className={styles.title}>
            ارتباط با ما
            <span className={styles.titleAccent}> ساده‌تر از همیشه</span>
          </h1>

          <p className={styles.lead}>
            برای خرید گوشی، دریافت مشاوره یا ثبت درخواست تعمیرات، از راه‌های
            ارتباطی زیر با ما در تماس باشید.             پاسخ‌گویی مستقیماً توسط {site.owner} انجام می‌شود.
          </p>

          <div className={styles.actions}>
            <a href={`tel:${site.phone}`} className={styles.primary}>
              <Phone size={18} strokeWidth={1.9} />
              <span>تماس مستقیم</span>
              <span className={styles.phoneNumber} dir="ltr">
                {site.phoneDisplay}
              </span>
            </a>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondary}
            >
              <MessageCircle size={18} strokeWidth={1.9} />
              پیام در واتس‌اپ
            </a>

            <RubikaLink
              message={contactInquiryMessage()}
              className={`${styles.secondary} ${styles.rubika}`}
            >
              <Send size={17} strokeWidth={1.9} />
              پیام در روبیکا
            </RubikaLink>

            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondary}
            >
              <Instagram size={17} strokeWidth={1.9} />
              اینستاگرام
            </a>
          </div>

          <div className={styles.details}>
            <div className={styles.detailItem}>
              <span className={styles.detailIcon}>
                <MapPin size={18} strokeWidth={1.8} />
              </span>

              <div className={styles.detailContent}>
                <span className={styles.detailLabel}>موقعیت فروشگاه</span>
                <span className={styles.detailValue}>{site.address}</span>
              </div>
            </div>

            <div className={styles.detailItem}>
              <span className={styles.detailIcon}>
                <Clock size={18} strokeWidth={1.8} />
              </span>

              <div className={styles.detailContent}>
                <span className={styles.detailLabel}>ساعات کاری</span>
                <span className={styles.detailValue}>{site.hours}</span>
              </div>
            </div>

            <div className={styles.detailItem}>
              <span className={styles.detailIcon}>
                <Mail size={18} strokeWidth={1.8} />
              </span>

              <div className={styles.detailContent}>
                <span className={styles.detailLabel}>ایمیل</span>
                <a
                  href={`mailto:${site.email}`}
                  className={`${styles.detailValue} ${styles.detailLink}`}
                  dir="ltr"
                >
                  {site.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <aside className={styles.card}>
          <div className={styles.cardPhoto}>
            <OwnerPhoto
              src={ownerImages.portrait}
              alt={`${site.owner}، مدیر فروشگاه ${site.name}`}
              aspect="1 / 1"
              priority
              sizes="(max-width: 600px) 110px, (max-width: 900px) 180px, 200px"
              objectPosition="center 15%"
            />
          </div>

          <div className={styles.cardBody}>
            <span className={styles.cardEyebrow}>DIRECT CONTACT</span>

            <span className={styles.cardName}>{site.owner}</span>

            <span className={styles.cardRole}>مدیر فروشگاه موبایل افسرپور</span>

            <a
              href={`tel:${site.phone}`}
              className={styles.cardPhone}
              dir="ltr"
            >
              {site.phoneDisplay}
            </a>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.cardWa}
            >
              <MessageCircle size={16} strokeWidth={1.9} />
              گفتگو در واتس‌اپ
            </a>

            <RubikaLink message={contactInquiryMessage()} className={styles.cardWa}>
              <Send size={15} strokeWidth={1.9} />
              گفتگو در روبیکا
            </RubikaLink>

            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.cardWa}
              dir="ltr"
            >
              <Instagram size={15} strokeWidth={1.9} />
              {site.instagramHandle}
            </a>
          </div>

          <span className={styles.cardDecoration} aria-hidden="true" />
        </aside>
      </div>
    </section>
  );
}

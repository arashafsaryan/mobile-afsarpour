import { Code2, Cpu, MessageCircle, Microscope } from "lucide-react";
import OwnerPhoto from "@/components/common/OwnerPhoto/OwnerPhoto";
import { getSiteInfo } from "@/lib/server/siteInfo";
import { buildWhatsAppLink, serviceInquiryMessage } from "@/utils/whatsapp";
import { ownerImages } from "@/utils/assets";
import styles from "./ServicesHero.module.css";

const REPAIR_IMAGE_SRC =
  ownerImages?.repair || "/images/owner/repair-workshop.webp";

export default function ServicesHero() {
  const site = getSiteInfo();
  return (
    <section className={styles.hero} aria-labelledby="services-hero-title">
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.grid} />
        <div className={styles.glow} />
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <span className={styles.eyebrow}>
            <Microscope size={13} strokeWidth={1.9} />
            REPAIR &amp; DIAGNOSTICS
          </span>

          <h1 id="services-hero-title" className={styles.title}>
            تعمیرات تخصصی موبایل
            <span className={styles.sub}>با بررسی دقیق، پیش از هر اقدام</span>
          </h1>

          <p className={styles.lead}>
            از عیب‌یابی و بررسی مشکلات دستگاه تا تعمیرات سخت‌افزاری و
            نرم‌افزاری؛ در فروشگاه موبایل افسرپور دستگاه شما ابتدا بررسی می‌شود
            و سپس مسیر تعمیر با شفافیت توضیح داده می‌شود.
          </p>

          <div className={styles.actions}>
            <a
              href={buildWhatsAppLink(serviceInquiryMessage(), site.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primary}
            >
              <MessageCircle size={17} strokeWidth={1.9} />
              <span>پرسش درباره تعمیرات</span>
            </a>

            <a href="#software-services" className={styles.secondary}>
              <Code2 size={16} strokeWidth={1.9} />
              <span>خدمات نرم‌افزاری</span>
            </a>

            <a href="#services" className={styles.secondary}>
              <Cpu size={16} strokeWidth={1.9} />
              <span>خدمات سخت‌افزاری</span>
            </a>
          </div>

          <ul className={styles.facts}>
            <li>
              <span className={styles.factNum}>۰۱</span>
              <span>بررسی پیش از تعمیر</span>
            </li>
            <li>
              <span className={styles.factNum}>۰۲</span>
              <span>ابزار کارگاهی تخصصی</span>
            </li>
            <li>
              <span className={styles.factNum}>۰۳</span>
              <span>توضیح شفاف هزینه</span>
            </li>
          </ul>
        </div>

        {/* تصویر کارگاه آزاد و محوشونده در فضا — بدون کادر و کارد */}
        <div className={styles.visual}>
          <div className={styles.frameGlow} aria-hidden="true" />

          <div className={styles.portraitFree}>
            <OwnerPhoto
              src={REPAIR_IMAGE_SRC}
              alt="تعمیر تخصصی موبایل با میکروسکوپ توسط احمدرضا افسرپور در دهدشت"
              aspect="4 / 5"
              priority
              sizes="(max-width: 1120px) 84vw, 42vw"
              objectPosition="center 24%"
            />
            <div className={styles.edgeBlend} aria-hidden="true" />
          </div>

          <div className={styles.identityLine}>
            <span className={styles.tag}>
              <Microscope
                size={14}
                strokeWidth={1.8}
                className={styles.tagIcon}
              />
              <span>کارگاه تعمیرات · دهدشت</span>
            </span>
            <span className={styles.corner}>AFSARPOUR SERVICE</span>
          </div>
        </div>
      </div>
    </section>
  );
}

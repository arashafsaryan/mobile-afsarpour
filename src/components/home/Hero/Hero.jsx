"use client";

import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Microscope,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import OwnerPhoto from "@/components/common/OwnerPhoto/OwnerPhoto";
import { useSite } from "@/components/common/SiteProvider/SiteProvider";
import { buildWhatsAppLink, generalInquiryMessage } from "@/utils/whatsapp";
import styles from "./Hero.module.css";

export default function Hero({
  portraitSrc = "/images/owner/hero-portrait.webp",
}) {
  const site = useSite();
  return (
    <section className={styles.hero} aria-label="معرفی موبایل افسرپور">
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.grid} />
        <div className={styles.amberOrb} />
        <div className={styles.goldBeam} />
        <div className={styles.vignette} />
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <div className={styles.eyebrowWrapper}>
            <span className={styles.eyebrow}>
              <span className={styles.liveDot} aria-hidden="true" />
              <Sparkles
                size={13}
                strokeWidth={1.8}
                className={styles.eyebrowIcon}
              />
              مرجع تخصصی موبایل و تعمیرات · دهدشت
            </span>
          </div>

          <h1 className={styles.title}>
            <span
              className={`${styles.titleLine} ${styles.enter}`}
              style={{ "--enter-delay": "80ms" }}
            >
              موبایل افسرپور؛
            </span>
            <span
              className={`${styles.titleLine} ${styles.enter}`}
              style={{ "--enter-delay": "140ms" }}
            >
              <span className={styles.accent}>انتخابی هوشمندانه</span>،
            </span>
            <span
              className={`${styles.titleLine} ${styles.enter}`}
              style={{ "--enter-delay": "200ms" }}
            >
              تجربه‌ای متفاوت
            </span>
          </h1>

          <p
            className={`${styles.description} ${styles.enter}`}
            style={{ "--enter-delay": "260ms" }}
          >
            خرید و فروش انواع گوشی‌های پرچمدار و اقتصادی، قطعات اورجینال و لوازم
            جانبی، همراه با تعمیرات تخصصی؛ با مشاوره مستقیم{" "}
            <strong className={styles.ownerName}>{site.owner}</strong> و
            بررسی فنی دقیق پیش از هر تصمیم.
          </p>

          <div
            className={`${styles.actions} ${styles.enter}`}
            style={{ "--enter-delay": "320ms" }}
          >
            <Link href="/products" className={styles.primaryCta}>
              <span>مشاهده محصولات</span>
              <span className={styles.ctaIconWrap}>
                <ArrowLeft size={16} strokeWidth={2.2} />
              </span>
            </Link>

            <Link href="/services" className={styles.secondaryCta}>
              <Microscope
                size={17}
                strokeWidth={1.8}
                className={styles.secondaryIcon}
              />
              <span>خدمات تعمیرات تخصصی</span>
            </Link>
          </div>

          <div
            className={`${styles.trustStrip} ${styles.enter}`}
            style={{ "--enter-delay": "380ms" }}
          >
            <div className={styles.trustItem}>
              <ShieldCheck size={15} strokeWidth={1.9} />
              <span>تضمین اصالت و سلامت فنی</span>
            </div>
            <div className={styles.trustItem}>
              <CheckCircle2 size={15} strokeWidth={1.9} />
              <span>تست کارگاهی پیش از تحویل</span>
            </div>
          </div>

          <div
            className={`${styles.quickRow} ${styles.enter}`}
            style={{ "--enter-delay": "440ms" }}
          >
            <a href={`tel:${site.phone}`} className={styles.quickItem}>
              <span className={styles.quickIcon}>
                <Phone size={13} strokeWidth={1.9} />
              </span>
              <span dir="ltr" className={styles.phoneText}>
                {site.phoneDisplay}
              </span>
            </a>

            <span className={styles.divider} aria-hidden="true" />

            <span className={styles.quickItem}>
              <span className={styles.quickIcon}>
                <MapPin size={13} strokeWidth={1.9} />
              </span>
              <span>{site.address}</span>
            </span>
          </div>
        </div>

        {/* پرتره آزاد و بدون کادر */}
        <div className={styles.visual}>
          <div className={styles.portraitAura} aria-hidden="true" />

          <div className={styles.portraitStage}>
            <div
              className={`${styles.portraitFree} ${styles.enter}`}
              style={{ "--enter-delay": "140ms" }}
            >
              <OwnerPhoto
                src={portraitSrc}
                alt={`${site.owner}، مدیر فروشگاه ${site.name} در ${site.city}`}
                priority
                aspect="4 / 5"
                sizes="(max-width: 1080px) 84vw, 42vw"
                objectPosition="center 14%"
              />
              <div className={styles.edgeBlend} aria-hidden="true" />
            </div>

            <div className={styles.identityLine}>
              <span className={styles.identityName}>{site.owner}</span>
              <span className={styles.identityRole}>
                مدیریت و کارشناس ارشد فنی
              </span>
            </div>
          </div>

          <div
            className={`${styles.repairNote} ${styles.enter}`}
            style={{ "--enter-delay": "420ms" }}
          >
            <Microscope
              size={16}
              strokeWidth={1.8}
              className={styles.noteGoldIcon}
            />
            <div>
              <span className={styles.noteTitle}>تعمیرات تخصصی موبایل</span>
              <span className={styles.noteSub}>
                عیب‌یابی میکروسکوپی و قطعات اصلی
              </span>
            </div>
          </div>

          <a
            href={buildWhatsAppLink(generalInquiryMessage(), site.whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.waNote} ${styles.enter}`}
            style={{ "--enter-delay": "480ms" }}
          >
            <MessageCircle
              size={16}
              strokeWidth={1.9}
              className={styles.noteGreenIcon}
            />
            <div>
              <span className={styles.noteTitle}>مشاوره مستقیم خرید</span>
              <span className={styles.noteSub}>گفتگو در واتس‌اپ با مدیریت</span>
            </div>
          </a>
        </div>
      </div>

      <div
        className={`${styles.scrollCue} ${styles.fadeIn}`}
        style={{ "--enter-delay": "650ms" }}
        aria-hidden="true"
      >
        <span className={styles.mouse}>
          <span className={styles.wheel} />
        </span>
        <span>کاوش کنید</span>
      </div>
    </section>
  );
}

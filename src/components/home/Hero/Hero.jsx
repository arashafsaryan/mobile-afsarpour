"use client";

import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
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
import { site } from "@/config/site";
import { buildWhatsAppLink, generalInquiryMessage } from "@/utils/whatsapp";
import styles from "./Hero.module.css";

export default function Hero({ portraitSrc = "" }) {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", prefersReduced ? "0%" : "10%"],
  );
  const copyY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", prefersReduced ? "0%" : "-5%"],
  );
  const glowScale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, prefersReduced ? 1 : 1.15],
  );

  // Interactive 3D tilt & spotlight tracking for portrait card
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 24, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 24, mass: 0.5 });

  const rotateX = useTransform(
    smoothY,
    [0, 1],
    prefersReduced ? [0, 0] : [5, -5],
  );
  const rotateY = useTransform(
    smoothX,
    [0, 1],
    prefersReduced ? [0, 0] : [-6, 6],
  );
  const sheenX = useTransform(smoothX, [0, 1], ["0%", "100%"]);
  const sheenY = useTransform(smoothY, [0, 1], ["0%", "100%"]);

  const spotlightBg = useMotionTemplate`radial-gradient(420px circle at ${sheenX} ${sheenY}, rgba(255, 214, 140, 0.16), transparent 70%)`;

  const handlePointerMove = (e) => {
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(Math.max(0, Math.min(1, x)));
    mouseY.set(Math.max(0, Math.min(1, y)));
  };

  const handlePointerLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const reveal = {
    hidden: { opacity: 0, y: 26, filter: "blur(6px)" },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.95,
        delay: 0.1 * i,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  };

  return (
    <section
      className={styles.hero}
      ref={sectionRef}
      aria-label="معرفی موبایل افسرپور"
    >
      {/* Ambient Cinematic Backdrop */}
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.noise} />
        <div className={styles.grid} />
        <div className={styles.amberOrb} />
        <div className={styles.goldBeam} />
        <div className={styles.vignette} />
      </div>

      <div className={`container ${styles.inner}`}>
        {/* Right Column: Editorial Copy & CTAs */}
        <motion.div className={styles.copy} style={{ y: copyY }}>
          <motion.div
            className={styles.eyebrowWrapper}
            custom={0}
            variants={reveal}
            initial="hidden"
            animate="visible"
          >
            <span className={styles.eyebrow}>
              <span className={styles.liveDot} aria-hidden="true" />
              <Sparkles
                size={13}
                strokeWidth={1.8}
                className={styles.eyebrowIcon}
              />
              مرجع تخصصی موبایل و تعمیرات · دهدشت
            </span>
          </motion.div>

          <h1 className={styles.title}>
            <motion.span
              className={styles.titleLine}
              custom={1}
              variants={reveal}
              initial="hidden"
              animate="visible"
            >
              موبایل افسرپور؛
            </motion.span>
            <motion.span
              className={styles.titleLine}
              custom={2}
              variants={reveal}
              initial="hidden"
              animate="visible"
            >
              <span className={styles.accent}>انتخابی هوشمندانه</span>،
            </motion.span>
            <motion.span
              className={styles.titleLine}
              custom={3}
              variants={reveal}
              initial="hidden"
              animate="visible"
            >
              تجربه‌ای متفاوت
            </motion.span>
          </h1>

          <motion.p
            className={styles.description}
            custom={4}
            variants={reveal}
            initial="hidden"
            animate="visible"
          >
            خرید و فروش انواع گوشی‌های پرچمدار و اقتصادی، قطعات اورجینال و لوازم
            جانبی، همراه با تعمیرات تخصصی؛ با مشاوره مستقیم{" "}
            <strong className={styles.ownerName}>احمدرضا افسرپور</strong> و
            بررسی فنی دقیق پیش از هر تصمیم.
          </motion.p>

          <motion.div
            className={styles.actions}
            custom={5}
            variants={reveal}
            initial="hidden"
            animate="visible"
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
          </motion.div>

          {/* Trust Pillars */}
          <motion.div
            className={styles.trustStrip}
            custom={6}
            variants={reveal}
            initial="hidden"
            animate="visible"
          >
            <div className={styles.trustItem}>
              <ShieldCheck size={15} strokeWidth={1.9} />
              <span>تضمین اصالت و سلامت فنی</span>
            </div>
            <div className={styles.trustItem}>
              <CheckCircle2 size={15} strokeWidth={1.9} />
              <span>تست کارگاهی پیش از تحویل</span>
            </div>
          </motion.div>

          {/* Quick Contact Footer */}
          <motion.div
            className={styles.quickRow}
            custom={7}
            variants={reveal}
            initial="hidden"
            animate="visible"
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
          </motion.div>
        </motion.div>

        {/* Left Column: 3D Interactive Architectural Portrait */}
        <div className={styles.visual}>
          <motion.div
            className={styles.visualGlow}
            style={{ scale: glowScale }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.15 }}
            aria-hidden="true"
          />

          <div className={styles.orbitRing} aria-hidden="true" />

          <motion.div
            ref={cardRef}
            className={styles.perspectiveStage}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            initial={{ opacity: 0, scale: 1.05, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.15, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ y: imageY }}
          >
            <motion.div
              className={styles.photoFrame}
              style={{
                rotateX,
                rotateY,
                transformPerspective: 1100,
              }}
            >
              <div className={styles.metallicRim} aria-hidden="true" />

              <OwnerPhoto
                src={portraitSrc}
                alt="احمدرضا افسرپور، مدیر فروشگاه موبایل افسرپور در دهدشت"
                priority
                aspect="4 / 5"
                sizes="(max-width: 900px) 92vw, 44vw"
                objectPosition="center 18%"
              />

              <motion.div
                className={styles.spotlightOverlay}
                style={{ background: spotlightBg }}
                aria-hidden="true"
              />
              <div className={styles.frameEdge} aria-hidden="true" />

              <div className={styles.frameCaption}>
                <span className={styles.captionName}>احمدرضا افسرپور</span>
                <span className={styles.captionRole}>
                  مدیریت و کارشناس ارشد فنی
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Floating Glass Card 1: Lab Repairs */}
          <motion.div
            className={styles.badgeCard}
            initial={{ opacity: 0, x: 20, y: 12 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.85, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className={styles.cardGlow} aria-hidden="true" />
            <span className={styles.badgeIconBox}>
              <Microscope size={18} strokeWidth={1.8} />
            </span>
            <div className={styles.badgeContent}>
              <span className={styles.badgeTitle}>تعمیرات تخصصی موبایل</span>
              <span className={styles.badgeText}>
                عیب‌یابی میکروسکوپی و قطعات اصلی
              </span>
            </div>
          </motion.div>

          {/* Floating Glass Card 2: Direct WhatsApp */}
          <motion.a
            href={buildWhatsAppLink(generalInquiryMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.waCard}
            initial={{ opacity: 0, x: -20, y: 12 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{
              duration: 0.85,
              delay: 0.85,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <span className={styles.waIconBox}>
              <MessageCircle size={18} strokeWidth={1.9} />
            </span>
            <div className={styles.badgeContent}>
              <span className={styles.badgeTitle}>مشاوره مستقیم خرید</span>
              <span className={styles.badgeText}>
                گفتگو در واتس‌اپ با مدیریت
              </span>
            </div>
          </motion.a>
        </div>
      </div>

      {/* Minimal Scroll Indicator */}
      <motion.div
        className={styles.scrollCue}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        aria-hidden="true"
      >
        <span className={styles.mouse}>
          <span className={styles.wheel} />
        </span>
        <span>کاوش کنید</span>
      </motion.div>
    </section>
  );
}

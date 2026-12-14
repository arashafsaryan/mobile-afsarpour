"use client";

import Link from "next/link";
import { useCallback, useRef } from "react";
import {
  motion,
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

const EASE_LUXURY = [0.16, 1, 0.3, 1];

export default function Hero({
  portraitSrc = "/images/owner/hero-portrait.webp",
}) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", prefersReduced ? "0%" : "5%"],
  );
  const copyY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", prefersReduced ? "0%" : "-3%"],
  );
  const auraScale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, prefersReduced ? 1 : 1.06],
  );

  const normX = useMotionValue(0);
  const normY = useMotionValue(0);

  const springX = useSpring(normX, { stiffness: 160, damping: 28, mass: 0.35 });
  const springY = useSpring(normY, { stiffness: 160, damping: 28, mass: 0.35 });

  const shiftX = useTransform(
    springX,
    [-1, 1],
    prefersReduced ? [0, 0] : [-7, 7],
  );
  const tiltY = useTransform(
    springX,
    [-1, 1],
    prefersReduced ? [0, 0] : [-2, 2],
  );
  const tiltX = useTransform(
    springY,
    [-1, 1],
    prefersReduced ? [0, 0] : [1.8, -1.8],
  );

  const handlePointerMove = useCallback(
    (e) => {
      if (prefersReduced || !stageRef.current) return;
      if (e.pointerType && e.pointerType !== "mouse") return;
      const rect = stageRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      normX.set(Math.max(-1, Math.min(1, x)));
      normY.set(Math.max(-1, Math.min(1, y)));
    },
    [normX, normY, prefersReduced],
  );

  const handlePointerLeave = useCallback(() => {
    normX.set(0);
    normY.set(0);
  }, [normX, normY]);

  const lineVariants = {
    hidden: { opacity: 0, y: prefersReduced ? 0 : 16 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: 0.05 * i,
        ease: EASE_LUXURY,
      },
    }),
  };

  return (
    <section
      className={styles.hero}
      ref={sectionRef}
      aria-label="معرفی موبایل افسرپور"
    >
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.grid} />
        <div className={styles.amberOrb} />
        <div className={styles.goldBeam} />
        <div className={styles.vignette} />
      </div>

      <div className={`container ${styles.inner}`}>
        <motion.div className={styles.copy} style={{ y: copyY }}>
          <motion.div
            className={styles.eyebrowWrapper}
            custom={0}
            variants={lineVariants}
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
              variants={lineVariants}
              initial="hidden"
              animate="visible"
            >
              موبایل افسرپور؛
            </motion.span>
            <motion.span
              className={styles.titleLine}
              custom={2}
              variants={lineVariants}
              initial="hidden"
              animate="visible"
            >
              <span className={styles.accent}>انتخابی هوشمندانه</span>،
            </motion.span>
            <motion.span
              className={styles.titleLine}
              custom={3}
              variants={lineVariants}
              initial="hidden"
              animate="visible"
            >
              تجربه‌ای متفاوت
            </motion.span>
          </h1>

          <motion.p
            className={styles.description}
            custom={4}
            variants={lineVariants}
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
            variants={lineVariants}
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

          <motion.div
            className={styles.trustStrip}
            custom={6}
            variants={lineVariants}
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

          <motion.div
            className={styles.quickRow}
            custom={7}
            variants={lineVariants}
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

        {/* پرتره آزاد و بدون کادر */}
        <div className={styles.visual}>
          <motion.div
            className={styles.portraitAura}
            style={{ scale: auraScale }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.1 }}
            aria-hidden="true"
          />

          <motion.div
            ref={stageRef}
            className={styles.portraitStage}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            initial={{ opacity: 0, y: prefersReduced ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.14, ease: EASE_LUXURY }}
            style={{ y: imageY }}
          >
            <motion.div
              className={styles.portraitFree}
              style={{
                x: shiftX,
                rotateX: tiltX,
                rotateY: tiltY,
                transformPerspective: 1000,
              }}
            >
              <OwnerPhoto
                src={portraitSrc}
                alt="احمدرضا افسرپور، مدیر فروشگاه موبایل افسرپور در دهدشت"
                priority
                aspect="4 / 5"
                sizes="(max-width: 1080px) 84vw, 42vw"
                objectPosition="center 14%"
              />
              <div className={styles.edgeBlend} aria-hidden="true" />
            </motion.div>

            <div className={styles.identityLine}>
              <span className={styles.identityName}>احمدرضا افسرپور</span>
              <span className={styles.identityRole}>
                مدیریت و کارشناس ارشد فنی
              </span>
            </div>
          </motion.div>

          <motion.div
            className={styles.repairNote}
            initial={{ opacity: 0, y: prefersReduced ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: EASE_LUXURY }}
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
          </motion.div>

          <motion.a
            href={buildWhatsAppLink(generalInquiryMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.waNote}
            initial={{ opacity: 0, y: prefersReduced ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38, ease: EASE_LUXURY }}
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
          </motion.a>
        </div>
      </div>

      <motion.div
        className={styles.scrollCue}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.65, duration: 0.55 }}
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

import Link from "next/link";
import {
  ArrowLeft,
  BatteryCharging,
  CircuitBoard,
  Droplets,
  Microscope,
  PowerOff,
  ShieldAlert,
  Smartphone,
  Wrench,
} from "lucide-react";
import OwnerPhoto from "@/components/common/OwnerPhoto/OwnerPhoto";
import Reveal from "@/components/common/Reveal/Reveal";
import { services } from "@/data/services";
import { ownerImages } from "@/utils/assets";
import styles from "./RepairFeature.module.css";

const icons = {
  Droplets,
  PowerOff,
  ShieldAlert,
  Smartphone,
  CircuitBoard,
  BatteryCharging,
  Wrench,
};
const REPAIR_IMAGE_SRC =
  ownerImages?.repair || "/images/owner/repair-workshop.webp";

export default function RepairFeature() {
  return (
    <section
      id="repair"
      className={styles.section}
      aria-labelledby="repair-feature-title"
    >
      <div className="container">
        <div className={styles.inner}>
          <Reveal className={styles.mediaColumn}>
            <div className={styles.mediaAura} aria-hidden="true" />
            <div className={styles.portraitFree}>
              <OwnerPhoto
                src={REPAIR_IMAGE_SRC}
                alt="احمدرضا افسرپور در حال بررسی برد گوشی با میکروسکوپ در فروشگاه موبایل افسرپور"
                aspect="4 / 5"
                sizes="(max-width: 1120px) 84vw, 40vw"
                objectPosition="center 26%"
              />
              <div className={styles.edgeBlend} aria-hidden="true" />
            </div>

            <div className={styles.identityLine}>
              <span className={styles.mediaTag}>
                <Microscope
                  size={15}
                  strokeWidth={1.8}
                  className={styles.tagIcon}
                  aria-hidden="true"
                />
                <span>کارگاه تعمیرات · موبایل افسرپور</span>
              </span>
              <span className={styles.mediaIndex}>SERVICE / 01</span>
            </div>
          </Reveal>

          <div className={styles.content}>
            <Reveal>
              <div className={styles.intro}>
                <span className={styles.eyebrow}>REPAIR STUDIO</span>
                <h2 id="repair-feature-title" className={styles.title}>
                  تعمیراتی که با
                  <span className={styles.accent}> بررسی دقیق</span> شروع می‌شود
                </h2>
                <p className={styles.description}>
                  پیش از هر تعمیر، دستگاه شما بررسی می‌شود تا علت واقعی مشکل
                  مشخص گردد. سپس مسیر تعمیر و هزینه به‌صورت شفاف توضیح داده
                  می‌شود.
                </p>
              </div>
            </Reveal>

            <div className={styles.serviceList}>
              {services.map((service, index) => {
                const Icon = icons[service.icon] || Microscope;
                return (
                  <Reveal key={service.slug} delay={index * 0.05}>
                    <Link
                      href={`/services#${service.slug}`}
                      className={styles.serviceRow}
                    >
                      <span className={styles.serviceIcon} aria-hidden="true">
                        <Icon size={17} strokeWidth={1.8} />
                      </span>
                      <span className={styles.serviceText}>
                        <span className={styles.serviceTitle}>
                          {service.title}
                        </span>
                        <span className={styles.serviceSummary}>
                          {service.summary}
                        </span>
                      </span>
                      <span className={styles.arrowWrap} aria-hidden="true">
                        <ArrowLeft
                          size={16}
                          strokeWidth={1.9}
                          className={styles.serviceArrow}
                        />
                      </span>
                    </Link>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={0.08}>
              <div className={styles.ctaWrap}>
                <Link href="/services" className={styles.cta}>
                  <span>مشاهده صفحه خدمات تعمیرات</span>
                  <ArrowLeft
                    size={16}
                    strokeWidth={2}
                    className={styles.ctaArrow}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

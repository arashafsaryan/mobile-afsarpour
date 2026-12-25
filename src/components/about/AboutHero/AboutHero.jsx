import { MapPin, Phone } from "lucide-react";
import OwnerPhoto from "@/components/common/OwnerPhoto/OwnerPhoto";
import { getSiteInfo } from "@/lib/server/siteInfo";
import { ownerImages } from "@/utils/assets";
import styles from "./AboutHero.module.css";

const PORTRAIT_SRC =
  ownerImages?.portrait || "/images/owner/owner-portrait.webp";

export default function AboutHero() {
  const site = getSiteInfo();
  return (
    <section className={styles.hero} aria-labelledby="about-hero-title">
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.glow} />
        <div className={styles.rings}>
          <span />
          <span />
        </div>
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <span className={styles.eyebrow}>ABOUT MOBILE AFSARPOUR</span>

          <h1 id="about-hero-title" className={styles.title}>
            یک فروشگاه،
            <br />
            یک <span className={styles.accent}>رابطه مستقیم</span>
          </h1>

          <p className={styles.lead}>
            موبایل افسرپور در دهدشت، فروشگاهی است که خرید گوشی، لوازم جانبی و
            تعمیرات را در یک نقطه جمع کرده است. مدیریت آن با {site.owner} است و
            ارتباط شما با فروشگاه، مستقیم و بدون واسطه انجام می‌شود.
          </p>

          <div className={styles.infoCards}>
            <div className={styles.infoCard}>
              <span className={styles.infoIcon} aria-hidden="true">
                <MapPin size={16} strokeWidth={1.8} />
              </span>
              <div className={styles.infoText}>
                <span className={styles.infoLabel}>موقعیت فروشگاه</span>
                <span className={styles.infoValue}>{site.address}</span>
              </div>
            </div>

            <a
              href={`tel:${site.phone}`}
              className={`${styles.infoCard} ${styles.infoLink}`}
              aria-label={`تماس با ${site.phoneDisplay}`}
            >
              <span className={styles.infoIcon} aria-hidden="true">
                <Phone size={16} strokeWidth={1.8} />
              </span>
              <div className={styles.infoText}>
                <span className={styles.infoLabel}>شماره تماس مستقیم</span>
                <span className={styles.infoValue} dir="ltr">
                  {site.phoneDisplay}
                </span>
              </div>
            </a>
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.frameGlow} aria-hidden="true" />

          <div className={styles.portraitFree}>
            <OwnerPhoto
              src={PORTRAIT_SRC}
              alt={`${site.owner}، مدیر فروشگاه موبایل افسرپور`}
              aspect="3 / 4"
              priority
              sizes="(max-width: 1120px) 84vw, 42vw"
              objectPosition="center 16%"
            />
            <div className={styles.edgeBlend} aria-hidden="true" />
          </div>

          <div className={styles.nameTag}>
            <span className={styles.nameTagRow}>{site.owner}</span>
            <span className={styles.nameTagRole}>
              مدیر فروشگاه موبایل افسرپور
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

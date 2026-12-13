import { MapPin, Phone } from 'lucide-react';
import OwnerPhoto from '@/components/common/OwnerPhoto/OwnerPhoto';
import { site } from '@/config/site';
import { ownerImages } from '@/utils/assets';
import styles from './AboutHero.module.css';

export default function AboutHero() {
  return (
    <section className={styles.hero}>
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
          <h1 className={styles.title}>
            یک فروشگاه،
            <br />
            یک <span className={styles.accent}>رابطه مستقیم</span>
          </h1>
          <p className={styles.lead}>
            موبایل افسرپور در دهدشت، فروشگاهی است که خرید گوشی، لوازم جانبی و تعمیرات را در یک
            نقطه جمع کرده است. مدیریت آن با {site.owner} است و ارتباط شما با فروشگاه، مستقیم و
            بدون واسطه انجام می‌شود.
          </p>

          <div className={styles.infoCards}>
            <div className={styles.infoCard}>
              <span className={styles.infoIcon}>
                <MapPin size={16} strokeWidth={1.8} />
              </span>
              <div>
                <span className={styles.infoLabel}>موقعیت فروشگاه</span>
                <span className={styles.infoValue}>{site.address}</span>
              </div>
            </div>
            <div className={styles.infoCard}>
              <span className={styles.infoIcon}>
                <Phone size={16} strokeWidth={1.8} />
              </span>
              <div>
                <span className={styles.infoLabel}>شماره تماس</span>
                <span className={styles.infoValue} dir="ltr">
                  {site.phoneDisplay}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.frameGlow} aria-hidden="true" />
          <OwnerPhoto
            src={ownerImages.portrait}
            alt="احمدرضا افسرپور، مدیر فروشگاه موبایل افسرپور"
            aspect="3 / 4"
            priority
            sizes="(max-width: 960px) 92vw, 42vw"
            objectPosition="center 22%"
          />
          <div className={styles.nameTag}>
            <span className={styles.nameTagRow}>{site.owner}</span>
            <span className={styles.nameTagRole}>مدیر فروشگاه</span>
          </div>
        </div>
      </div>
    </section>
  );
}

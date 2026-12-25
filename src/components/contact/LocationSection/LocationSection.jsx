import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import Reveal from '@/components/common/Reveal/Reveal';
import { getSiteInfo } from '@/lib/server/siteInfo';
import styles from './LocationSection.module.css';

export default function LocationSection() {
  const site = getSiteInfo();
  return (
    <section id="location" className={styles.section}>
      <div className="container">
        <div className={styles.grid}>
          <Reveal className={styles.mapPanel}>
            <div className={styles.mapPattern} aria-hidden="true">
              <span className={styles.road} />
              <span className={styles.road2} />
              <span className={styles.pin}>
                <MapPin size={18} strokeWidth={1.9} />
              </span>
            </div>
            <div className={styles.mapOverlay}>
              <span className={styles.mapLabel}>نقشه سایت · جای‌نما</span>
              <p className={styles.mapText}>
                نقشه دقیق فروشگاه به‌زودی در این بخش قرار می‌گیرد. تا آن زمان از لینک نقشه
                استفاده کنید.
              </p>
              <a
                href={site.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.mapLink}
              >
                <Navigation size={15} strokeWidth={1.9} />
                مشاهده موقعیت در نقشه
                <ExternalLink size={13} strokeWidth={1.9} />
              </a>
            </div>
          </Reveal>

          <div className={styles.info}>
            <Reveal>
              <span className={styles.eyebrow}>FIND US</span>
              <h2 className={styles.title}>فروشگاه در دهدشت</h2>
              <p className={styles.text}>
                {site.name} در {site.address} قرار دارد. برای پیدا کردن مسیر یا هماهنگی مراجعه،
                تماس بگیرید.
              </p>
            </Reveal>

            <Reveal delay={0.08} className={styles.rows}>
              <div className={styles.row}>
                <span className={styles.rowLabel}>آدرس</span>
                <span className={styles.rowValue}>{site.address}</span>
              </div>
              <div className={styles.row}>
                <span className={styles.rowLabel}>شهر</span>
                <span className={styles.rowValue}>
                  {site.city}، {site.province}
                </span>
              </div>
              <div className={styles.row}>
                <span className={styles.rowLabel}>ساعات کاری</span>
                <span className={styles.rowValue}>{site.hours}</span>
              </div>
              <div className={styles.row}>
                <span className={styles.rowLabel}>ایمیل</span>
                <a href={`mailto:${site.email}`} className={styles.rowValue} dir="ltr">
                  {site.email}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

import Link from 'next/link';
import { ArrowLeft, Quote } from 'lucide-react';
import OwnerPhoto from '@/components/common/OwnerPhoto/OwnerPhoto';
import Reveal from '@/components/common/Reveal/Reveal';
import { getSiteInfo } from '@/lib/server/siteInfo';
import { ownerImages } from '@/utils/assets';
import styles from './AboutFeature.module.css';

export default function AboutFeature() {
  const site = getSiteInfo();
  return (
    <section id="about" className={styles.section}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
          <Reveal>
            <span className={styles.eyebrow}>ABOUT THE FOUNDER</span>
            <h2 className={styles.title}>
              پشت هر گوشی، یک
              <span className={styles.accent}> تصمیم درست</span> لازم است
            </h2>
            <Quote className={styles.quoteIcon} size={30} strokeWidth={1.2} aria-hidden="true" />
            <p className={styles.lead}>
              من {site.owner} هستم؛ مدیر فروشگاه {site.name} در دهدشت. کار من کمک به شما برای
              انتخاب گوشی مناسب، تهیه لوازم جانبی درست و رسیدگی به مشکلات دستگاه است.
            </p>
            <p className={styles.text}>
              در این فروشگاه تلاش می‌کنم اطلاعات لازم را ساده و روشن در اختیار شما بگذارم؛ از
              مشخصات فنی گوشی تا وضعیت تعمیر دستگاه. تصمیم نهایی با شماست و من کنار شما هستم تا
              انتخاب آگاهانه‌تری داشته باشید.
            </p>

            <div className={styles.meta}>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>مدیریت فروشگاه</span>
                <span className={styles.metaValue}>{site.owner}</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>موقعیت</span>
                <span className={styles.metaValue}>{site.address}</span>
              </div>
            </div>

            <Link href="/about" className={styles.cta}>
              درباره موبایل افسرپور
              <ArrowLeft size={16} strokeWidth={1.9} />
            </Link>
          </Reveal>
        </div>

        <div className={styles.visual}>
          <Reveal className={styles.photoMain} delay={0.05}>
            <OwnerPhoto
              src={ownerImages.store}
              alt={`${site.owner} در فروشگاه ${site.name} در حال بررسی گوشی`}
              aspect="3 / 4"
              sizes="(max-width: 980px) 80vw, 36vw"
              objectPosition="center 25%"
            />
          </Reveal>
          <Reveal className={styles.photoSmall} delay={0.18}>
            <OwnerPhoto
              src={ownerImages.portrait}
              alt={`پرتره ${site.owner}، مدیر ${site.name}`}
              aspect="1 / 1"
              sizes="(max-width: 980px) 40vw, 18vw"
              objectPosition="center 20%"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

import { Quote, ArrowUpLeft } from "lucide-react";
import OwnerPhoto from "@/components/common/OwnerPhoto/OwnerPhoto";
import Reveal from "@/components/common/Reveal/Reveal";
import { getSiteInfo } from "@/lib/server/siteInfo";
import styles from "./Story.module.css";

export default function Story() {
  const site = getSiteInfo();
  return (
    <section className={styles.section}>
      <div className={`container ${styles.inner}`}>
        {/* Visual Side */}
        <Reveal className={styles.mediaColumn}>
          <div className={styles.mediaFrame}>
            <div className={styles.media}>
              <OwnerPhoto
                src="/images/owner/store.webp"
                alt={`${site.owner} در فروشگاه ${site.name} در ${site.city}`}
                aspect="4 / 5"
                sizes="(max-width: 960px) 92vw, 42vw"
                objectPosition="center 22%"
              />

              <div className={styles.imageOverlay} />

              <div className={styles.mediaCaption}>
                <span className={styles.captionDot} />
                <span>موبایل افسرپور</span>
                <span className={styles.captionDivider} />
                <span>دهدشت</span>
              </div>
            </div>

            <div className={styles.frameAccent} />
            <span className={styles.mediaIndex}>01 / OUR STORY</span>
          </div>

          <div className={styles.floatingNote}>
            <span className={styles.noteIcon}>
              <Quote size={17} strokeWidth={1.5} />
            </span>
            <div>
              <span className={styles.noteTitle}>اعتماد، فراتر از معامله</span>
              <span className={styles.noteText}>
                اولویت ما، انتخاب درست شماست.
              </span>
            </div>
          </div>
        </Reveal>

        {/* Content Side */}
        <div className={styles.content}>
          <Reveal>
            <div className={styles.eyebrowWrap}>
              <span className={styles.eyebrowLine} />
              <span className={styles.eyebrow}>OUR PHILOSOPHY</span>
            </div>

            <h2 className={styles.title}>
              فکر می‌کنم
              <span> انتخاب درست، حق شماست.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <div className={styles.quoteBlock}>
              <Quote
                size={27}
                strokeWidth={1.2}
                className={styles.quote}
                aria-hidden="true"
              />

              <p className={styles.lead}>
                هر کسی که وارد فروشگاه می‌شود، با یک نیاز مشخص آمده است؛ گاهی
                خرید گوشی جدید، گاهی تعمیر دستگاهی که سال‌ها همراه او بوده. کار
                من این است که اول خوب گوش کنم.
              </p>
            </div>

            <p className={styles.text}>
              در {site.name} تلاش می‌کنم اطلاعات فنی را ساده توضیح بدهم: تفاوت
              مدل‌ها، محدودیت‌های بودجه، و اینکه تعمیر دستگاه در چه وضعیتی قرار
              دارد. اگر گزینه‌ای مناسب نباشد، صریح می‌گویم. این رویکرد، پایه
              اعتماد مشتریان ما است.
            </p>
          </Reveal>

          <Reveal delay={0.12} className={styles.branches}>
            <div className={styles.branch}>
              <span className={styles.branchNumber}>01</span>
              <div>
                <span className={styles.branchLabel}>در فروشگاه</span>
                <p>
                  خرید و فروش موبایل، قطعات و لوازم جانبی با بررسی وضعیت دستگاه.
                </p>
              </div>
              <ArrowUpLeft className={styles.branchArrow} size={17} />
            </div>

            <div className={styles.branch}>
              <span className={styles.branchNumber}>02</span>
              <div>
                <span className={styles.branchLabel}>در کارگاه</span>
                <p>
                  عیب‌یابی و تعمیرات سخت‌افزاری و نرم‌افزاری با ابزار تخصصی.
                </p>
              </div>
              <ArrowUpLeft className={styles.branchArrow} size={17} />
            </div>
          </Reveal>

          <Reveal delay={0.16} className={styles.signature}>
            <div className={styles.signatureMark} />
            <div className={styles.signatureInfo}>
              <span className={styles.signName}>{site.owner}</span>
              <span className={styles.signRole}>
                مدیر و تعمیرکار · موبایل افسرپور
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

import { Quote } from 'lucide-react';
import OwnerPhoto from '@/components/common/OwnerPhoto/OwnerPhoto';
import Reveal from '@/components/common/Reveal/Reveal';
import { site } from '@/config/site';
import { ownerImages } from '@/utils/assets';
import styles from './Story.module.css';

export default function Story() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.inner}`}>
        <Reveal className={styles.media}>
          <OwnerPhoto
            src={ownerImages.store}
            alt="احمدرضا افسرپور در فروشگاه موبایل افسرپور در حال بررسی گوشی"
            aspect="4 / 5"
            sizes="(max-width: 960px) 92vw, 42vw"
            objectPosition="center 22%"
          />
          <span className={styles.mediaCaption}>فروشگاه موبایل افسرپور · دهدشت</span>
        </Reveal>

        <div className={styles.content}>
          <Reveal>
            <span className={styles.eyebrow}>PHILOSOPHY</span>
            <h2 className={styles.title}>فکر می‌کنم انتخاب درست، حق شماست</h2>
          </Reveal>

          <Reveal delay={0.08}>
            <Quote size={26} strokeWidth={1.2} className={styles.quote} aria-hidden="true" />
            <p className={styles.lead}>
              هر کسی که وارد فروشگاه می‌شود، با یک نیاز مشخص آمده است؛ گاهی خرید گوشی جدید، گاهی
              تعمیر دستگاهی که سال‌ها همراه او بوده. کار من این است که اول خوب گوش کنم.
            </p>
            <p className={styles.text}>
              در {site.name} تلاش می‌کنم اطلاعات فنی را ساده توضیح بدهم: تفاوت مدل‌ها، محدودیت‌های
              بودجه، و اینکه تعمیر دستگاه در چه وضعیتی قرار دارد. اگر گزینه‌ای مناسب نباشد، صریح
              می‌گویم. این رویکرد، پایه اعتماد مشتریان ما است.
            </p>
          </Reveal>

          <Reveal delay={0.12} className={styles.branches}>
            <div className={styles.branch}>
              <span className={styles.branchLabel}>در فروشگاه</span>
              <p>خرید و فروش موبایل، قطعات و لوازم جانبی با بررسی وضعیت دستگاه.</p>
            </div>
            <div className={styles.branch}>
              <span className={styles.branchLabel}>در کارگاه</span>
              <p>عیب‌یابی و تعمیرات سخت‌افزاری و نرم‌افزاری با ابزار تخصصی.</p>
            </div>
          </Reveal>

          <Reveal delay={0.16} className={styles.signature}>
            <span className={styles.signName}>{site.owner}</span>
            <span className={styles.signRole}>مدیر و تعمیرکار · موبایل افسرپور</span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

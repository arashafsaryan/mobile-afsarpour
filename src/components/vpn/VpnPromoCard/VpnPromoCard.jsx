import Link from 'next/link';
import { ArrowLeft, Globe, ShieldCheck, Wifi, Zap } from 'lucide-react';
import Reveal from '@/components/common/Reveal/Reveal';
import styles from './VpnPromoCard.module.css';

/** Full-width promo card in the shop page that leads to the VPN page. */
export default function VpnPromoCard() {
  return (
    <Reveal className={styles.wrap}>
      <Link href="/vpn" className={styles.card} aria-label="مشاهده صفحه فروش فیلترشکن">
        <span className={styles.aurora} aria-hidden="true" />
        <span className={styles.grid} aria-hidden="true" />

        <span className={styles.iconWrap} aria-hidden="true">
          <span className={styles.ring} />
          <span className={styles.icon}>
            <Wifi size={28} strokeWidth={1.8} />
          </span>
        </span>

        <span className={styles.copy}>
          <span className={styles.eyebrow}>
            <span className={styles.liveDot} aria-hidden="true" />
            NEW · VPN
          </span>
          <span className={styles.title}>فیلترشکن پرسرعت V2Ray و WireGuard</span>
          <span className={styles.text}>
            از ۱۰ گیگ تا نامحدود؛ اتصال امن و پایدار برای موبایل و کامپیوتر. سفارش در واتس‌اپ و
            روبیکا.
          </span>
          <span className={styles.chips}>
            <span className={styles.chip}>
              <Zap size={13} strokeWidth={2} aria-hidden="true" />
              V2Ray
            </span>
            <span className={styles.chip}>
              <ShieldCheck size={13} strokeWidth={2} aria-hidden="true" />
              WireGuard
            </span>
            <span className={styles.chip}>
              <Globe size={13} strokeWidth={2} aria-hidden="true" />
              بدون محدودیت سرعت
            </span>
          </span>
        </span>

        <span className={styles.cta}>
          مشاهده و خرید
          <ArrowLeft size={17} strokeWidth={2} aria-hidden="true" />
        </span>
      </Link>
    </Reveal>
  );
}

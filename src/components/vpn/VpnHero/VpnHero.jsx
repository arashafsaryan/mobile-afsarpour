import { ArrowLeft, Gauge, Globe, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import RubikaLink from '@/components/common/RubikaLink/RubikaLink';
import { getSiteInfo } from '@/lib/server/siteInfo';
import { buildWhatsAppLink, vpnHelpMessage } from '@/utils/whatsapp';
import styles from './VpnHero.module.css';

const helpMessage = vpnHelpMessage();

export default function VpnHero() {
  const site = getSiteInfo();
  return (
    <section className={styles.hero} aria-labelledby="vpn-hero-title">
      <div className={styles.backdrop} aria-hidden="true">
        <span className={styles.orbOne} />
        <span className={styles.orbTwo} />
        <span className={styles.grid} />
        <span className={styles.beam} />
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <span className={styles.eyebrow}>
            <span className={styles.liveDot} aria-hidden="true" />
            VPN · SECURE &amp; FAST
          </span>

          <h1 id="vpn-hero-title" className={styles.title}>
            فیلترشکن پرسرعت
            <span className={styles.accent}>بدون محدودیت، با اتصال پایدار</span>
          </h1>

          <p className={styles.lead}>
            فیلترشکن‌های V2Ray و WireGuard با حجم از ۱۰ گیگ تا نامحدود. پلن مناسب خود را انتخاب کنید
            و سفارش را در واتس‌اپ یا روبیکا ثبت کنید.
          </p>

          <div className={styles.actions}>
            <a href="#plans" className={styles.primary}>
              <Sparkles size={17} strokeWidth={1.9} aria-hidden="true" />
              انتخاب پلن و خرید
              <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" className={styles.arrow} />
            </a>
            <a
              href={buildWhatsAppLink(helpMessage, site.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondary}
            >
              <Globe size={16} strokeWidth={1.8} aria-hidden="true" />
              مشاوره در واتس‌اپ
            </a>
            <RubikaLink message={helpMessage} className={styles.rubika}>
              <ShieldCheck size={16} strokeWidth={1.8} aria-hidden="true" />
              مشاوره در روبیکا
            </RubikaLink>
          </div>

          <ul className={styles.facts}>
            <li>
              <Zap size={15} strokeWidth={2} aria-hidden="true" />
              اتصال سریع
            </li>
            <li>
              <ShieldCheck size={15} strokeWidth={2} aria-hidden="true" />
              امن و پایدار
            </li>
            <li>
              <Gauge size={15} strokeWidth={2} aria-hidden="true" />
              از ۱۰ گیگ تا نامحدود
            </li>
          </ul>
        </div>

        <div className={styles.visual} aria-hidden="true">
          <div className={styles.radar}>
            <span className={styles.radarRing} />
            <span className={styles.radarRing} />
            <span className={styles.radarRing} />
            <span className={styles.radarCore}>
              <Globe size={40} strokeWidth={1.5} />
            </span>
          </div>

          <div className={styles.signalCard}>
            <div className={styles.signalHead}>
              <span className={styles.signalDot} />
              <span>اتصال برقرار است</span>
              <span className={styles.signalTag} dir="ltr">
                LIVE
              </span>
            </div>
            <div className={styles.bars}>
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className={styles.signalFoot}>
              <span dir="ltr">V2Ray</span>
              <span dir="ltr">WireGuard</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  Apple,
  BatteryCharging,
  Check,
  CircuitBoard,
  Droplets,
  MessageCircle,
  PowerOff,
  RefreshCw,
  Send,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  UserRound,
  Wrench,
} from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading/SectionHeading';
import Reveal from '@/components/common/Reveal/Reveal';
import RubikaLink from '@/components/common/RubikaLink/RubikaLink';
import { getSiteInfo } from '@/lib/server/siteInfo';
import { services } from '@/data/services';
import { resolveServiceImage } from '@/utils/serviceImages';
import { buildWhatsAppLink, serviceInquiryMessage } from '@/utils/whatsapp';
import styles from './ServiceGrid.module.css';

const icons = {
  Apple,
  BatteryCharging,
  CircuitBoard,
  Droplets,
  PowerOff,
  RefreshCw,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  UserRound,
  Wrench,
};

const toPersianNumber = (value) =>
  String(value).replace(/\d/g, (digit) => '۰۱۲۳۴۵۶۷۸۹'[Number(digit)]);

export default function ServiceGrid({
  items = services,
  id = 'services',
  eyebrow = 'WHAT WE DO',
  title = 'خدمات تعمیرات',
  description = 'خدمات در سطح عمومی و بر اساس بررسی دستگاه ارائه می‌شود. برای شرایط دقیق دستگاه خود، تماس بگیرید.',
  note = '',
}) {
  const site = getSiteInfo();
  return (
    <section id={id} className={styles.section}>
      <div className="container">
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />

        <div className={styles.grid}>
          {items.map((service, index) => {
            const Icon = icons[service.icon] || Wrench;
            const image = resolveServiceImage(service.image);
            const number = toPersianNumber(String(index + 1).padStart(2, '0'));

            return (
              <Reveal key={service.slug} delay={index * 0.05} className={styles.cardWrap}>
                <article id={service.slug} className={styles.card}>
                  <Link
                    href={`/services/${service.slug}`}
                    className={`${styles.media} ${styles.mediaLink}`}
                    aria-label={`جزئیات ${service.title}`}
                  >
                    {image ? (
                      <Image
                        src={image}
                        alt={`${service.title} در موبایل افسرپور`}
                        fill
                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
                        className={styles.image}
                      />
                    ) : (
                      <div className={styles.placeholder} aria-hidden="true">
                        <Icon size={46} strokeWidth={1.2} />
                      </div>
                    )}
                    <span className={styles.index}>{number}</span>
                  </Link>

                  <div className={styles.body}>
                    <div className={styles.head}>
                      <span className={styles.icon} aria-hidden="true">
                        <Icon size={20} strokeWidth={1.6} />
                      </span>
                      <h3 className={styles.title}>
                        <Link href={`/services/${service.slug}`} className={styles.titleLink}>
                          {service.title}
                        </Link>
                      </h3>
                    </div>

                    <p className={styles.summary}>{service.summary}</p>

                    <ul className={styles.points}>
                      {service.points.map((point) => (
                        <li key={point}>
                          <Check size={13} strokeWidth={2.6} aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <Link href={`/services/${service.slug}`} className={styles.detailsLink}>
                      <span>مطالعه جزئیات و راهنمای این خدمت</span>
                      <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
                    </Link>

                    <div className={styles.actions}>
                      <a
                        href={buildWhatsAppLink(serviceInquiryMessage(service.title), site.whatsapp)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.whatsapp}
                        aria-label={`پرسش درباره ${service.title} در واتس‌اپ`}
                      >
                        <MessageCircle size={15} strokeWidth={1.9} aria-hidden="true" />
                        پیام در واتس‌اپ
                      </a>
                      <RubikaLink
                        message={serviceInquiryMessage(service.title)}
                        className={styles.rubika}
                        aria-label={`پرسش درباره ${service.title} در روبیکا`}
                      >
                        <Send size={14} strokeWidth={1.9} aria-hidden="true" />
                        پیام در روبیکا
                      </RubikaLink>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {note ? (
          <Reveal delay={0.08}>
            <p className={styles.note}>
              <Wrench size={18} strokeWidth={1.9} aria-hidden="true" />
              <span>{note}</span>
            </p>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}

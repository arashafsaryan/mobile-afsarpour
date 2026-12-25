'use client';

import { useState } from 'react';
import {
  Check,
  Globe,
  Infinity as InfinityIcon,
  MessageCircle,
  Send,
  ShieldCheck,
  Wifi,
  Zap,
} from 'lucide-react';
import RubikaLink from '@/components/common/RubikaLink/RubikaLink';
import { useSite } from '@/components/common/SiteProvider/SiteProvider';
import { vpnContent, vpnPlans as defaultPlans } from '@/data/vpn';
import { formatNumber } from '@/utils/format';
import { buildWhatsAppLink, vpnOrderMessage } from '@/utils/whatsapp';
import styles from './VpnPlans.module.css';

const icons = { Zap, ShieldCheck };
const planRgb = {
  v2ray: '56, 189, 248',
  wireguard: '45, 212, 191',
};

const isUnlimited = (tier) => tier.label === 'نامحدود';

export default function VpnPlans({ plans = defaultPlans, content = vpnContent }) {
  const site = useSite();
  const safePlans = Array.isArray(plans) && plans.length > 0 ? plans : defaultPlans;
  const copy = { ...vpnContent, ...(content || {}) };
  const [selected, setSelected] = useState(() =>
    Object.fromEntries(safePlans.map((plan) => [plan.slug, 0])),
  );

  return (
    <section id="plans" className={styles.section} aria-labelledby="vpn-plans-title">
      <div className="container">
        <div className={styles.head}>
          {copy.eyebrow ? <span className={styles.eyebrow}>{copy.eyebrow}</span> : null}
          <h2 id="vpn-plans-title" className={styles.heading}>
            {copy.heading}
          </h2>
          {copy.lead ? <p className={styles.lead}>{copy.lead}</p> : null}
        </div>

        <div className={styles.grid}>
          {safePlans.map((plan) => {
            const Icon = icons[plan.icon] || Zap;
            const activeIndex = selected[plan.slug] ?? 0;
            const tier = plan.tiers[activeIndex];
            const message = vpnOrderMessage(plan, tier);

            return (
              <article
                key={plan.slug}
                className={styles.card}
                style={{ '--plan-rgb': planRgb[plan.slug] || planRgb.v2ray }}
              >
                <span className={styles.cardGlow} aria-hidden="true" />

                <header className={styles.cardHead}>
                  <span className={styles.icon} aria-hidden="true">
                    <Icon size={24} strokeWidth={1.8} />
                  </span>
                  <div className={styles.nameWrap}>
                    <span className={styles.latin} dir="ltr">
                      {plan.latin}
                    </span>
                    <h3 className={styles.name}>{plan.name}</h3>
                  </div>
                  <span className={styles.badge}>
                    <span className={styles.badgeDot} aria-hidden="true" />
                    {plan.badge}
                  </span>
                </header>

                <p className={styles.tagline}>{plan.tagline}</p>

                <ul className={styles.tiers} role="listbox" aria-label={`انتخاب حجم ${plan.name}`}>
                  {plan.tiers.map((item, index) => {
                    const active = index === activeIndex;
                    return (
                      <li key={item.label} role="option" aria-selected={active}>
                        <button
                          type="button"
                          tabIndex={active ? 0 : -1}
                          className={styles.tier}
                          data-active={active}
                          onClick={() =>
                            setSelected((current) => ({ ...current, [plan.slug]: index }))
                          }
                        >
                          <span className={styles.tierVol}>
                            {isUnlimited(item) ? (
                              <InfinityIcon size={16} strokeWidth={1.9} aria-hidden="true" />
                            ) : (
                              <Wifi size={14} strokeWidth={1.9} aria-hidden="true" />
                            )}
                            {item.label}
                          </span>
                          <span className={styles.tierPrice}>
                            {formatNumber(item.price)}
                            <small>تومان</small>
                          </span>
                          <span className={styles.tierMark} aria-hidden="true">
                            {active ? <Check size={13} strokeWidth={3} /> : null}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>

                <ul className={styles.features}>
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <Check size={13} strokeWidth={2.4} aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className={styles.summary} aria-live="polite">
                  <span className={styles.summaryLabel}>انتخاب شما</span>
                  <span className={styles.summaryValue}>
                    <strong>{tier.label}</strong>
                    <b>
                      {formatNumber(tier.price)} <small>تومان</small>
                    </b>
                  </span>
                </div>

                <div className={styles.actions}>
                  <a
                    href={buildWhatsAppLink(message, site.whatsapp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.whatsapp}
                    aria-label={`سفارش ${plan.name} ${tier.label} در واتس‌اپ`}
                  >
                    <MessageCircle size={17} strokeWidth={1.9} aria-hidden="true" />
                    سفارش در واتس‌اپ
                  </a>
                  <RubikaLink
                    message={message}
                    className={styles.rubika}
                    aria-label={`سفارش ${plan.name} ${tier.label} در روبیکا`}
                  >
                    <Send size={15} strokeWidth={1.9} aria-hidden="true" />
                    سفارش در روبیکا
                  </RubikaLink>
                </div>
              </article>
            );
          })}
        </div>

        {copy.note ? (
          <p className={styles.note}>
            <Globe size={16} strokeWidth={1.8} aria-hidden="true" />
            <span>{copy.note}</span>
          </p>
        ) : null}
      </div>
    </section>
  );
}

'use client';

import { useState } from 'react';
import { Check, Copy, MessageCircle, Phone, Send } from 'lucide-react';
import RubikaLink from '@/components/common/RubikaLink/RubikaLink';
import { useSite } from '@/components/common/SiteProvider/SiteProvider';
import { buildWhatsAppLink, productInquiryMessage } from '@/utils/whatsapp';
import { formatNumber } from '@/utils/format';
import styles from './ProductActions.module.css';

export default function ProductActions({ product }) {
  const site = useSite();
  const [copied, setCopied] = useState(false);
  const productUrl = `${site.url}/products/${product.slug}`;
  const rubikaMessage = productInquiryMessage(product, productUrl);

  const order = () => {
    const url = typeof window !== 'undefined' ? window.location.href : productUrl;
    window.open(
      buildWhatsAppLink(productInquiryMessage(product, url), site.whatsapp),
      '_blank',
      'noopener,noreferrer',
    );
  };

  const copyLink = async () => {
    const url = typeof window !== 'undefined' ? window.location.href : productUrl;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch (error) {
      setCopied(false);
    }
  };

  return (
    <div className={styles.actions}>
      <div className={styles.mainRow}>
        <button
          type="button"
          className={styles.order}
          onClick={order}
          disabled={!product.inStock}
          aria-label={`سفارش ${product.name} در واتس‌اپ`}
        >
          <MessageCircle size={18} strokeWidth={1.9} />
          {product.inStock ? 'ثبت سفارش در واتس‌اپ' : 'ناموجود — پرسش موجودی'}
        </button>
        <a href={`tel:${site.phone}`} className={styles.call} aria-label="تماس تلفنی با فروشگاه">
          <Phone size={17} strokeWidth={1.8} />
        </a>
      </div>

      <RubikaLink
        message={rubikaMessage}
        className={styles.rubikaOrder}
        aria-label={`ثبت سفارش ${product.name} در روبیکا`}
      >
        <Send size={17} strokeWidth={1.9} aria-hidden="true" />
        {product.inStock ? 'ثبت سفارش در روبیکا' : 'پرسش موجودی در روبیکا'}
      </RubikaLink>

      <div className={styles.secondaryRow}>
        <button type="button" className={styles.copy} onClick={copyLink}>
          {copied ? <Check size={14} strokeWidth={2.2} /> : <Copy size={14} strokeWidth={1.8} />}
          {copied ? 'لینک کپی شد' : 'کپی لینک محصول'}
        </button>
        <span className={styles.note}>پرداخت آنلاین ندارد؛ سفارش در واتس‌اپ یا روبیکا نهایی می‌شود.</span>
      </div>

      <p className={styles.priceNote}>
        قیمت: {formatNumber(product.price)} تومان — برای تأیید موجودی و قیمت نهایی، در واتس‌اپ یا
        روبیکا پیام بدهید.
      </p>
    </div>
  );
}

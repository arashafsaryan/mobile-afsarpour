'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Expand } from 'lucide-react';
import ProductArt from '@/components/common/ProductArt/ProductArt';
import { toPersianDigits } from '@/utils/format';
import styles from './ProductGallery.module.css';

const views = [
  { id: 'front', label: 'نمای اصلی', zoom: 1, rotate: 0 },
  { id: 'detail', label: 'جزئیات', zoom: 1.55, rotate: 0 },
  { id: 'angle', label: 'زاویه', zoom: 1.12, rotate: -7 },
];

export default function ProductGallery({ product }) {
  const photos = (product.images || []).filter((image) => image?.url);
  const [active, setActive] = useState(0);

  if (photos.length > 0) {
    const safeIndex = Math.min(active, photos.length - 1);
    const current = photos[safeIndex];

    return (
      <div className={styles.gallery}>
        <div className={styles.stage}>
          <span className={styles.stageLabel}>PRODUCT PHOTO</span>
          <span className={styles.counter}>{`${safeIndex + 1} / ${photos.length}`}</span>
          <AnimatePresence mode="wait">
            <motion.div
              key={current.url}
              className={`${styles.artLayer} ${styles.photoLayer}`}
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <Image
                src={current.url}
                alt={`${product.name} — تصویر ${toPersianDigits(safeIndex + 1)}`}
                fill
                sizes="(max-width: 900px) 92vw, 520px"
                className={styles.photo}
                priority={safeIndex === 0}
              />
            </motion.div>
          </AnimatePresence>
          {photos.length > 1 ? (
            <span className={styles.zoomHint}>
              <Expand size={12} strokeWidth={1.9} />
              برای دیدن تصویرهای دیگر، تصویرهای زیر را انتخاب کنید
            </span>
          ) : null}
        </div>

        {photos.length > 1 ? (
          <div
            className={styles.thumbs}
            style={{ gridTemplateColumns: `repeat(${photos.length}, minmax(0, 1fr))` }}
            role="tablist"
            aria-label="تصاویر محصول"
          >
            {photos.map((photo, index) => (
              <button
                key={photo.url}
                type="button"
                role="tab"
                aria-selected={safeIndex === index}
                aria-label={`تصویر ${toPersianDigits(index + 1)}`}
                className={styles.thumb}
                data-active={safeIndex === index}
                onClick={() => setActive(index)}
              >
                <span className={`${styles.thumbArt} ${styles.thumbArtPhoto}`}>
                  <Image
                    src={photo.url}
                    alt=""
                    fill
                    sizes="140px"
                    className={styles.thumbPhoto}
                  />
                </span>
                <span className={styles.thumbLabel}>تصویر {toPersianDigits(index + 1)}</span>
              </button>
            ))}
          </div>
        ) : null}
      </div>
    );
  }

  const view = views[active];

  return (
    <div className={styles.gallery}>
      <div className={styles.stage}>
        <span className={styles.stageGlow} aria-hidden="true" />
        <span className={styles.stageLabel}>STUDIO VIEW</span>
        <span className={styles.counter}>{`${active + 1} / ${views.length}`}</span>
        <AnimatePresence mode="wait">
          <motion.div
            key={view.id}
            className={styles.artLayer}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              className={styles.artTransform}
              style={{ transform: `scale(${view.zoom}) rotate(${view.rotate}deg)` }}
            >
              <ProductArt type={product.art} accent={product.accent} />
            </div>
          </motion.div>
        </AnimatePresence>
        <span className={styles.zoomHint}>
          <Expand size={12} strokeWidth={1.9} />
          برای تغییر نما، تصویرهای زیر را انتخاب کنید
        </span>
      </div>

      <div className={styles.thumbs} role="tablist" aria-label="نمای محصول">
        {views.map((item, index) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active === index}
            className={styles.thumb}
            data-active={active === index}
            onClick={() => setActive(index)}
          >
            <span className={styles.thumbArt}>
              <ProductArt type={product.art} accent={product.accent} />
            </span>
            <span className={styles.thumbLabel}>{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

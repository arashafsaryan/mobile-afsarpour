'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Expand } from 'lucide-react';
import ProductArt from '@/components/common/ProductArt/ProductArt';
import styles from './ProductGallery.module.css';

const views = [
  { id: 'front', label: 'نمای اصلی', zoom: 1, rotate: 0 },
  { id: 'detail', label: 'جزئیات', zoom: 1.55, rotate: 0 },
  { id: 'angle', label: 'زاویه', zoom: 1.12, rotate: -7 },
];

export default function ProductGallery({ product }) {
  const [active, setActive] = useState(0);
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

'use client';

import Image from 'next/image';
import { useState } from 'react';
import styles from './OwnerPhoto.module.css';

/**
 * Owner photograph with a graceful, brand-consistent fallback.
 * Drop the original photos into /public/images/owner/ (see README) to replace the plate.
 */
export default function OwnerPhoto({
  src,
  alt,
  sizes = '(max-width: 900px) 100vw, 45vw',
  priority = false,
  aspect = '3 / 4',
  className = '',
  objectPosition = 'center top',
  monogram = 'MA',
  caption,
}) {
  const [failed, setFailed] = useState(false);
  const showPlate = failed || !src;

  return (
    <figure
      className={`${styles.frame} ${className}`}
      style={{ '--photo-aspect': aspect }}
      data-fallback={showPlate ? 'true' : 'false'}
    >
      {!showPlate ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={styles.image}
          style={{ objectPosition }}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className={styles.plate} role="img" aria-label={alt}>
          <span className={styles.monogram}>{monogram}</span>
          <span className={styles.plateLabel}>MOBILE AFSARPOUR</span>
        </div>
      )}
      {caption ? <figcaption className={styles.caption}>{caption}</figcaption> : null}
    </figure>
  );
}

'use client';

import { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ImagePlus,
  Info,
  RefreshCw,
  Star,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import AdminAlert from '@/components/admin/ui/AdminAlert/AdminAlert';
import AdminBadge from '@/components/admin/ui/AdminBadge/AdminBadge';
import { getImageFileError } from '@/lib/admin/validation';
import { uploadProductImage } from '@/services/admin/productService';
import { formatFileSize, toPersianDigits } from '@/utils/admin/formatPrice';
import {
  ALLOWED_IMAGE_TYPES,
  PRODUCT_LIMITS,
} from '@/utils/admin/productHelpers';
import styles from './ProductImageManager.module.css';

/**
 * Product image picker for the admin form. Supports 1–3 images, previews,
 * primary image selection, ordering, replacement and removal.
 * Files are uploaded to the server and served from /api/uploads/*.
 */
export default function ProductImageManager({ images = [], onChange, error = null }) {
  const [feedback, setFeedback] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const addInputRef = useRef(null);
  const replaceInputRef = useRef(null);
  const replaceIndexRef = useRef(null);

  const maxImages = PRODUCT_LIMITS.MAX_IMAGES;
  const remaining = Math.max(0, maxImages - images.length);

  const handleFiles = async (fileList, replaceAt = null) => {
    if (uploading) return;
    const files = Array.from(fileList || []);
    if (files.length === 0) return;

    if (replaceAt === null && remaining === 0) {
      setFeedback({ tone: 'warning', message: 'حداکثر ۳ تصویر برای هر محصول مجاز است.' });
      return;
    }

    const accepted = [];
    const problems = [];

    files.forEach((file, index) => {
      if (replaceAt !== null && index > 0) return;
      if (replaceAt === null && accepted.length >= remaining) {
        problems.push('تعداد تصاویر بیشتر از حد مجاز (۳ تصویر) بود.');
        return;
      }
      const fileError = getImageFileError(file);
      if (fileError) {
        problems.push(`«${file.name}»: ${fileError}`);
        return;
      }
      accepted.push(file);
    });

    if (accepted.length === 0) {
      setFeedback({ tone: 'danger', message: problems.join(' ') });
      return;
    }

    setUploading(true);
    try {
      const uploaded = [];
      for (const file of accepted) {
        // Upload one by one so a single bad file does not hide earlier successes.
        // eslint-disable-next-line no-await-in-loop
        uploaded.push(await uploadProductImage(file));
      }

      if (replaceAt !== null) {
        const next = [...images];
        next[replaceAt] = uploaded[0];
        onChange(next);
        setFeedback({ tone: 'success', message: 'تصویر انتخاب‌شده جایگزین و روی سرور ذخیره شد.' });
      } else {
        onChange([...images, ...uploaded]);
        setFeedback({
          tone: problems.length ? 'warning' : 'success',
          message: problems.length
            ? `${toPersianDigits(uploaded.length)} تصویر ذخیره شد. ${problems.join(' ')}`
            : `${toPersianDigits(uploaded.length)} تصویر ذخیره شد. تصویر اول تصویر اصلی محصول است.`,
        });
      }
    } catch (uploadError) {
      setFeedback({
        tone: 'danger',
        message: uploadError?.message || 'بارگذاری تصویر ممکن نشد. دوباره تلاش کنید.',
      });
    } finally {
      setUploading(false);
    }
  };

  const openAddPicker = () => {
    if (remaining === 0) {
      setFeedback({ tone: 'warning', message: 'حداکثر ۳ تصویر برای هر محصول مجاز است.' });
      return;
    }
    addInputRef.current?.click();
  };

  const openReplacePicker = (index) => {
    replaceIndexRef.current = index;
    replaceInputRef.current?.click();
  };

  const handleAddChange = (event) => {
    handleFiles(event.target.files, null);
    event.target.value = '';
  };

  const handleReplaceChange = (event) => {
    const index = replaceIndexRef.current;
    if (index !== null) handleFiles(event.target.files, index);
    replaceIndexRef.current = null;
    event.target.value = '';
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setDragging(false);
    if (uploading) return;
    if (remaining === 0) {
      setFeedback({ tone: 'warning', message: 'حداکثر ۳ تصویر برای هر محصول مجاز است.' });
      return;
    }
    handleFiles(event.dataTransfer.files, null);
  };

  const setAsMain = (index) => {
    if (index === 0) return;
    const chosen = images[index];
    onChange([chosen, ...images.filter((_, itemIndex) => itemIndex !== index)]);
    setFeedback({ tone: 'success', message: `«${chosen.name}» به‌عنوان تصویر اصلی انتخاب شد.` });
  };

  const moveImage = (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= images.length) return;
    const next = [...images];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  };

  const removeImage = (index) => {
    onChange(images.filter((_, itemIndex) => itemIndex !== index));
    setFeedback({ tone: 'info', message: 'تصویر از محصول حذف شد.' });
  };

  return (
    <div className={styles.manager}>
      <div className={styles.header}>
        <div className={styles.headerText}>
          <span className={styles.title}>
            تصاویر محصول
            <span className={styles.required} aria-hidden="true">
              *
            </span>
          </span>
          <span className={styles.subtitle}>
            حداکثر ۳ تصویر واقعی از دستگاه. اولین تصویر، تصویر اصلی کارت محصول است.
          </span>
        </div>
        <AdminBadge tone={images.length === maxImages ? 'accent' : 'neutral'}>
          {toPersianDigits(images.length)} از {toPersianDigits(maxImages)} تصویر
        </AdminBadge>
      </div>

      <div className={styles.notice}>
        <Info size={15} strokeWidth={1.9} aria-hidden="true" />
        <span>
          تصاویر بلافاصله روی سرور ذخیره می‌شوند و در فروشگاه عمومی نمایش داده خواهند شد.
          {uploading ? ' در حال بارگذاری تصویر…' : ''}
        </span>
      </div>

      {feedback ? (
        <AdminAlert
          tone={feedback.tone}
          onDismiss={() => setFeedback(null)}
          dismissLabel="بستن پیام تصاویر"
        >
          {feedback.message}
        </AdminAlert>
      ) : null}

      {error ? (
        <p className={styles.error} role="alert">
          {error}
        </p>
      ) : null}

      <input
        ref={addInputRef}
        type="file"
        accept={ALLOWED_IMAGE_TYPES.join(',')}
        multiple
        className={styles.hiddenInput}
        onChange={handleAddChange}
        tabIndex={-1}
        aria-hidden="true"
      />
      <input
        ref={replaceInputRef}
        type="file"
        accept={ALLOWED_IMAGE_TYPES.join(',')}
        className={styles.hiddenInput}
        onChange={handleReplaceChange}
        tabIndex={-1}
        aria-hidden="true"
      />

      {images.length > 0 ? (
        <ul className={styles.grid}>
          {images.map((image, index) => {
            const isMain = index === 0;
            return (
              <li key={image.id} className={styles.item} data-main={isMain}>
                <div className={styles.preview}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={image.url} alt={`پیش‌نمایش ${image.name}`} className={styles.image} />
                  <span className={styles.indexBadge}>
                    {toPersianDigits(index + 1)}
                  </span>
                  {isMain ? (
                    <span className={styles.mainBadge}>
                      <Star size={12} strokeWidth={2.2} aria-hidden="true" />
                      تصویر اصلی
                    </span>
                  ) : null}
                </div>

                <div className={styles.meta}>
                  <span className={styles.fileName} title={image.name}>
                    {image.name}
                  </span>
                  <span className={styles.fileMeta}>
                    {image.type.replace('image/', '').toUpperCase()}
                    {image.size ? ` · ${formatFileSize(image.size)}` : ''}
                  </span>
                </div>

                <div className={styles.controls}>
                  {!isMain ? (
                    <button
                      type="button"
                      className={`${styles.control} ${styles.mainControl}`}
                      onClick={() => setAsMain(index)}
                      title="انتخاب به‌عنوان تصویر اصلی"
                    >
                      <Star size={14} strokeWidth={1.9} aria-hidden="true" />
                      <span>انتخاب به‌عنوان اصلی</span>
                    </button>
                  ) : null}

                  <div className={styles.iconGroup}>
                    <button
                      type="button"
                      className={styles.iconButton}
                      onClick={() => moveImage(index, -1)}
                      disabled={index === 0}
                      title="انتقال به جایگاه قبل"
                      aria-label={`انتقال تصویر ${toPersianDigits(index + 1)} به جایگاه قبل`}
                    >
                      <ArrowUp size={15} strokeWidth={2} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className={styles.iconButton}
                      onClick={() => moveImage(index, 1)}
                      disabled={index === images.length - 1}
                      title="انتقال به جایگاه بعد"
                      aria-label={`انتقال تصویر ${toPersianDigits(index + 1)} به جایگاه بعد`}
                    >
                      <ArrowDown size={15} strokeWidth={2} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className={styles.iconButton}
                      onClick={() => openReplacePicker(index)}
                      title="جایگزینی تصویر"
                      aria-label={`جایگزینی تصویر ${toPersianDigits(index + 1)}`}
                    >
                      <RefreshCw size={14} strokeWidth={1.9} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className={`${styles.iconButton} ${styles.removeButton}`}
                      onClick={() => removeImage(index)}
                      title="حذف تصویر"
                      aria-label={`حذف تصویر ${toPersianDigits(index + 1)}`}
                    >
                      <Trash2 size={15} strokeWidth={1.9} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      ) : null}

      {remaining > 0 ? (
        <div
          className={`${styles.dropzone} ${dragging ? styles.dropzoneActive : ''}`}
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
        >
          <span className={styles.dropIcon} aria-hidden="true">
            <UploadCloud size={24} strokeWidth={1.7} />
          </span>
          <div className={styles.dropText}>
            <strong>تصویر محصول را اینجا رها کنید</strong>
            <span>یا از دستگاه انتخاب کنید · JPG، PNG یا WebP · حداکثر ۵ مگابایت · حداکثر ۳ تصویر</span>
          </div>
          <button
            type="button"
            className={styles.addButton}
            onClick={openAddPicker}
            disabled={uploading}
          >
            <ImagePlus size={16} strokeWidth={1.9} aria-hidden="true" />
            <span>{uploading ? 'در حال بارگذاری…' : 'افزودن تصویر'}</span>
          </button>
        </div>
      ) : (
        <div className={styles.limitNote}>
          <Star size={14} strokeWidth={2} aria-hidden="true" />
          <span>
            به حداکثر ۳ تصویر رسیدید. برای افزودن تصویر جدید، یکی از تصاویر فعلی را حذف کنید.
          </span>
        </div>
      )}

      <p className={styles.footHint}>
        با جابه‌جایی تصاویر، ترتیب نمایش در گالری مشخص می‌شود. برای تغییر تصویر اصلی، روی
        «انتخاب به‌عنوان اصلی» بزنید.
      </p>
    </div>
  );
}

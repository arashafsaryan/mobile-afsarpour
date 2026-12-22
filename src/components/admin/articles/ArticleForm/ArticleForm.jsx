'use client';

import { useRef, useState } from 'react';
import {
  BookOpen,
  Eye,
  FileText,
  ImagePlus,
  Info,
  Pencil,
  Save,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import AdminAlert from '@/components/admin/ui/AdminAlert/AdminAlert';
import AdminButton from '@/components/admin/ui/AdminButton/AdminButton';
import AdminCard from '@/components/admin/ui/AdminCard/AdminCard';
import AdminInput from '@/components/admin/ui/AdminInput/AdminInput';
import AdminSelect from '@/components/admin/ui/AdminSelect/AdminSelect';
import AdminToggle from '@/components/admin/ui/AdminToggle/AdminToggle';
import ArticleBody from '@/components/articles/ArticleBody/ArticleBody';
import {
  ARTICLE_CATEGORY_OPTIONS,
  ARTICLE_LIMITS,
  getServiceOptions,
  hasArticleErrors,
  validateArticleForm,
} from '@/lib/admin/articleValidation';
import { getImageFileError } from '@/lib/admin/validation';
import { uploadArticleCover } from '@/services/admin/articleService';
import { toPersianDigits } from '@/utils/format';
import styles from './ArticleForm.module.css';

function SectionHeader({ icon, title, description }) {
  return (
    <div className={styles.sectionHeader}>
      <span className={styles.sectionIcon} aria-hidden="true">
        {icon}
      </span>
      <div className={styles.sectionHeading}>
        <h2 className={styles.sectionTitle}>{title}</h2>
        {description ? <p className={styles.sectionDesc}>{description}</p> : null}
      </div>
    </div>
  );
}

const buildInitialValues = (article) => ({
  title: article?.title || '',
  slug: article?.slug || '',
  category: article?.category === 'software' ? 'software' : 'hardware',
  serviceSlug: article?.serviceSlug || '',
  excerpt: article?.excerpt || '',
  content: article?.content || '',
  tagsText: (article?.tags || []).join('، '),
  cover: article?.cover || null,
  published: article?.published !== false,
});

const parseTags = (text) => {
  const seen = new Set();
  return String(text || '')
    .split(/[،,\n]/)
    .map((tag) => tag.trim())
    .filter((tag) => {
      if (!tag || seen.has(tag)) return false;
      seen.add(tag);
      return true;
    });
};

/** Add/edit article form for the admin panel. Supports cover upload and live preview. */
export default function ArticleForm({
  mode = 'create',
  initialArticle = null,
  onSubmit,
  cancelHref = '/admin/articles',
}) {
  const isEdit = mode === 'edit';
  const [values, setValues] = useState(() => buildInitialValues(initialArticle));
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [summaryError, setSummaryError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [preview, setPreview] = useState(false);
  const [coverUploading, setCoverUploading] = useState(false);
  const [coverError, setCoverError] = useState('');
  const fileInputRef = useRef(null);

  const baseServiceOptions = getServiceOptions(values.category);
  const serviceOptions =
    values.serviceSlug && !baseServiceOptions.some((option) => option.value === values.serviceSlug)
      ? [
          ...baseServiceOptions,
          ...getServiceOptions('').filter((option) => option.value === values.serviceSlug),
        ]
      : baseServiceOptions;

  const clearError = (name) => {
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
    setSummaryError(false);
  };

  const handleField = (name, value) => {
    setValues((current) => {
      const next = { ...current, [name]: value };
      if (name === 'category') next.serviceSlug = '';
      return next;
    });
    clearError(name);
    if (formError) setFormError('');
  };

  const handleCoverFile = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file || coverUploading) return;

    const fileError = getImageFileError(file);
    if (fileError) {
      setCoverError(fileError);
      return;
    }

    setCoverError('');
    setCoverUploading(true);
    try {
      const uploaded = await uploadArticleCover(file);
      setValues((current) => ({ ...current, cover: uploaded }));
      clearError('cover');
    } catch (error) {
      setCoverError(error?.message || 'بارگذاری تصویر ممکن نشد. دوباره تلاش کنید.');
    } finally {
      setCoverUploading(false);
    }
  };

  const removeCover = () => {
    setValues((current) => ({ ...current, cover: null }));
    setCoverError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    const payload = {
      title: values.title.trim(),
      slug: values.slug.trim().toLowerCase(),
      category: values.category,
      serviceSlug: values.serviceSlug,
      excerpt: values.excerpt.trim(),
      content: values.content.trim(),
      tags: parseTags(values.tagsText),
      cover: values.cover,
      published: Boolean(values.published),
    };

    const nextErrors = validateArticleForm(
      { ...payload, id: initialArticle?.id || '' },
      { mode },
    );
    if (hasArticleErrors(nextErrors)) {
      setErrors(nextErrors);
      setSummaryError(true);
      setFormError('');
      return;
    }

    setErrors({});
    setSummaryError(false);
    setFormError('');
    setSubmitting(true);
    try {
      await onSubmit(payload);
    } catch (error) {
      setSubmitting(false);
      if (error?.errors && typeof error.errors === 'object') {
        setErrors(error.errors);
        setSummaryError(true);
      }
      setFormError(error?.message || 'ذخیره مقاله ممکن نشد. لطفاً دوباره تلاش کنید.');
    }
  };

  const errorCount = Object.keys(errors).length;

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {summaryError && errorCount > 0 ? (
        <AdminAlert tone="danger" title="لطفاً خطاهای فرم را برطرف کنید">
          {toPersianDigits(errorCount)} مورد نیاز به اصلاح دارد. فیلدهای مشخص‌شده را بررسی کنید.
        </AdminAlert>
      ) : null}

      {formError ? <AdminAlert tone="danger">{formError}</AdminAlert> : null}

      <AdminCard className={styles.sectionCard}>
        <SectionHeader
          icon={<BookOpen size={18} strokeWidth={1.9} />}
          title="اطلاعات اصلی مقاله"
          description="عنوان، دسته و خدمت مرتبط را مشخص کنید تا مقاله در جای درست نمایش داده شود."
        />

        <div className={styles.fields}>
          <AdminInput
            label="عنوان مقاله"
            value={values.title}
            onChange={(event) => handleField('title', event.target.value)}
            error={errors.title}
            placeholder="مثلاً گوشی آب‌خورده؛ چه کارهایی را نباید انجام دهیم؟"
            maxLength={ARTICLE_LIMITS.MAX_TITLE}
            required
          />

          <div className={styles.gridTwo}>
            <AdminSelect
              label="دسته‌بندی مقاله"
              value={values.category}
              onChange={(event) => handleField('category', event.target.value)}
              error={errors.category}
              options={ARTICLE_CATEGORY_OPTIONS}
              hint="دسته، جای نمایش مقاله در صفحه تعمیرات و صفحه مقالات را مشخص می‌کند."
              required
            />

            <AdminSelect
              label="خدمت مرتبط (اختیاری)"
              value={values.serviceSlug}
              onChange={(event) => handleField('serviceSlug', event.target.value)}
              error={errors.serviceSlug}
              options={serviceOptions}
              placeholder="بدون خدمت مرتبط"
              hint="در صفحه جزئیات آن خدمت و برای پیشنهاد مقاله‌های مرتبط استفاده می‌شود."
            />
          </div>

          <AdminInput
            label="نشانی انگلیسی مقاله (اسلاگ)"
            value={values.slug}
            onChange={(event) => handleField('slug', event.target.value)}
            error={errors.slug}
            placeholder="water-damage-first-aid"
            hint={
              isEdit
                ? 'این نشانی در آدرس صفحه مقاله استفاده می‌شود. اگر تغییر دهید، لینک قبلی از دسترس خارج می‌شود.'
                : 'اختیاری است؛ اگر خالی بماند، خودکار ساخته می‌شود. فقط حروف کوچک انگلیسی، عدد و خط تیره.'
            }
            ltr
            maxLength={ARTICLE_LIMITS.MAX_SLUG}
          />

          <AdminInput
            label="خلاصه مقاله"
            value={values.excerpt}
            onChange={(event) => handleField('excerpt', event.target.value)}
            error={errors.excerpt}
            placeholder="در دو یا سه جمله توضیح دهید این مقاله چه کمکی به خواننده می‌کند."
            hint={`${toPersianDigits(values.excerpt.length)} از ${toPersianDigits(
              ARTICLE_LIMITS.MAX_EXCERPT,
            )} نویسه · در کارت مقاله و نتایج جستجو نمایش داده می‌شود.`}
            multiline
            rows={3}
            maxLength={ARTICLE_LIMITS.MAX_EXCERPT}
            required
          />

          <AdminInput
            label="برچسب‌ها (اختیاری)"
            value={values.tagsText}
            onChange={(event) => handleField('tagsText', event.target.value)}
            error={errors.tags}
            placeholder="آب خوردگی، گوشی آبخورده، رطوبت"
            hint="با ویرگول از هم جدا کنید. برچسب‌ها به جستجو و مقاله‌های مرتبط کمک می‌کنند."
          />
        </div>
      </AdminCard>

      <AdminCard className={styles.sectionCard}>
        <SectionHeader
          icon={<FileText size={18} strokeWidth={1.9} />}
          title="متن مقاله"
          description="متن را ساده بنویسید و برای بخش‌بندی از راهنمای کوتاه زیر استفاده کنید."
        />

        <div className={styles.formatGuide}>
          <span className={styles.guideTitle}>
            <Info size={14} strokeWidth={1.9} aria-hidden="true" />
            راهنمای سریع نوشتن
          </span>
          <ul className={styles.guideList}>
            <li>
              <code>## عنوان بخش</code> برای تیتر اصلی هر بخش
            </li>
            <li>
              <code>### زیرعنوان</code> برای تیتر کوچک‌تر
            </li>
            <li>
              <code>- مورد</code> برای فهرست نکته‌ها
            </li>
            <li>
              <code>&gt; نکته مهم</code> برای کادر نکته ویژه
            </li>
            <li>
              <code>**متن**</code> برای پررنگ کردن جمله مهم
            </li>
          </ul>
        </div>

        <div className={styles.editorTabs} role="tablist" aria-label="حالت ویرایش متن">
          <button
            type="button"
            role="tab"
            aria-selected={!preview}
            className={styles.editorTab}
            data-active={!preview}
            onClick={() => setPreview(false)}
          >
            <Pencil size={14} strokeWidth={1.9} aria-hidden="true" />
            نوشتن متن
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={preview}
            className={styles.editorTab}
            data-active={preview}
            onClick={() => setPreview(true)}
          >
            <Eye size={14} strokeWidth={1.9} aria-hidden="true" />
            پیش‌نمایش مقاله
          </button>
        </div>

        {errors.content ? (
          <p className={styles.contentError} role="alert">
            {errors.content}
          </p>
        ) : null}

        {preview ? (
          <div className={styles.previewBox}>
            {values.content.trim() ? (
              <ArticleBody content={values.content} />
            ) : (
              <p className={styles.previewEmpty}>هنوز متنی نوشته نشده است.</p>
            )}
          </div>
        ) : (
          <div className={styles.contentField}>
            <textarea
              value={values.content}
              onChange={(event) => handleField('content', event.target.value)}
              rows={20}
              className={styles.contentArea}
              placeholder={
                'مقدمه مقاله را بنویسید…\n\n## اولین عنوان بخش\nمتن بخش را اینجا بنویسید.\n\n- نکته اول\n- نکته دوم\n\n> یک نکته مهم برای خواننده'
              }
              aria-label="متن مقاله"
              aria-invalid={errors.content ? 'true' : undefined}
            />
            <span className={styles.charCount}>
              {toPersianDigits(values.content.length)} از{' '}
              {toPersianDigits(ARTICLE_LIMITS.MAX_CONTENT)} نویسه
            </span>
          </div>
        )}
      </AdminCard>

      <AdminCard className={styles.sectionCard}>
        <SectionHeader
          icon={<ImagePlus size={18} strokeWidth={1.9} />}
          title="تصویر کاور (اختیاری)"
          description="اگر تصویر انتخاب نکنید، طرح گرافیکی آماده بر اساس دسته مقاله نمایش داده می‌شود."
        />

        {coverError ? (
          <AdminAlert tone="danger" onDismiss={() => setCoverError('')}>
            {coverError}
          </AdminAlert>
        ) : null}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className={styles.hiddenInput}
          onChange={handleCoverFile}
          tabIndex={-1}
          aria-hidden="true"
        />

        {values.cover?.url ? (
          <div className={styles.coverBox}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={values.cover.url} alt="پیش‌نمایش کاور مقاله" className={styles.coverImage} />
            <div className={styles.coverActions}>
              <span className={styles.coverName}>{values.cover.name}</span>
              <AdminButton
                variant="secondary"
                size="sm"
                loading={coverUploading}
                onClick={() => fileInputRef.current?.click()}
                icon={<UploadCloud size={15} strokeWidth={1.9} aria-hidden="true" />}
              >
                تغییر تصویر
              </AdminButton>
              <AdminButton
                variant="danger"
                size="sm"
                onClick={removeCover}
                icon={<Trash2 size={15} strokeWidth={1.9} aria-hidden="true" />}
              >
                حذف کاور
              </AdminButton>
            </div>
          </div>
        ) : (
          <button
            type="button"
            className={styles.coverDrop}
            onClick={() => fileInputRef.current?.click()}
            disabled={coverUploading}
          >
            <span className={styles.coverDropIcon} aria-hidden="true">
              <UploadCloud size={24} strokeWidth={1.7} />
            </span>
            <strong>{coverUploading ? 'در حال بارگذاری…' : 'انتخاب تصویر کاور'}</strong>
            <span>JPG، PNG یا WebP · حداکثر ۵ مگابایت · پیشنهادی: افقی ۱۶:۹</span>
          </button>
        )}
      </AdminCard>

      <AdminCard className={styles.sectionCard}>
        <SectionHeader
          icon={<Eye size={18} strokeWidth={1.9} />}
          title="وضعیت انتشار"
          description="مقاله منتشرشده بلافاصله در سایت، جستجو و صفحه تعمیرات نمایش داده می‌شود."
        />
        <AdminToggle
          id="article-published"
          checked={values.published}
          onChange={(checked) => handleField('published', checked)}
          label="منتشر شده در سایت"
          description="اگر خاموش باشد، مقاله فقط در پنل مدیریت دیده می‌شود و در سایت نمایش داده نمی‌شود."
          tone="success"
        />
      </AdminCard>

      <div className={styles.actionBar}>
        <span className={styles.actionHint}>
          پس از ذخیره، مقاله بلافاصله در سایت، جستجوی سراسری و صفحه تعمیرات در دسترس خواهد بود.
        </span>
        <div className={styles.actionButtons}>
          <AdminButton variant="secondary" href={cancelHref}>
            انصراف
          </AdminButton>
          <AdminButton
            type="submit"
            loading={submitting}
            icon={<Save size={16} strokeWidth={2} aria-hidden="true" />}
          >
            {submitting
              ? 'در حال ذخیره…'
              : isEdit
                ? 'ذخیره تغییرات'
                : 'ذخیره و انتشار مقاله'}
          </AdminButton>
        </div>
      </div>
    </form>
  );
}

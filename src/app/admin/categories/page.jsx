'use client';

import { useEffect, useState } from 'react';
import {
  Cable,
  Headphones,
  Layers,
  Loader2,
  Plus,
  PlugZap,
  ShieldCheck,
  Smartphone,
  Watch,
} from 'lucide-react';
import AdminAlert from '@/components/admin/ui/AdminAlert/AdminAlert';
import AdminButton from '@/components/admin/ui/AdminButton/AdminButton';
import AdminCard from '@/components/admin/ui/AdminCard/AdminCard';
import AdminInput from '@/components/admin/ui/AdminInput/AdminInput';
import AdminSelect from '@/components/admin/ui/AdminSelect/AdminSelect';
import {
  CATEGORY_ART_OPTIONS,
  CATEGORY_ICON_OPTIONS,
  validateCategoryForm,
} from '@/lib/admin/validation';
import { categoryService } from '@/services/admin/categoryService';
import { toPersianDigits } from '@/utils/format';
import pageStyles from '../adminPage.module.css';
import styles from './categories.module.css';

const ICONS = { Smartphone, PlugZap, Headphones, ShieldCheck, Layers, Cable, Watch };

const iconLabels = {
  Smartphone: 'گوشی موبایل',
  PlugZap: 'شارژر',
  Headphones: 'هندزفری',
  ShieldCheck: 'گلس / محافظ',
  Layers: 'قاب و کاور',
  Cable: 'کابل و مبدل',
  Watch: 'ساعت و لوازم جانبی',
};

const artLabels = {
  phone: 'گوشی',
  charger: 'شارژر',
  headphones: 'هندزفری',
  glass: 'گلس',
  case: 'قاب',
  cable: 'کابل',
  watch: 'ساعت',
  holder: 'هولدر',
};

const emptyForm = {
  title: '',
  slug: '',
  subtitle: '',
  description: '',
  icon: 'Layers',
  art: 'phone',
};

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [flash, setFlash] = useState(null);

  useEffect(() => {
    let active = true;
    categoryService
      .listCategories()
      .then((list) => {
        if (!active) return;
        setCategories(list);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setLoadError('بارگذاری دسته‌بندی‌ها ممکن نشد. صفحه را دوباره بارگذاری کنید.');
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!flash) return undefined;
    const timer = window.setTimeout(() => setFlash(null), 6000);
    return () => window.clearTimeout(timer);
  }, [flash]);

  const handleField = (name, value) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
    setFlash(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    const payload = {
      title: values.title.trim(),
      slug: values.slug.trim().toLowerCase(),
      subtitle: values.subtitle.trim(),
      description: values.description.trim(),
      icon: values.icon,
      art: values.art,
    };

    const nextErrors = validateCategoryForm(payload, { existing: categories });
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    setErrors({});
    try {
      const created = await categoryService.createCategory(payload);
      setCategories((current) => [...current, created]);
      setValues(emptyForm);
      setFlash({
        type: 'success',
        message: `دسته‌بندی «${created.title}» ساخته شد و در فروشگاه و فرم محصولات قابل انتخاب است.`,
      });
    } catch (error) {
      if (error?.errors && typeof error.errors === 'object') {
        setErrors(error.errors);
      }
      setFlash({
        type: 'danger',
        message: error?.message || 'ساخت دسته‌بندی ممکن نشد. دوباره تلاش کنید.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={pageStyles.page}>
      <div className={pageStyles.pageHeader}>
        <div className={pageStyles.pageHeading}>
          <span className={pageStyles.eyebrow}>مدیریت کاتالوگ</span>
          <h1 className={pageStyles.title}>دسته‌بندی‌ها</h1>
          <p className={pageStyles.lead}>
            دسته‌بندی‌های فروشگاه را ببینید و دسته‌بندی جدید بسازید. دسته جدید بلافاصله در فرم
            افزودن محصول، فیلترهای فروشگاه و صفحه اصلی نمایش داده می‌شود.
          </p>
        </div>
      </div>

      {flash ? (
        <AdminAlert tone={flash.type} onDismiss={() => setFlash(null)}>
          {flash.message}
        </AdminAlert>
      ) : null}

      {loadError ? <AdminAlert tone="danger">{loadError}</AdminAlert> : null}

      <div className={styles.layout}>
        <AdminCard className={styles.listCard}>
          <div className={styles.cardHead}>
            <h2 className={styles.cardTitle}>دسته‌بندی‌های فعلی</h2>
            {!loading ? (
              <span className={styles.count}>
                {toPersianDigits(categories.length)} دسته‌بندی
              </span>
            ) : null}
          </div>

          {loading ? (
            <p className={styles.loading} role="status">
              <Loader2 size={17} className={pageStyles.spin} aria-hidden="true" />
              در حال بارگذاری…
            </p>
          ) : (
            <ul className={styles.list}>
              {categories.map((category) => {
                const Icon = ICONS[category.icon] || Layers;
                return (
                  <li key={category.slug} className={styles.item}>
                    <span className={styles.itemIcon} aria-hidden="true">
                      <Icon size={18} strokeWidth={1.8} />
                    </span>
                    <span className={styles.itemText}>
                      <strong>{category.title}</strong>
                      <span dir="ltr" className={styles.slug}>
                        {category.slug}
                      </span>
                    </span>
                    {category.subtitle ? (
                      <span className={styles.subtitle}>{category.subtitle}</span>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          )}
        </AdminCard>

        <AdminCard className={styles.formCard}>
          <div className={styles.cardHead}>
            <h2 className={styles.cardTitle}>ساخت دسته‌بندی جدید</h2>
          </div>

          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <AdminInput
              label="نام دسته‌بندی"
              value={values.title}
              onChange={(event) => handleField('title', event.target.value)}
              error={errors.title}
              placeholder="مثلاً پاوربانک"
              maxLength={60}
              required
            />

            <AdminInput
              label="نشانی انگلیسی (اسلاگ)"
              value={values.slug}
              onChange={(event) => handleField('slug', event.target.value)}
              error={errors.slug}
              placeholder="power-bank"
              hint="فقط حروف کوچک انگلیسی، عدد و خط تیره. در نشانی صفحه فروشگاه استفاده می‌شود."
              ltr
              maxLength={60}
              required
            />

            <AdminInput
              label="زیرعنوان انگلیسی (اختیاری)"
              value={values.subtitle}
              onChange={(event) => handleField('subtitle', event.target.value)}
              error={errors.subtitle}
              placeholder="POWER BANKS"
              hint="روی کارت دسته‌بندی در صفحه اصلی نمایش داده می‌شود."
              ltr
              maxLength={40}
            />

            <AdminInput
              label="توضیح کوتاه (اختیاری)"
              value={values.description}
              onChange={(event) => handleField('description', event.target.value)}
              error={errors.description}
              placeholder="پاوربانک‌های پرظرفیت با شارژ سریع."
              multiline
              rows={3}
              maxLength={200}
            />

            <div className={styles.gridTwo}>
              <AdminSelect
                label="آیکون دسته‌بندی"
                value={values.icon}
                onChange={(event) => handleField('icon', event.target.value)}
                error={errors.icon}
                options={CATEGORY_ICON_OPTIONS.map((icon) => ({
                  value: icon,
                  label: iconLabels[icon] || icon,
                }))}
              />

              <AdminSelect
                label="تصویر پیش‌فرض محصولات"
                value={values.art}
                onChange={(event) => handleField('art', event.target.value)}
                error={errors.art}
                options={CATEGORY_ART_OPTIONS.map((art) => ({
                  value: art,
                  label: artLabels[art] || art,
                }))}
              />
            </div>

            <div className={styles.actions}>
              <AdminButton
                type="submit"
                loading={submitting}
                icon={<Plus size={16} strokeWidth={2} aria-hidden="true" />}
              >
                {submitting ? 'در حال ذخیره…' : 'ساخت دسته‌بندی'}
              </AdminButton>
            </div>
          </form>
        </AdminCard>
      </div>
    </div>
  );
}

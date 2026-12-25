'use client';

import { useEffect, useState } from 'react';
import { ExternalLink, Save, Settings } from 'lucide-react';
import AdminAlert from '@/components/admin/ui/AdminAlert/AdminAlert';
import AdminButton from '@/components/admin/ui/AdminButton/AdminButton';
import AdminCard from '@/components/admin/ui/AdminCard/AdminCard';
import AdminInput from '@/components/admin/ui/AdminInput/AdminInput';
import { hasSiteInfoErrors, validateSiteInfo } from '@/lib/admin/siteInfoValidation';
import { siteService } from '@/services/admin/siteService';
import pageStyles from '../adminPage.module.css';
import styles from '../vpn/vpn.module.css';

const FIELDS = [
  'name',
  'owner',
  'tagline',
  'description',
  'phone',
  'whatsapp',
  'rubikaHandle',
  'instagramHandle',
  'email',
  'address',
  'city',
  'province',
  'hours',
  'mapUrl',
];

const emptyInfo = FIELDS.reduce((acc, key) => ({ ...acc, [key]: '' }), {});

const toForm = (settings) =>
  FIELDS.reduce((acc, key) => {
    const value = settings?.[key];
    return { ...acc, [key]: value === null || value === undefined ? '' : String(value) };
  }, { ...emptyInfo });

export default function AdminSitePage() {
  const [info, setInfo] = useState(emptyInfo);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});
  const [flash, setFlash] = useState(null);

  useEffect(() => {
    let active = true;
    siteService
      .getSettings()
      .then((settings) => {
        if (!active || !settings) return;
        setInfo(toForm(settings));
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setLoadError('بارگذاری اطلاعات تماس ممکن نشد. صفحه را دوباره بارگذاری کنید.');
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!flash) return undefined;
    const timer = window.setTimeout(() => setFlash(null), 6500);
    return () => window.clearTimeout(timer);
  }, [flash]);

  const handleChange = (field, value) => {
    setInfo((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
    setFlash(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (saving) return;

    const values = FIELDS.reduce((acc, key) => {
      acc[key] = String(info[key] ?? '').trim();
      return acc;
    }, {});

    const nextErrors = validateSiteInfo(values);
    if (hasSiteInfoErrors(nextErrors)) {
      setErrors(nextErrors);
      setFlash({
        type: 'danger',
        message: 'چند مورد را کامل یا اصلاح کنید، سپس دوباره ذخیره کنید.',
      });
      return;
    }

    setSaving(true);
    setErrors({});
    try {
      const saved = await siteService.saveSettings(values);
      if (saved) setInfo(toForm(saved));
      setFlash({
        type: 'success',
        message: 'اطلاعات تماس ذخیره شد و در سایت نمایش داده می‌شود.',
      });
    } catch (error) {
      if (error?.errors && typeof error.errors === 'object') {
        setErrors(error.errors);
      }
      setFlash({
        type: 'danger',
        message: error?.message || 'ذخیره تغییرات ممکن نشد. دوباره تلاش کنید.',
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className={pageStyles.page}>
      <div className={pageStyles.pageHeader}>
        <div className={pageStyles.pageHeading}>
          <span className={pageStyles.eyebrow}>
            <Settings size={13} strokeWidth={2} aria-hidden="true" />
            مدیریت اطلاعات
          </span>
          <h1 className={pageStyles.title}>اطلاعات تماس و فروشگاه</h1>
          <p className={pageStyles.lead}>
            شماره تماس، واتس‌اپ، آیدی روبیکا و اینستاگرام، ایمیل، آدرس و اطلاعات مدیر را ویرایش
            کنید. تغییرات پس از ذخیره بلافاصله در سراسر سایت نمایش داده می‌شود.
          </p>
        </div>

        <div className={pageStyles.headerActions}>
          <AdminButton
            href="/contact"
            target="_blank"
            rel="noreferrer"
            variant="secondary"
            icon={<ExternalLink size={15} strokeWidth={1.9} aria-hidden="true" />}
          >
            مشاهده صفحه تماس
          </AdminButton>
        </div>
      </div>

      {flash ? (
        <AdminAlert tone={flash.type} onDismiss={() => setFlash(null)}>
          {flash.message}
        </AdminAlert>
      ) : null}

      {loadError ? <AdminAlert tone="danger">{loadError}</AdminAlert> : null}

      {loading ? (
        <div className={pageStyles.loadingCard} role="status">
          در حال بارگذاری اطلاعات تماس…
        </div>
      ) : (
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <AdminCard>
            <h2 className={styles.cardTitle}>اطلاعات فروشگاه</h2>
            <div className={styles.form}>
              <div className={styles.gridTwo}>
                <AdminInput
                  label="نام فروشگاه"
                  value={info.name}
                  onChange={(event) => handleChange('name', event.target.value)}
                  error={errors.name}
                  placeholder="موبایل افسرپور"
                  maxLength={60}
                  required
                />

                <AdminInput
                  label="نام مدیر فروشگاه"
                  value={info.owner}
                  onChange={(event) => handleChange('owner', event.target.value)}
                  error={errors.owner}
                  placeholder="احمدرضا افسرپور"
                  maxLength={60}
                  required
                />
              </div>

              <AdminInput
                label="شعار فروشگاه"
                value={info.tagline}
                onChange={(event) => handleChange('tagline', event.target.value)}
                error={errors.tagline}
                placeholder="انتخابی هوشمندانه، تجربه‌ای متفاوت"
                maxLength={100}
                required
              />

              <AdminInput
                label="توضیح کوتاه فروشگاه"
                value={info.description}
                onChange={(event) => handleChange('description', event.target.value)}
                error={errors.description}
                hint="در توضیحات سایت و تنظیمات عنوان‌ها استفاده می‌شود."
                multiline
                rows={2}
                maxLength={400}
                required
              />
            </div>
          </AdminCard>

          <AdminCard>
            <h2 className={styles.cardTitle}>راه‌های ارتباطی</h2>
            <div className={styles.form}>
              <div className={styles.gridTwo}>
                <AdminInput
                  label="شماره تماس"
                  value={info.phone}
                  onChange={(event) => handleChange('phone', event.target.value)}
                  error={errors.phone}
                  placeholder="09178448738"
                  hint="مثلاً ۰۹۱۷۸۴۴۸۷۳۸"
                  ltr
                  inputMode="tel"
                  maxLength={16}
                  required
                />

                <AdminInput
                  label="شماره واتس‌اپ"
                  value={info.whatsapp}
                  onChange={(event) => handleChange('whatsapp', event.target.value)}
                  error={errors.whatsapp}
                  placeholder="989178448738"
                  hint="با کد کشور ۹۸ و بدون صفر؛ مثلاً ۹۸۹۱۷۸۴۴۸۷۳۸"
                  ltr
                  inputMode="tel"
                  maxLength={16}
                  required
                />
              </div>

              <div className={styles.gridTwo}>
                <AdminInput
                  label="آیدی روبیکا"
                  value={info.rubikaHandle}
                  onChange={(event) => handleChange('rubikaHandle', event.target.value)}
                  error={errors.rubikaHandle}
                  placeholder="Mobile_afsarpour"
                  hint="بدون @ و بدون آدرس کامل"
                  ltr
                  maxLength={40}
                  required
                />

                <AdminInput
                  label="آیدی اینستاگرام"
                  value={info.instagramHandle}
                  onChange={(event) => handleChange('instagramHandle', event.target.value)}
                  error={errors.instagramHandle}
                  placeholder="mobile.afsarpour"
                  hint="بدون @ و بدون آدرس کامل"
                  ltr
                  maxLength={40}
                  required
                />
              </div>

              <AdminInput
                label="ایمیل"
                value={info.email}
                onChange={(event) => handleChange('email', event.target.value)}
                error={errors.email}
                placeholder="ahmadreza.a5182479@gmail.com"
                ltr
                inputMode="email"
                maxLength={120}
                required
              />

              <AdminInput
                label="آدرس فروشگاه"
                value={info.address}
                onChange={(event) => handleChange('address', event.target.value)}
                error={errors.address}
                placeholder="دهدشت، روبه‌روی شهرداری"
                maxLength={200}
                required
              />

              <div className={styles.gridTwo}>
                <AdminInput
                  label="شهر"
                  value={info.city}
                  onChange={(event) => handleChange('city', event.target.value)}
                  error={errors.city}
                  placeholder="دهدشت"
                  maxLength={40}
                  required
                />

                <AdminInput
                  label="استان"
                  value={info.province}
                  onChange={(event) => handleChange('province', event.target.value)}
                  error={errors.province}
                  placeholder="کهگیلویه و بویراحمد"
                  maxLength={40}
                  required
                />
              </div>

              <AdminInput
                label="ساعات کاری"
                value={info.hours}
                onChange={(event) => handleChange('hours', event.target.value)}
                error={errors.hours}
                placeholder="شنبه تا پنجشنبه، ۹ تا ۱۳ و ۱۶ تا ۲۱"
                maxLength={120}
                required
              />

              <AdminInput
                label="لینک موقعیت روی نقشه"
                value={info.mapUrl}
                onChange={(event) => handleChange('mapUrl', event.target.value)}
                error={errors.mapUrl}
                placeholder="https://maps.google.com/?q=دهدشت+شهرداری"
                hint="لینک باید با http یا https شروع شود."
                ltr
                maxLength={500}
                required
              />
            </div>
          </AdminCard>

          <div className={styles.actions}>
            <AdminButton
              variant="secondary"
              href="/"
              target="_blank"
              rel="noreferrer"
              icon={<ExternalLink size={15} strokeWidth={1.9} aria-hidden="true" />}
            >
              مشاهده سایت
            </AdminButton>
            <AdminButton
              type="submit"
              loading={saving}
              icon={<Save size={16} strokeWidth={1.9} aria-hidden="true" />}
            >
              {saving ? 'در حال ذخیره…' : 'ذخیره تغییرات'}
            </AdminButton>
          </div>
        </form>
      )}
    </div>
  );
}

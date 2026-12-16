'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Image as ImageIcon,
  LayoutDashboard,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import AdminAlert from '@/components/admin/ui/AdminAlert/AdminAlert';
import AdminButton from '@/components/admin/ui/AdminButton/AdminButton';
import AdminInput from '@/components/admin/ui/AdminInput/AdminInput';
import { useAdminAuth } from '@/components/admin/auth/AdminAuthProvider/AdminAuthProvider';
import { hasErrors, validateLoginForm } from '@/lib/admin/validation';
import styles from './AdminLoginForm.module.css';

const features = [
  {
    icon: LayoutDashboard,
    title: 'مدیریت یکپارچه محصولات',
    text: 'افزودن، ویرایش، بایگانی و جستجوی سریع در کاتالوگ فروشگاه.',
  },
  {
    icon: ImageIcon,
    title: 'انتخاب تصویر اصلی محصول',
    text: 'حداکثر سه تصویر، با پیش‌نمایش و تعیین تصویر اصلی.',
  },
  {
    icon: ShieldCheck,
    title: 'طراحی‌شده برای مدیر فروشگاه',
    text: 'یک پنل ساده و فارسی، مخصوص مدیریت محصولات موبایل افسرپور.',
  },
];

export default function AdminLoginForm() {
  const router = useRouter();
  const { login } = useAdminAuth();
  const [values, setValues] = useState({ username: '', password: '' });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  const handleChange = (name) => (event) => {
    const { value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: undefined }));
    }
    if (formError) setFormError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    const nextErrors = validateLoginForm(values);
    setErrors(nextErrors);
    if (hasErrors(nextErrors)) return;

    setSubmitting(true);
    setFormError('');

    // Development preview only: simulates a short request before opening the UI.
    await new Promise((resolve) => {
      setTimeout(resolve, 600);
    });

    const saved = login();
    if (!saved) {
      setSubmitting(false);
      setFormError('ثبت نشست پیش‌نمایش ممکن نشد. ذخیره‌سازی مرورگر را بررسی کنید.');
      return;
    }

    router.replace('/admin');
  };

  return (
    <div className={styles.page}>
      <div className={styles.formColumn}>
        <div className={styles.formInner}>
          <div className={styles.brand}>
            <span className={styles.mark} aria-hidden="true">
              MA
            </span>
            <span className={styles.brandText}>
              <strong>موبایل افسرپور</strong>
              <span>پنل مدیریت فروشگاه</span>
            </span>
          </div>

          <div className={styles.heading}>
            <span className={styles.eyebrow}>
              <Sparkles size={13} strokeWidth={2} aria-hidden="true" />
              ورود مدیر فروشگاه
            </span>
            <h1 className={styles.title}>خوش آمدید، آقای افسرپور</h1>
            <p className={styles.lead}>
              برای مدیریت محصولات فروشگاه وارد شوید. این پنل مخصوص یک مدیر است و امکان ثبت‌نام
              عمومی ندارد.
            </p>
          </div>

          <AdminAlert tone="warning" title="حالت پیش‌نمایش طراحی">
            این ورود موقت است و امنیت واقعی ایجاد نمی‌کند. در این نسخه هر نام کاربری و رمز عبور
            معتبری وارد کنید. ورود امن سمت سرور در مرحله بعد اضافه می‌شود.
          </AdminAlert>

          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            {formError ? <AdminAlert tone="danger">{formError}</AdminAlert> : null}

            <AdminInput
              id="admin-username"
              name="username"
              label="نام کاربری"
              placeholder="نام کاربری مدیر"
              value={values.username}
              onChange={handleChange('username')}
              error={errors.username}
              autoComplete="username"
              ltr
              required
            />

            <AdminInput
              id="admin-password"
              name="password"
              label="رمز عبور"
              placeholder="رمز عبور را وارد کنید"
              type={showPassword ? 'text' : 'password'}
              value={values.password}
              onChange={handleChange('password')}
              error={errors.password}
              autoComplete="current-password"
              ltr
              required
              trailing={
                <button
                  type="button"
                  className={styles.reveal}
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={showPassword ? 'پنهان کردن رمز عبور' : 'نمایش رمز عبور'}
                  aria-pressed={showPassword}
                >
                  {showPassword ? (
                    <EyeOff size={17} strokeWidth={1.8} aria-hidden="true" />
                  ) : (
                    <Eye size={17} strokeWidth={1.8} aria-hidden="true" />
                  )}
                </button>
              }
            />

            <div className={styles.optionsRow}>
              <label className={styles.remember}>
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(event) => setRemember(event.target.checked)}
                />
                <span>مرا به خاطر بسپار</span>
              </label>
              <span className={styles.rememberHint}>فقط یک ترجیح نمایشی است</span>
            </div>

            <AdminButton
              type="submit"
              size="lg"
              fullWidth
              loading={submitting}
              iconAfter={
                !submitting ? (
                  <ArrowLeft size={17} strokeWidth={2} aria-hidden="true" />
                ) : null
              }
            >
              {submitting ? 'در حال ورود…' : 'ورود به پنل مدیریت'}
            </AdminButton>
          </form>

          <p className={styles.footnote}>
            نسخه پیش‌نمایش رابط کاربری · داده‌ها و تصاویر فعلاً در مرورگر نگه داشته می‌شوند.
          </p>
        </div>
      </div>

      <aside className={styles.visualColumn} aria-label="معرفی پنل مدیریت">
        <div className={styles.visualGlow} aria-hidden="true" />
        <div className={styles.visualGrid} aria-hidden="true" />

        <div className={styles.visualTop}>
          <span className={styles.visualBadge}>MOBILE AFSARPOUR · ADMIN</span>
          <h2 className={styles.visualTitle}>
            مدیریت فروشگاه،
            <br />
            <span>ساده و دقیق.</span>
          </h2>
          <p className={styles.visualLead}>
            همه محصولات موبایل افسرپور در یک فضای کاری آرام، مرتب و فارسی؛ از قیمت و موجودی تا
            تصاویر و مشخصات فنی.
          </p>
        </div>

        <ul className={styles.features}>
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <li key={feature.title} className={styles.feature}>
                <span className={styles.featureIcon} aria-hidden="true">
                  <Icon size={18} strokeWidth={1.8} />
                </span>
                <span className={styles.featureText}>
                  <strong>{feature.title}</strong>
                  <span>{feature.text}</span>
                </span>
              </li>
            );
          })}
        </ul>

        <div className={styles.visualFooter}>
          <span className={styles.visualDot} aria-hidden="true" />
          داده‌های نمایشی بر پایه کاتالوگ فعلی فروشگاه
        </div>
      </aside>
    </div>
  );
}

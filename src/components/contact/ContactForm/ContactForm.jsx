'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { buildWhatsAppLink } from '@/utils/whatsapp';
import { toPersianDigits } from '@/utils/format';
import styles from './ContactForm.module.css';

const initialValues = { name: '', phone: '', subject: 'خرید و مشاوره', message: '' };

const subjects = ['خرید و مشاوره', 'تعمیرات دستگاه', 'لوازم جانبی', 'سایر موارد'];

const toEnglishDigits = (value) =>
  value.replace(/[۰-۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)));

export default function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const update = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: '' }));
    setSubmitted(false);
  };

  const validate = () => {
    const nextErrors = {};
    if (values.name.trim().length < 3) {
      nextErrors.name = 'نام خود را کامل بنویسید (حداقل ۳ حرف).';
    }
    const phone = toEnglishDigits(values.phone.trim());
    if (!/^09\d{9}$/.test(phone)) {
      nextErrors.phone = 'شماره موبایل را به شکل ۰۹۱۲۳۴۵۶۷۸۹ وارد کنید.';
    }
    if (values.message.trim().length < 10) {
      nextErrors.message = 'متن پیام باید حداقل ۱۰ حرف باشد.';
    }
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      return;
    }

    const message = `سلام، از سایت موبایل افسرپور پیام می‌دهم.\nنام: ${values.name}\nشماره تماس: ${toEnglishDigits(
      values.phone
    )}\nموضوع: ${values.subject}\nمتن پیام: ${values.message}`;

    window.open(buildWhatsAppLink(message), '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  const errorCount = Object.keys(errors).filter((key) => errors[key]).length;

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.header}>
        <h2 className={styles.title}>ارسال پیام به فروشگاه</h2>
        <p className={styles.subtitle}>
          فرم را پر کنید؛ پیام شما در واتس‌اپ آماده می‌شود تا با یک کلیک ارسال کنید.
        </p>
      </div>

      <div className={styles.row}>
        <label className={styles.field}>
          <span className={styles.label}>نام و نام خانوادگی</span>
          <input
            type="text"
            value={values.name}
            onChange={update('name')}
            className={styles.input}
            data-error={Boolean(errors.name)}
            placeholder="مثال: علی رضایی"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'error-name' : undefined}
          />
          {errors.name ? (
            <span className={styles.error} id="error-name">
              <AlertCircle size={12} strokeWidth={2} />
              {errors.name}
            </span>
          ) : null}
        </label>

        <label className={styles.field}>
          <span className={styles.label}>شماره موبایل</span>
          <input
            type="tel"
            value={values.phone}
            onChange={update('phone')}
            className={styles.input}
            data-error={Boolean(errors.phone)}
            placeholder="۰۹۱۲۳۴۵۶۷۸۹"
            dir="ltr"
            inputMode="tel"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'error-phone' : undefined}
          />
          {errors.phone ? (
            <span className={styles.error} id="error-phone">
              <AlertCircle size={12} strokeWidth={2} />
              {errors.phone}
            </span>
          ) : null}
        </label>
      </div>

      <label className={styles.field}>
        <span className={styles.label}>موضوع پیام</span>
        <div className={styles.subjectChips}>
          {subjects.map((subject) => (
            <button
              key={subject}
              type="button"
              className={styles.chip}
              data-active={values.subject === subject}
              onClick={() => setValues((current) => ({ ...current, subject }))}
            >
              {subject}
            </button>
          ))}
        </div>
      </label>

      <label className={styles.field}>
        <span className={styles.label}>متن پیام</span>
        <textarea
          value={values.message}
          onChange={update('message')}
          className={`${styles.input} ${styles.textarea}`}
          data-error={Boolean(errors.message)}
          placeholder="توضیح دهید چه محصولی لازم دارید یا دستگاه چه مشکلی دارد."
          rows={5}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'error-message' : undefined}
        />
        {errors.message ? (
          <span className={styles.error} id="error-message">
            <AlertCircle size={12} strokeWidth={2} />
            {errors.message}
          </span>
        ) : null}
      </label>

      {errorCount > 0 ? (
        <p className={styles.summaryError}>
          <AlertCircle size={14} strokeWidth={2} />
          {toPersianDigits(errorCount)} مورد نیاز به اصلاح دارد.
        </p>
      ) : null}

      <div className={styles.footer}>
        <button type="submit" className={styles.submit}>
          <Send size={16} strokeWidth={1.9} />
          آماده‌سازی پیام در واتس‌اپ
        </button>
        <span className={styles.hint}>
          این فرم اطلاعات را ذخیره نمی‌کند؛ پیام در واتس‌اپ ارسال می‌شود.
        </span>
      </div>

      {submitted ? (
        <motion.div
          className={styles.success}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          role="status"
        >
          <CheckCircle2 size={16} strokeWidth={2} />
          پیام شما آماده شد. اگر پنجره واتس‌اپ باز نشد، روی دکمه بالا دوباره بزنید.
        </motion.div>
      ) : null}
    </form>
  );
}

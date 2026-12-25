"use client";

import { useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Headphones,
  MessageSquarePlus,
  Phone,
  Send,
  ShoppingBag,
  Sparkles,
  User,
  Wrench,
} from "lucide-react";
import RubikaLink from "@/components/common/RubikaLink/RubikaLink";
import { useSite } from "@/components/common/SiteProvider/SiteProvider";
import { buildWhatsAppLink } from "@/utils/whatsapp";
import { buildRubikaLink } from "@/utils/rubika";
import { toPersianDigits } from "@/utils/format";
import styles from "./ContactForm.module.css";

const initialValues = {
  name: "",
  phone: "",
  subject: "خرید و مشاوره",
  message: "",
};

const subjects = [
  { label: "خرید و مشاوره", icon: ShoppingBag },
  { label: "تعمیرات دستگاه", icon: Wrench },
  { label: "لوازم جانبی", icon: Headphones },
  { label: "سایر موارد", icon: Sparkles },
];

const toEnglishDigits = (value) =>
  String(value ?? "")
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));

/** Accepts 09123456789, 9123456789, +989123456789, 00989123456789 and 989123456789. */
const normalizePhone = (value) => {
  let digits = toEnglishDigits(String(value || "")).replace(/[\s\-()_.]/g, "");
  if (digits.startsWith("+")) digits = digits.slice(1);
  if (digits.startsWith("0098")) {
    digits = digits.slice(4);
  } else if (digits.startsWith("98") && digits.length === 12) {
    digits = digits.slice(2);
  }
  if (digits.length === 10 && digits.startsWith("9")) {
    digits = `0${digits}`;
  }
  return digits;
};

export default function ContactForm() {
  const site = useSite();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [preparedUrl, setPreparedUrl] = useState("");
  const [preparedChannel, setPreparedChannel] = useState("whatsapp");

  const nameInputRef = useRef(null);
  const phoneInputRef = useRef(null);
  const messageInputRef = useRef(null);

  const update = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: "" }));
    setSubmitted(false);
  };

  const validate = () => {
    const nextErrors = {};
    if (values.name.trim().length < 3) {
      nextErrors.name = "نام خود را کامل بنویسید (حداقل ۳ حرف).";
    }
    const phone = normalizePhone(values.phone);
    if (!/^09\d{9}$/.test(phone)) {
      nextErrors.phone =
        "شماره موبایل را ۰۹۱۲۳۴۵۶۷۸۹ وارد کنید.";
    }
    if (values.message.trim().length < 10) {
      nextErrors.message = "متن پیام باید حداقل ۱۰ حرف باشد.";
    }
    return nextErrors;
  };

  const focusFirstError = (nextErrors) => {
    if (nextErrors.name && nameInputRef.current) {
      nameInputRef.current.focus();
      return;
    }
    if (nextErrors.phone && phoneInputRef.current) {
      phoneInputRef.current.focus();
      return;
    }
    if (nextErrors.message && messageInputRef.current) {
      messageInputRef.current.focus();
    }
  };

  const buildMessage = () =>
    `سلام، از سایت موبایل افسرپور پیام می‌دهم.\nنام: ${values.name.trim()}\nشماره تماس: ${normalizePhone(
      values.phone,
    )}\nموضوع: ${values.subject}\nمتن پیام: ${values.message.trim()}`;

  const validateForSend = () => {
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      focusFirstError(nextErrors);
      return false;
    }
    return true;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validateForSend()) return;

    const url = buildWhatsAppLink(buildMessage(), site.whatsapp);
    setPreparedChannel("whatsapp");
    setPreparedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  const handleRubikaClick = (event) => {
    if (!validateForSend()) {
      event.preventDefault();
      return;
    }
    setPreparedChannel("rubika");
    setPreparedUrl(buildRubikaLink(buildMessage(), site.rubikaHandle));
    setSubmitted(true);
  };

  const errorCount = Object.keys(errors).filter((key) => errors[key]).length;
  const charCount = values.message.trim().length;

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.topAccent} aria-hidden="true" />
      <div className={styles.ambientGlow} aria-hidden="true" />

      <div className={styles.header}>
        <span className={styles.badge}>
          <MessageSquarePlus size={13} strokeWidth={2} />
          <span>ارتباط مستقیم با مدیریت</span>
        </span>
        <h2 className={styles.title}>ارسال پیام به فروشگاه</h2>
        <p className={styles.subtitle}>
          جزئیات درخواست خود را وارد کنید تا پیام منظم شما در واتس‌اپ آماده شود
          و با یک کلیک ارسال گردد.
        </p>
      </div>

      <div className={styles.row}>
        <label className={styles.field}>
          <span className={styles.labelRow}>
            <span className={styles.label}>نام و نام خانوادگی</span>
            <User
              size={13}
              strokeWidth={1.8}
              className={styles.labelIcon}
              aria-hidden="true"
            />
          </span>
          <div className={styles.inputShell} data-error={Boolean(errors.name)}>
            <input
              ref={nameInputRef}
              type="text"
              value={values.name}
              onChange={update("name")}
              className={styles.input}
              placeholder="مثال: علی رضایی"
              autoComplete="name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "error-name" : undefined}
            />
          </div>
          {errors.name ? (
            <span className={styles.error} id="error-name">
              <AlertCircle size={13} strokeWidth={2} />
              <span>{errors.name}</span>
            </span>
          ) : null}
        </label>

        <label className={styles.field}>
          <span className={styles.labelRow}>
            <span className={styles.label}>شماره موبایل</span>
            <Phone
              size={13}
              strokeWidth={1.8}
              className={styles.labelIcon}
              aria-hidden="true"
            />
          </span>
          <div className={styles.inputShell} data-error={Boolean(errors.phone)}>
            <input
              ref={phoneInputRef}
              type="tel"
              value={values.phone}
              onChange={update("phone")}
              className={`${styles.input} ${styles.ltrInput}`}
              placeholder="۰۹۱۲۳۴۵۶۷۸۹ یا +۹۸۹۱۲۳۴۵۶۷۸۹"
              dir="ltr"
              inputMode="tel"
              autoComplete="tel"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "error-phone" : undefined}
            />
          </div>
          {errors.phone ? (
            <span className={styles.error} id="error-phone">
              <AlertCircle size={13} strokeWidth={2} />
              <span>{errors.phone}</span>
            </span>
          ) : null}
        </label>
      </div>

      <div
        className={styles.field}
        role="group"
        aria-labelledby="subject-group-label"
      >
        <div className={styles.labelRow}>
          <span id="subject-group-label" className={styles.label}>
            موضوع پیام
          </span>
        </div>
        <div className={styles.subjectChips}>
          {subjects.map(({ label, icon: Icon }) => {
            const active = values.subject === label;
            return (
              <button
                key={label}
                type="button"
                className={styles.chip}
                data-active={active}
                aria-pressed={active}
                onClick={() => {
                  setValues((current) => ({ ...current, subject: label }));
                  setSubmitted(false);
                }}
              >
                <Icon
                  size={14}
                  strokeWidth={1.9}
                  className={styles.chipIcon}
                  aria-hidden="true"
                />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <label className={styles.field}>
        <span className={styles.labelRow}>
          <span className={styles.label}>متن پیام</span>
          <span className={styles.counter} data-ready={charCount >= 10}>
            {toPersianDigits(charCount)} حرف
          </span>
        </span>
        <div className={styles.inputShell} data-error={Boolean(errors.message)}>
          <textarea
            ref={messageInputRef}
            value={values.message}
            onChange={update("message")}
            className={`${styles.input} ${styles.textarea}`}
            placeholder="مدل گوشی موردنظر، قطعه یا لوازم جانبی یا مشکل دستگاه را با جزئیات بنویسید..."
            rows={5}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "error-message" : undefined}
          />
        </div>
        {errors.message ? (
          <span className={styles.error} id="error-message">
            <AlertCircle size={13} strokeWidth={2} />
            <span>{errors.message}</span>
          </span>
        ) : null}
      </label>

      {errorCount > 0 ? (
        <p className={styles.summaryError} role="alert">
          <AlertCircle size={15} strokeWidth={2} />
          <span>{toPersianDigits(errorCount)} مورد نیاز به اصلاح دارد.</span>
        </p>
      ) : null}

      <div className={styles.footer}>
        <div className={styles.actions}>
          <button type="submit" className={styles.submit}>
            <Send size={16} strokeWidth={2} className={styles.submitIcon} />
            <span> آماده سازی پیام در واتس‌اپ</span>
          </button>

          <RubikaLink
            message={buildMessage()}
            onClick={handleRubikaClick}
            className={styles.rubikaBtn}
            aria-label={`پیام در روبیکا (${site.rubikaHandle})`}
          >
            <Send size={15} strokeWidth={2} aria-hidden="true" />
            <span> آماده سازی پیام در روبیکا</span>
          </RubikaLink>
        </div>

        <p className={styles.hint}>
          اطلاعات شما در سایت ذخیره نمی‌شود و متن پیام مستقیماً در واتس‌اپ برای
          شما ساخته می‌شود.
        </p>
      </div>

      {submitted ? (
        <div className={styles.success} role="status">
          <div className={styles.successMain}>
            <CheckCircle2
              size={17}
              strokeWidth={2}
              className={styles.successIcon}
            />
            <span>
              پیام شما آماده شد. اگر پنجره {preparedChannel === "rubika" ? "روبیکا" : "واتس‌اپ"} باز
              نشد، روی لینک زیر بزنید.
            </span>
          </div>
          {preparedUrl ? (
            <a
              href={preparedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.reopenLink}
            >
              <span>باز کردن {preparedChannel === "rubika" ? "روبیکا" : "واتس‌اپ"}</span>
              <ExternalLink size={13} strokeWidth={2} />
            </a>
          ) : null}
        </div>
      ) : null}
    </form>
  );
}

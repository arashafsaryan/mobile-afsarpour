'use client';

import { useEffect, useState } from 'react';
import { ExternalLink, Plus, Save, ShieldCheck, Trash2, Wifi, Zap } from 'lucide-react';
import AdminAlert from '@/components/admin/ui/AdminAlert/AdminAlert';
import AdminButton from '@/components/admin/ui/AdminButton/AdminButton';
import AdminCard from '@/components/admin/ui/AdminCard/AdminCard';
import AdminInput from '@/components/admin/ui/AdminInput/AdminInput';
import { hasVpnErrors, validateVpnSettings } from '@/lib/admin/vpnValidation';
import { vpnService } from '@/services/admin/vpnService';
import pageStyles from '../adminPage.module.css';
import styles from './vpn.module.css';

const ICONS = { Zap, ShieldCheck };

const emptyContent = { eyebrow: '', heading: '', lead: '', note: '' };

const splitFeatures = (text) =>
  String(text || '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

const toFormPlans = (plans = []) =>
  plans.map((plan) => ({
    slug: plan.slug,
    name: plan.name || '',
    latin: plan.latin || '',
    icon: plan.icon || 'Zap',
    badge: plan.badge || '',
    tagline: plan.tagline || '',
    featuresText: (plan.features || []).join('\n'),
    tiers: (plan.tiers || []).map((tier) => ({
      label: tier.label || '',
      price: tier.price === null || tier.price === undefined ? '' : String(tier.price),
    })),
  }));

const toPayloadPlans = (plans = []) =>
  plans.map((plan) => ({
    slug: plan.slug,
    name: plan.name.trim(),
    latin: plan.latin.trim(),
    icon: plan.icon,
    badge: plan.badge.trim(),
    tagline: plan.tagline.trim(),
    features: splitFeatures(plan.featuresText),
    tiers: plan.tiers.map((tier) => ({
      label: tier.label.trim(),
      price: tier.price,
    })),
  }));

export default function AdminVpnPage() {
  const [content, setContent] = useState(emptyContent);
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});
  const [flash, setFlash] = useState(null);

  useEffect(() => {
    let active = true;
    vpnService
      .getSettings()
      .then((settings) => {
        if (!active || !settings) return;
        setContent({ ...emptyContent, ...(settings.content || {}) });
        setPlans(toFormPlans(settings.plans));
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setLoadError('بارگذاری محتوای صفحه فیلترشکن ممکن نشد. صفحه را دوباره بارگذاری کنید.');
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

  const clearError = (key) => {
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
    setFlash(null);
  };

  const handleContent = (field, value) => {
    setContent((current) => ({ ...current, [field]: value }));
    clearError(`content.${field}`);
  };

  const handlePlan = (index, field, value) => {
    setPlans((current) =>
      current.map((plan, planIndex) =>
        planIndex === index ? { ...plan, [field]: value } : plan,
      ),
    );
    clearError(`plans.${index}.${field}`);
  };

  const handleTier = (planIndex, tierIndex, field, value) => {
    setPlans((current) =>
      current.map((plan, index) =>
        index === planIndex
          ? {
              ...plan,
              tiers: plan.tiers.map((tier, tIndex) =>
                tIndex === tierIndex ? { ...tier, [field]: value } : tier,
              ),
            }
          : plan,
      ),
    );
    clearError(`plans.${planIndex}.tiers.${tierIndex}.${field}`);
  };

  const addTier = (planIndex) => {
    setPlans((current) =>
      current.map((plan, index) =>
        index === planIndex
          ? { ...plan, tiers: [...plan.tiers, { label: '', price: '' }] }
          : plan,
      ),
    );
    clearError(`plans.${planIndex}.tiers`);
  };

  const removeTier = (planIndex, tierIndex) => {
    setPlans((current) =>
      current.map((plan, index) =>
        index === planIndex
          ? { ...plan, tiers: plan.tiers.filter((_, tIndex) => tIndex !== tierIndex) }
          : plan,
      ),
    );
    setErrors({});
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (saving) return;

    const values = {
      content: {
        eyebrow: content.eyebrow.trim(),
        heading: content.heading.trim(),
        lead: content.lead.trim(),
        note: content.note.trim(),
      },
      plans: toPayloadPlans(plans),
    };

    const nextErrors = validateVpnSettings(values);
    if (hasVpnErrors(nextErrors)) {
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
      const saved = await vpnService.saveSettings(values);
      if (saved) {
        setContent({ ...emptyContent, ...(saved.content || {}) });
        setPlans(toFormPlans(saved.plans));
      }
      setFlash({
        type: 'success',
        message: 'تغییرات صفحه فیلترشکن ذخیره شد و در سایت نمایش داده می‌شود.',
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
            <Wifi size={13} strokeWidth={2} aria-hidden="true" />
            مدیریت محتوا
          </span>
          <h1 className={pageStyles.title}>صفحه فیلترشکن (VPN)</h1>
          <p className={pageStyles.lead}>
            متن‌های صفحه، حجم‌ها، قیمت‌ها و ویژگی‌های پلن‌های V2Ray و WireGuard را ویرایش کنید.
            تغییرات پس از ذخیره بلافاصله در صفحه فیلترشکن فروشگاه نمایش داده می‌شود.
          </p>
        </div>

        <div className={pageStyles.headerActions}>
          <AdminButton
            href="/vpn"
            target="_blank"
            rel="noreferrer"
            variant="secondary"
            icon={<ExternalLink size={15} strokeWidth={1.9} aria-hidden="true" />}
          >
            مشاهده صفحه فیلترشکن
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
          در حال بارگذاری محتوای صفحه فیلترشکن…
        </div>
      ) : (
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <AdminCard>
            <h2 className={styles.cardTitle}>متن‌های صفحه</h2>
            <div className={styles.form}>
              <div className={styles.gridTwo}>
                <AdminInput
                  label="عنوان بخش پلن‌ها"
                  value={content.heading}
                  onChange={(event) => handleContent('heading', event.target.value)}
                  error={errors['content.heading']}
                  placeholder="پلن خود را انتخاب کنید"
                  maxLength={80}
                  required
                />

                <AdminInput
                  label="زیرعنوان انگلیسی (اختیاری)"
                  value={content.eyebrow}
                  onChange={(event) => handleContent('eyebrow', event.target.value)}
                  error={errors['content.eyebrow']}
                  placeholder="CHOOSE YOUR PLAN"
                  ltr
                  maxLength={40}
                />
              </div>

              <AdminInput
                label="توضیح زیر عنوان (اختیاری)"
                value={content.lead}
                onChange={(event) => handleContent('lead', event.target.value)}
                error={errors['content.lead']}
                multiline
                rows={2}
                maxLength={320}
              />

              <AdminInput
                label="متن پایانی صفحه (اختیاری)"
                value={content.note}
                onChange={(event) => handleContent('note', event.target.value)}
                error={errors['content.note']}
                multiline
                rows={2}
                maxLength={320}
              />
            </div>
          </AdminCard>

          {errors.plans ? <AdminAlert tone="danger">{errors.plans}</AdminAlert> : null}

          {plans.map((plan, index) => {
            const Icon = ICONS[plan.icon] || Zap;
            const prefix = `plans.${index}`;
            return (
              <AdminCard key={plan.slug}>
                <div className={styles.planHead}>
                  <span className={styles.planIcon} aria-hidden="true">
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                  <div>
                    <h2 className={styles.cardTitle}>{plan.name || plan.latin || plan.slug}</h2>
                    <span className={styles.planSlug} dir="ltr">
                      {plan.slug}
                    </span>
                  </div>
                </div>

                <div className={styles.form}>
                  <div className={styles.gridTwo}>
                    <AdminInput
                      label="نام پلن"
                      value={plan.name}
                      onChange={(event) => handlePlan(index, 'name', event.target.value)}
                      error={errors[`${prefix}.name`]}
                      placeholder="فیلترشکن V2Ray"
                      maxLength={60}
                      required
                    />

                    <AdminInput
                      label="نام لاتین"
                      value={plan.latin}
                      onChange={(event) => handlePlan(index, 'latin', event.target.value)}
                      error={errors[`${prefix}.latin`]}
                      placeholder="V2RAY"
                      ltr
                      maxLength={24}
                    />
                  </div>

                  <div className={styles.gridTwo}>
                    <AdminInput
                      label="برچسب (اختیاری)"
                      value={plan.badge}
                      onChange={(event) => handlePlan(index, 'badge', event.target.value)}
                      error={errors[`${prefix}.badge`]}
                      placeholder="محبوب‌ترین"
                      maxLength={30}
                    />

                    <AdminInput
                      label="توضیح کوتاه"
                      value={plan.tagline}
                      onChange={(event) => handlePlan(index, 'tagline', event.target.value)}
                      error={errors[`${prefix}.tagline`]}
                      placeholder="سرعت بالا و حجم مناسب برای استفاده روزمره"
                      maxLength={160}
                    />
                  </div>

                  <AdminInput
                    label="ویژگی‌ها (هر خط یک مورد)"
                    value={plan.featuresText}
                    onChange={(event) => handlePlan(index, 'featuresText', event.target.value)}
                    error={errors[`${prefix}.features`]}
                    hint="این موارد با علامت تیک زیر پلن نمایش داده می‌شوند."
                    multiline
                    rows={4}
                  />

                  <div className={styles.tiersHead}>
                    <h3 className={styles.tiersTitle}>حجم‌ها و قیمت‌ها (تومان)</h3>
                    <AdminButton
                      variant="secondary"
                      size="sm"
                      onClick={() => addTier(index)}
                      icon={<Plus size={15} strokeWidth={2} aria-hidden="true" />}
                    >
                      افزودن حجم
                    </AdminButton>
                  </div>

                  {errors[`${prefix}.tiers`] ? (
                    <p className={styles.tiersError} role="alert">
                      {errors[`${prefix}.tiers`]}
                    </p>
                  ) : null}

                  <div className={styles.tiers}>
                    {plan.tiers.map((tier, tierIndex) => (
                      <div key={tierIndex} className={styles.tierRow}>
                        <AdminInput
                          aria-label={`عنوان حجم ${tierIndex + 1} در ${plan.name}`}
                          value={tier.label}
                          onChange={(event) =>
                            handleTier(index, tierIndex, 'label', event.target.value)
                          }
                          error={errors[`${prefix}.tiers.${tierIndex}.label`]}
                          placeholder="مثلاً ۲۰ گیگ"
                          maxLength={40}
                        />
                        <AdminInput
                          aria-label={`قیمت ${tier.label || 'حجم'} در ${plan.name} به تومان`}
                          value={tier.price}
                          onChange={(event) =>
                            handleTier(index, tierIndex, 'price', event.target.value)
                          }
                          error={errors[`${prefix}.tiers.${tierIndex}.price`]}
                          placeholder="150000"
                          suffix="تومان"
                          ltr
                          inputMode="numeric"
                        />
                        <button
                          type="button"
                          className={styles.tierRemove}
                          onClick={() => removeTier(index, tierIndex)}
                          disabled={plan.tiers.length <= 1}
                          title="حذف این حجم"
                          aria-label={`حذف حجم ${tier.label || tierIndex + 1} از ${plan.name}`}
                        >
                          <Trash2 size={16} strokeWidth={1.9} aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </AdminCard>
            );
          })}

          <div className={styles.actions}>
            <AdminButton
              variant="secondary"
              href="/vpn"
              target="_blank"
              rel="noreferrer"
              icon={<ExternalLink size={15} strokeWidth={1.9} aria-hidden="true" />}
            >
              مشاهده صفحه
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

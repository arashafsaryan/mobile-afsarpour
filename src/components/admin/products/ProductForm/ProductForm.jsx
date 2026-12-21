'use client';

import { useEffect, useRef, useState } from 'react';
import {
  CircleDollarSign,
  Images,
  Info,
  ListChecks,
  Package,
  Save,
  SlidersHorizontal,
} from 'lucide-react';
import AdminAlert from '@/components/admin/ui/AdminAlert/AdminAlert';
import AdminButton from '@/components/admin/ui/AdminButton/AdminButton';
import AdminCard from '@/components/admin/ui/AdminCard/AdminCard';
import AdminInput from '@/components/admin/ui/AdminInput/AdminInput';
import AdminSelect from '@/components/admin/ui/AdminSelect/AdminSelect';
import AdminToggle from '@/components/admin/ui/AdminToggle/AdminToggle';
import ColorEditor from '@/components/admin/products/ColorEditor/ColorEditor';
import ProductImageManager from '@/components/admin/products/ProductImageManager/ProductImageManager';
import ProductPreview from '@/components/admin/products/ProductPreview/ProductPreview';
import SpecEditor from '@/components/admin/products/SpecEditor/SpecEditor';
import { brands } from '@/data/brands';
import { categories } from '@/data/categories';
import { useAdminCategories } from '@/hooks/admin/useAdminCategories';
import { hasErrors, validateProductForm } from '@/lib/admin/validation';
import { digitsOnly, formatAmountInput, parseAmount } from '@/utils/admin/formatPrice';
import {
  createEmptyProduct,
  slugify,
  toFormValues,
} from '@/utils/admin/productHelpers';
import { toPersianDigits } from '@/utils/format';
import styles from './ProductForm.module.css';

const brandOptions = brands.map((brand) => ({ value: brand.slug, label: brand.titleFa }));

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

function buildInitialValues(initialProduct, mode) {
  if (mode === 'edit' && initialProduct) return toFormValues(initialProduct);
  return {
    ...createEmptyProduct(),
    brand: brands[0]?.slug || '',
    category: categories[0]?.slug || '',
  };
}

/**
 * Complete add/edit product form. Follows the existing product schema,
 * keeps every storefront field, and previews changes live.
 */
export default function ProductForm({
  mode = 'create',
  initialProduct = null,
  products = [],
  onSubmit,
  cancelHref = '/admin/products',
}) {
  const isEdit = mode === 'edit';
  const { categories: categoryList } = useAdminCategories();
  const categoryOptions = categoryList.map((category) => ({
    value: category.slug,
    label: category.title,
  }));
  const [values, setValues] = useState(() => buildInitialValues(initialProduct, mode));
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [summaryError, setSummaryError] = useState(false);
  const [slugTouched, setSlugTouched] = useState(isEdit);
  const formRef = useRef(null);

  useEffect(() => {
    if (summaryError) {
      formRef.current?.scrollIntoView({ block: 'start' });
    }
  }, [summaryError]);

  const clearFieldError = (name) => {
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  };

  const handleField = (name, value) => {
    setValues((current) => {
      const next = { ...current, [name]: value };
      if (name === 'nameLatin' && !slugTouched) {
        next.slug = slugify(value);
      }
      return next;
    });

    if (name === 'slug') setSlugTouched(true);
    if (name === 'price') clearFieldError('oldPrice');
    clearFieldError(name);
    if (formError) setFormError('');
    if (summaryError) setSummaryError(false);
  };

  const handleImages = (images) => {
    setValues((current) => ({ ...current, images }));
    clearFieldError('images');
    if (summaryError) setSummaryError(false);
  };

  const handleSpecs = (specs) => {
    setValues((current) => ({ ...current, specs }));
    clearFieldError('specs');
    if (summaryError) setSummaryError(false);
  };

  const handleColors = (colors) => {
    setValues((current) => ({ ...current, colors }));
    clearFieldError('colors');
    if (summaryError) setSummaryError(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    const nextErrors = validateProductForm(values, {
      products,
      mode,
      categories: categoryList,
    });
    if (hasErrors(nextErrors)) {
      setErrors(nextErrors);
      setSummaryError(true);
      setFormError('');
      return;
    }

    setErrors({});
    setSummaryError(false);
    setFormError('');
    setSubmitting(true);

    const payload = {
      name: values.name.trim(),
      nameLatin: values.nameLatin.trim(),
      slug: values.slug.trim(),
      brand: values.brand,
      category: values.category,
      price: parseAmount(values.price),
      oldPrice: parseAmount(values.oldPrice),
      inStock: Boolean(values.inStock),
      featured: Boolean(values.featured),
      isNew: Boolean(values.isNew),
      archived: Boolean(values.archived),
      art: values.art || 'phone',
      accent: values.accent || '#8ea7c9',
      tagline: values.tagline.trim(),
      shortDescription: values.shortDescription.trim(),
      description: values.description.trim(),
      specs: values.specs.map((spec) => ({
        label: spec.label.trim(),
        value: spec.value.trim(),
      })),
      colors: values.colors.map((color) => color.trim()).filter(Boolean),
      images: values.images,
    };

    try {
      await onSubmit(payload);
    } catch (error) {
      setSubmitting(false);
      if (error?.errors && typeof error.errors === 'object') {
        setErrors(error.errors);
        setSummaryError(true);
      }
      setFormError(error?.message || 'ذخیره محصول ممکن نشد. لطفاً دوباره تلاش کنید.');
    }
  };

  const errorCount = Object.keys(errors).length;
  const slugChanged = isEdit && values.slug !== initialProduct?.slug;

  return (
    <form ref={formRef} className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.layout}>
        <div className={styles.mainCol}>
          {summaryError && errorCount > 0 ? (
            <AdminAlert tone="danger" title="لطفاً خطاهای فرم را برطرف کنید">
              {toPersianDigits(errorCount)} مورد نیاز به اصلاح دارد. فیلدهای مشخص‌شده را بررسی
              کنید.
            </AdminAlert>
          ) : null}

          {formError ? <AdminAlert tone="danger">{formError}</AdminAlert> : null}

          {isEdit && initialProduct?.archived ? (
            <AdminAlert tone="warning" title="این محصول بایگانی شده است">
              اطلاعات آن قابل ویرایش است، اما تا زمانی که از صفحه محصولات بازگردانده نشود در
              فروشگاه نمایش داده نمی‌شود.
            </AdminAlert>
          ) : null}

          <AdminCard className={styles.sectionCard}>
            <SectionHeader
              icon={<Package size={18} strokeWidth={1.9} />}
              title="اطلاعات پایه"
              description="نام، مدل، نشانی محصول، برند و دسته‌بندی را مشخص کنید."
            />

            <div className={styles.fields}>
              <div className={styles.gridTwo}>
                <AdminInput
                  label="نام فارسی محصول"
                  value={values.name}
                  onChange={(event) => handleField('name', event.target.value)}
                  error={errors.name}
                  placeholder="مثلاً آیفون ۱۵ پرو مکس"
                  maxLength={120}
                  required
                />
                <AdminInput
                  label="نام لاتین یا مدل"
                  value={values.nameLatin}
                  onChange={(event) => handleField('nameLatin', event.target.value)}
                  error={errors.nameLatin}
                  placeholder="iPhone 15 Pro Max"
                  maxLength={120}
                  hint="برای جستجوی لاتین و نمایش زیر نام فارسی"
                  ltr
                  required
                />
              </div>

              <AdminInput
                label="نشانی محصول (اسلاگ)"
                value={values.slug}
                onChange={(event) => handleField('slug', event.target.value)}
                error={errors.slug}
                placeholder="iphone-15-pro-max-256"
                hint={
                  isEdit
                    ? 'اسلاگ فعلی حفظ می‌شود؛ فقط در صورت نیاز آن را تغییر دهید.'
                    : 'به‌صورت خودکار از نام لاتین ساخته می‌شود و قابل ویرایش است.'
                }
                ltr
                required
              />

              {slugChanged ? (
                <AdminAlert tone="warning">
                  با تغییر اسلاگ، نشانی عمومی قبلی محصول
                  <span dir="ltr" className={styles.inlineCode}>
                    {' '}
                    /products/{initialProduct.slug}{' '}
                  </span>
                  از دسترس خارج می‌شود. اگر لینک قبلی را منتشر کرده‌اید، اسلاگ را تغییر ندهید.
                </AdminAlert>
              ) : null}

              <div className={styles.gridTwo}>
                <AdminSelect
                  label="برند"
                  value={values.brand}
                  onChange={(event) => handleField('brand', event.target.value)}
                  error={errors.brand}
                  options={brandOptions}
                  required
                />
                <AdminSelect
                  label="دسته‌بندی"
                  value={values.category}
                  onChange={(event) => handleField('category', event.target.value)}
                  error={errors.category}
                  options={categoryOptions}
                  required
                />
              </div>

              <AdminInput
                label="شعار محصول"
                value={values.tagline}
                onChange={(event) => handleField('tagline', event.target.value)}
                error={errors.tagline}
                placeholder="مثلاً تیتانیوم، سبک‌تر و حرفه‌ای‌تر"
                hint="یک جمله کوتاه که زیر نام محصول در کارت فروشگاه نمایش داده می‌شود."
                maxLength={140}
              />

              <AdminInput
                label="توضیح کوتاه"
                value={values.shortDescription}
                onChange={(event) => handleField('shortDescription', event.target.value)}
                error={errors.shortDescription}
                placeholder="خلاصه‌ای از مهم‌ترین ویژگی‌های محصول"
                hint={`${toPersianDigits(values.shortDescription.length)} از ۳۲۰ نویسه`}
                multiline
                rows={3}
                maxLength={320}
                required
              />

              <AdminInput
                label="توضیحات کامل"
                value={values.description}
                onChange={(event) => handleField('description', event.target.value)}
                error={errors.description}
                placeholder="توضیحات کامل محصول را بنویسید…"
                hint={`${toPersianDigits(values.description.length)} از ۵۰۰۰ نویسه`}
                multiline
                rows={7}
                maxLength={5000}
                required
              />
            </div>
          </AdminCard>

          <AdminCard className={styles.sectionCard}>
            <SectionHeader
              icon={<CircleDollarSign size={18} strokeWidth={1.9} />}
              title="قیمت‌گذاری"
              description="قیمت‌ها به تومان ثبت می‌شوند. قیمت قبلی اختیاری است."
            />

            <div className={styles.gridTwo}>
              <AdminInput
                label="قیمت فعلی"
                value={formatAmountInput(values.price)}
                onChange={(event) => handleField('price', digitsOnly(event.target.value))}
                error={errors.price}
                placeholder="۹۴٬۵۰۰٬۰۰۰"
                hint="فقط عدد وارد کنید؛ جداکننده هزارگان خودکار نمایش داده می‌شود."
                inputMode="numeric"
                autoComplete="off"
                suffix="تومان"
                required
              />
              <AdminInput
                label="قیمت قبلی (اختیاری)"
                value={formatAmountInput(values.oldPrice)}
                onChange={(event) => handleField('oldPrice', digitsOnly(event.target.value))}
                error={errors.oldPrice}
                placeholder="۹۸٬۹۰۰٬۰۰۰"
                hint="اگر خالی بماند، قیمت خط‌خورده در فروشگاه نمایش داده نمی‌شود."
                inputMode="numeric"
                autoComplete="off"
                suffix="تومان"
              />
            </div>
          </AdminCard>

          <AdminCard className={styles.sectionCard}>
            <SectionHeader
              icon={<SlidersHorizontal size={18} strokeWidth={1.9} />}
              title="موجودی و نمایش"
              description="وضعیت نمایش محصول در فروشگاه و بخش‌های ویژه را کنترل کنید."
            />

            <div className={styles.toggleGrid}>
              <AdminToggle
                id="product-instock"
                checked={values.inStock}
                onChange={(checked) => handleField('inStock', checked)}
                label="موجود در فروشگاه"
                description="اگر خاموش باشد، محصول «ناموجود» نمایش داده می‌شود."
                tone="success"
              />
              <AdminToggle
                id="product-featured"
                checked={values.featured}
                onChange={(checked) => handleField('featured', checked)}
                label="محصول ویژه"
                description="نمایش در بخش انتخاب‌های ویژه صفحه اصلی."
                tone="accent"
              />
              <AdminToggle
                id="product-new"
                checked={values.isNew}
                onChange={(checked) => handleField('isNew', checked)}
                label="محصول جدید"
                description="نمایش برچسب «جدید» روی کارت محصول."
                tone="info"
              />
            </div>
          </AdminCard>

          <AdminCard className={styles.sectionCard}>
            <SectionHeader
              icon={<ListChecks size={18} strokeWidth={1.9} />}
              title="مشخصات فنی و رنگ‌ها"
              description="ویژگی‌های فنی و رنگ‌های قابل بررسی محصول را وارد کنید."
            />

            <div className={styles.stack}>
              <SpecEditor specs={values.specs} onChange={handleSpecs} error={errors.specs} />
              <div className={styles.divider} />
              <ColorEditor colors={values.colors} onChange={handleColors} error={errors.colors} />
            </div>
          </AdminCard>

          <AdminCard className={styles.sectionCard}>
            <SectionHeader
              icon={<Images size={18} strokeWidth={1.9} />}
              title="تصاویر محصول"
              description="یک تا سه تصویر واقعی انتخاب کنید. تصویر اول در کارت محصول و نتایج جستجو نمایش داده می‌شود."
            />

            <ProductImageManager
              images={values.images}
              onChange={handleImages}
              error={errors.images}
            />

            {isEdit && values.images.length === 0 ? (
              <p className={styles.legacyImageNote}>
                <Info size={14} strokeWidth={1.9} aria-hidden="true" />
                این محصول هنوز تصویر واقعی ندارد و فعلاً با نمایش جایگزین دیده می‌شود. می‌توانید
                همین حالا تصویر اضافه کنید یا بعداً این کار را انجام دهید.
              </p>
            ) : null}
          </AdminCard>
        </div>

        <div className={styles.sideCol}>
          <ProductPreview product={values} categories={categoryList} />
        </div>
      </div>

      <div className={styles.actionBar}>
        <span className={styles.actionHint}>
          فیلدهای دارای <span aria-hidden="true">*</span> الزامی هستند. پس از ذخیره، اطلاعات
          روی سرور ثبت و در فروشگاه عمومی نمایش داده می‌شود.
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
                : 'ذخیره و ایجاد محصول'}
          </AdminButton>
        </div>
      </div>
    </form>
  );
}

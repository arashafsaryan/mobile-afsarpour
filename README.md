# موبایل افسرپور — Mobile Afsarpour

وب‌سایت فارسی و راست‌به‌چپ فروشگاه موبایل افسرپور در دهدشت: فروشگاه محصولات، صفحه محصول،
خدمات تعمیرات، درباره ما و تماس با ما. سفارش‌ها از طریق واتس‌اپ ثبت می‌شوند و درگاه پرداخت
آنلاین وجود ندارد.

## اجرای پروژه

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # ساخت نسخه production
npm start
```

## تکنولوژی

- Next.js 15 (App Router) — جاوااسکریپت و JSX، بدون TypeScript
- React 19
- CSS Modules برای هر کامپوننت (بدون Tailwind و بدون styled-components)
- Framer Motion برای انیمیشن‌ها
- Lucide React برای آیکن‌ها
- فونت Vazirmatn با `next/font`

## ساختار پوشه‌ها

```text
public/images/owner/      تصاویر مالک (راهنما در همان پوشه)
src/app/                  مسیرهای App Router
  products/[slug]/        صفحه جزئیات محصول
src/components/layout/    Footer، FloatingWhatsApp
src/components/navigation/Header، MobileMenu
src/components/search/    جستجوی سراسری (Ctrl + K)
src/components/common/    Reveal، SectionHeading، Button، ProductArt، OwnerPhoto
src/components/home/      بخش‌های صفحه اصلی
src/components/products/  ProductCard، ProductExplorer، ProductGallery، ProductActions
src/components/services/  بخش‌های صفحه خدمات
src/components/about/     بخش‌های صفحه درباره ما
src/components/contact/   بخش‌های صفحه تماس
src/data/                 محصولات، دسته‌ها، برندها، خدمات، نظرات، منو
src/config/               اطلاعات فروشگاه و تنظیمات حرکت
src/hooks/                هوک‌های جستجو، فیلتر، قفل اسکرول
src/utils/                قالب‌بندی اعداد، لینک واتس‌اپ، ایندکس جستجو
src/styles/variables.css  توکن‌های طراحی
```

قاعده: هر کامپوننت یک فایل `.jsx` و یک فایل `.module.css` مخصوص خودش دارد. `globals.css`
فقط شامل reset، تایپوگرافی پایه و کلاس‌های عمومی مانند `.container` است.

## ویرایش محتوا

- **محصولات:** `src/data/products.js` — نام، برند، دسته، قیمت، موجودی، مشخصات و توضیحات.
- **دسته‌ها و برندها:** `src/data/categories.js` و `src/data/brands.js`
- **خدمات و سوالات متداول:** `src/data/services.js`
- **نظرات مشتریان:** `src/data/testimonials.js` (محتوای فعلی نمونه است)
- **اطلاعات فروشگاه (تلفن، آدرس، واتس‌اپ):** `src/config/site.js`

> قیمت‌ها و موجودی‌های فعلی داده نمایشی هستند و قیمت قطعی فروشگاه محسوب نمی‌شوند. پیش از
> انتشار، آن‌ها را با اطلاعات واقعی جایگزین کنید.

## تصاویر مالک

چهار عکس اصلی را با نام‌های زیر در `public/images/owner/` قرار دهید:

- `hero-portrait.png` — تصویر هیرو (ترجیحاً PNG بدون پس‌زمینه)
- `repair-work.jpg` — عکس کار با میکروسکوپ
- `owner-portrait.jpg` — پرتره صفحه درباره ما
- `store.jpg` — عکس فروشگاه / کار با گوشی

تا زمانی که فایلی موجود نباشد، کامپوننت `OwnerPhoto` یک جای‌گزین طراحی‌شده نشان می‌دهد و
هیچ درخواست تصویر ناموجودی ارسال نمی‌شود. چهره مالک در عکس‌ها نباید تغییر کند.

## سفارش با واتس‌اپ

شماره واتس‌اپ در `src/config/site.js` تعریف شده است (`whatsapp: 989178448738`).
پیام‌های آماده در `src/utils/whatsapp.js` ساخته و با `encodeURIComponent` کدگذاری می‌شوند:

- پیام سفارش محصول همراه با نام محصول و آدرس صفحه
- پیام عمومی فروشگاه
- پیام درخواست خدمات تعمیرات
- پیام فرم تماس (پس از اعتبارسنجی سمت کلاینت)

کلیک روی دکمه واتس‌اپ به معنی ثبت سفارش نیست؛ سفارش در گفتگو تأیید می‌شود.

## دسترس‌پذیری و SEO

- زبان `fa` و جهت `rtl` در سطح `html`
- متادیتای فارسی، Open Graph و canonical برای همه صفحات
- متادیتای داینامیک و داده ساختاریافته Product برای هر محصول
- `sitemap.xml` و `robots.txt` از طریق `app/sitemap.js` و `app/robots.js`
- ناوبری با صفحه‌کلید: جستجو با `Ctrl/Cmd + K`، بستن با `Esc`، حرکت با کلیدهای جهت و `Enter`
- احترام به `prefers-reduced-motion` برای کاهش انیمیشن

# موبایل افسرپور — Mobile Afsarpour

وب‌سایت فارسی و راست‌به‌چپ فروشگاه موبایل افسرپور در دهدشت: فروشگاه محصولات، صفحه محصول،
خدمات تعمیرات، درباره ما، تماس با ما و پنل مدیریت در `/admin`. سفارش‌ها از طریق واتس‌اپ و
روبیکا ثبت می‌شوند و درگاه پرداخت آنلاین وجود ندارد.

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
- SQLite با `better-sqlite3` برای محصولات، مدیر و نشست‌های ورود
- ذخیره‌سازی تصاویر روی دیسک سرور در `data/uploads`

## پنل مدیریت و بک‌اند

- **ورود مدیر:** یک حساب مدیر در جدول `admin_users` با رمز هش‌شده (scrypt) نگهداری می‌شود.
  نشست ورود در قالب کوکی `HttpOnly` و `SameSite=Lax` است و فقط هش توکن آن در دیتابیس ذخیره
  می‌شود. پس از ۵ تلاش ناموفق، ورود از همان IP برای ۱۵ دقیقه محدود می‌شود.
- **محصولات:** در جدول `products` در فایل `data/afsarpour.db` ذخیره می‌شوند. در اولین اجرا،
  ۱۵ محصول فعلی از `src/data/products.js` در دیتابیس کپی می‌شوند. تغییرات داشبورد بلافاصله در
  صفحه‌های عمومی دیده می‌شود و محصولات بایگانی‌شده از فروشگاه و sitemap حذف می‌شوند.
- **تصاویر:** حداکثر ۳ تصویر برای هر محصول، حداکثر ۵ مگابایت، فرمت JPG/PNG/WebP. فایل‌ها در
  `data/uploads` ذخیره و از مسیر `/api/uploads/<name>` نمایش داده می‌شوند. نوع واقعی فایل با
  امضای باینری بررسی می‌شود. با حذف محصول یا جایگزینی تصویر، فایل‌های بی‌استفاده پاک می‌شوند.
- **ساخت حساب مدیر:**
  - روش اول: در `.env.local` یا تنظیمات هاست، `ADMIN_USERNAME` و `ADMIN_PASSWORD` (حداقل ۸ نویسه)
    را قرار دهید. اگر جدول مدیر خالی باشد، در اولین ورود ساخته می‌شود.
  - روش دوم: `npm run admin:create -- <username> <password>` و برای تغییر رمز
    `npm run admin:create -- <username> <password> --update`

### متغیرهای محیطی

نمونه در `.env.example` آمده است:

| متغیر | کاربرد |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | نشانی نهایی سایت برای canonical، sitemap و داده ساختاریافته |
| `ADMIN_USERNAME` / `ADMIN_PASSWORD` | حساب مدیر اولیه |
| `DATA_DIR` | مسیر دیسک پایدار برای دیتابیس (پیش‌فرض: `data`) |
| `UPLOAD_DIR` | مسیر ذخیره تصاویر (پیش‌فرض: `data/uploads`) |
| `NEXT_PUBLIC_RUBIKA_URL` | لینک روبیکا (پیش‌فرض: `https://rubika.ir/09178448738`) |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | کد تأیید گوگل سرچ کنسول (اختیاری) |

> در هاست، `DATA_DIR` و `UPLOAD_DIR` را روی دیسک پایدار قرار دهید تا محصولات و تصاویر بعد از
> هر انتشار یا ری‌استارت از بین نروند. پوشه `data` در git نادیده گرفته می‌شود.

## استقرار در چابکان

1. مخزن GitHub را به چابکان وصل کنید یا با CLI آن را منتشر کنید (Node.js 20 یا بالاتر).
2. دستور ساخت `npm run build` و دستور اجرا `npm start` است.
3. متغیرهای محیطی بالا را در پنل چابکان تنظیم کنید؛ `NEXT_PUBLIC_SITE_URL` را بعد از اتصال
   دامنه روی نشانی واقعی (مثلاً `https://mobile-afsarpour.ir`) بگذارید.
4. یک دیسک پایدار به سرویس متصل کنید و `DATA_DIR` را به مسیر آن اشاره دهید.
5. رمز مدیر را قبل از انتشار تغییر دهید و از حساب پیش‌فرض محلی استفاده نکنید.
6. بعد از انتشار، `/admin`، `/robots.txt`، `/sitemap.xml` و یک صفحه محصول را بررسی کنید.

## ساختار پوشه‌ها

```text
public/images/owner/      تصاویر مالک و لوگو (راهنما در همان پوشه)
src/app/(site)/           صفحه‌های عمومی با هدر و فوتر فروشگاه
src/app/admin/            صفحه‌های پنل مدیریت
src/app/api/              API ورود، محصولات، آپلود و نمایش تصاویر
src/components/admin/     کامپوننت‌های پنل مدیریت
src/components/seo/       کامپوننت داده ساختاریافته JSON-LD
src/components/layout/    Footer، FloatingWhatsApp
src/components/navigation/Header، MobileMenu
src/components/search/    جستجوی سراسری (Ctrl + K)
src/components/common/    Reveal، SectionHeading، Button، ProductArt، OwnerPhoto
src/components/home/      بخش‌های صفحه اصلی
src/components/products/  ProductCard، ProductExplorer، ProductGallery، ProductActions
src/components/services/  بخش‌های صفحه خدمات
src/components/about/     بخش‌های صفحه درباره ما
src/components/contact/   بخش‌های صفحه تماس
src/data/                 داده اولیه محصولات، دسته‌ها، برندها، خدمات، نظرات، منو
src/config/               اطلاعات فروشگاه و تنظیمات حرکت
src/hooks/                هوک‌های جستجو، فیلتر، قفل اسکرول و مدیریت محصولات
src/lib/server/           دیتابیس، احراز هویت، اعتبارسنجی و کاتالوگ سمت سرور
src/services/admin/       کلاینت API پنل مدیریت
src/utils/                قالب‌بندی اعداد، لینک واتس‌اپ، ایندکس جستجو
src/styles/               توکن‌های طراحی فروشگاه و پنل
scripts/create-admin.mjs  ساخت یا تغییر رمز حساب مدیر
```

قاعده: هر کامپوننت یک فایل `.jsx` و یک فایل `.module.css` مخصوص خودش دارد. `globals.css`
فقط شامل reset، تایپوگرافی پایه و کلاس‌های عمومی مانند `.container` است.

## ویرایش محتوا

- **محصولات:** از طریق پنل `/admin/products` (ذخیره در دیتابیس). فایل `src/data/products.js`
  فقط داده اولیه برای ساخت اولیه دیتابیس است.
- **دسته‌ها و برندها:** `src/data/categories.js` و `src/data/brands.js`
- **خدمات و سوالات متداول:** `src/data/services.js`
- **نظرات مشتریان:** `src/data/testimonials.js` (محتوای فعلی نمونه است)
- **اطلاعات فروشگاه (تلفن، آدرس، ایمیل، ساعات کاری، واتس‌اپ، روبیکا):** `src/config/site.js`

ساعات کاری فروشگاه: شنبه تا پنجشنبه، ۹ تا ۱۳ و ۱۶ تا ۲۱.

## تصاویر مالک و لوگو

عکس‌های اصلی و لوگوی فروشگاه در `public/images/owner/` قرار دارند (`logo.webp`). این فایل
به‌صورت خودکار در هدر، فوتر، favicon، manifest و داده ساختاریافته استفاده می‌شود. برای جایگزینی
لوگو، فایل جدید را با یکی از نام‌های `logo.webp`، `logo.png`، `logo.jpg` یا `logo.svg` در همان
پوشه بگذارید. تا زمانی که فایل لوگو موجود نباشد، نشان متنی `MA` نمایش داده می‌شود.

## سفارش با واتس‌اپ و روبیکا

شماره واتس‌اپ و لینک روبیکا در `src/config/site.js` تعریف شده‌اند. پیام‌های آماده در
`src/utils/whatsapp.js` ساخته و با `encodeURIComponent` کدگذاری می‌شوند. کلیک روی دکمه
واتس‌اپ به معنی ثبت سفارش نیست؛ سفارش در گفتگو تأیید می‌شود.

## دسترس‌پذیری و SEO

- زبان `fa` و جهت `rtl` در سطح `html`
- متادیتای فارسی، Open Graph، Twitter Card و canonical برای همه صفحات
- داده ساختاریافته `Store`/`LocalBusiness` با ساعات کاری، آدرس، تلفن، ایمیل و `sameAs`
- `WebSite` با `SearchAction`، `Product` با قیمت و موجودی، `BreadcrumbList`، `Service` و `FAQPage`
- `sitemap.xml` پویا از محصولات فعال، `robots.txt` با مسدودسازی `/admin` و `/api/`
- `manifest.webmanifest` و آیکن‌های سایت
- ناوبری با صفحه‌کلید: جستجو با `Ctrl/Cmd + K`، بستن با `Esc`، حرکت با کلیدهای جهت و `Enter`
- احترام به `prefers-reduced-motion` برای کاهش انیمیشن

import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  AlertCircle,
  Apple,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  BatteryCharging,
  BookOpen,
  CheckCircle2,
  CircuitBoard,
  Code2,
  Cpu,
  Droplets,
  HelpCircle,
  Info,
  Instagram,
  Lightbulb,
  MessageCircle,
  Microscope,
  Phone,
  PowerOff,
  RefreshCw,
  Send,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  UserRound,
  Wrench,
} from 'lucide-react';
import ArticleCard from '@/components/articles/ArticleCard/ArticleCard';
import Reveal from '@/components/common/Reveal/Reveal';
import RubikaLink from '@/components/common/RubikaLink/RubikaLink';
import JsonLd from '@/components/seo/JsonLd';
import { getService, repairSteps } from '@/data/services';
import { serviceDetails, softwareSteps } from '@/data/serviceDetails';
import { getSiteInfo } from '@/lib/server/siteInfo';
import { getArticlesForService } from '@/lib/server/catalog';
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildGraph,
} from '@/lib/seo';
import { resolveServiceImage } from '@/utils/serviceImages';
import { buildWhatsAppLink, serviceInquiryMessage } from '@/utils/whatsapp';
import styles from './service.module.css';

export const dynamic = 'force-dynamic';

const icons = {
  Apple,
  BatteryCharging,
  CircuitBoard,
  Droplets,
  PowerOff,
  RefreshCw,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  UserRound,
  Wrench,
};

const categoryInfo = {
  hardware: { label: 'سخت‌افزار', icon: Cpu, color: 'hardware' },
  software: { label: 'نرم‌افزار', icon: Code2, color: 'software' },
};

const getCategory = (service) => (service?.category === 'software' ? 'software' : 'hardware');

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) {
    return { title: 'خدمت پیدا نشد' };
  }
  const category = getCategory(service);
  const label = categoryInfo[category].label;
  const title = `${service.title} | خدمات ${label} موبایل افسرپور`;
  return {
    title,
    description: service.summary,
    keywords: [
      service.title,
      `خدمات ${label} موبایل`,
      'تعمیرات موبایل دهدشت',
      'موبایل افسرپور',
      ...service.points.slice(0, 4),
    ],
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title,
      description: service.summary,
      url: `/services/${service.slug}`,
    },
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const shop = getSiteInfo();

  const category = getCategory(service);
  const info = categoryInfo[category];
  const CategoryIcon = info.icon;
  const Icon = icons[service.icon] || Wrench;
  const details = serviceDetails[service.slug] || {};
  const steps = category === 'software' ? softwareSteps : repairSteps;
  const symptoms = details.symptoms || [];
  const causes = details.causes || [];
  const faqs = details.faqs || [];
  const relatedArticles = getArticlesForService({ ...service, category }, 3);
  const image = resolveServiceImage(service.image);
  const serviceUrl = absoluteUrl(`/services/${service.slug}`);
  const inquiry = serviceInquiryMessage(service.title);
  const otherCategory = category === 'software' ? 'hardware' : 'software';

  const graph = buildGraph([
    buildBreadcrumbSchema([
      { name: 'خانه', path: '/' },
      { name: 'خدمات تعمیرات', path: '/services' },
      { name: service.title, path: `/services/${service.slug}` },
    ]),
    {
      '@type': 'Service',
      '@id': `${serviceUrl}#service`,
      name: service.title,
      description: service.detail || service.summary,
      url: serviceUrl,
      provider: { '@id': `${shop.url}/#store` },
      areaServed: { '@type': 'City', name: shop.city },
      serviceType: `خدمات ${info.label} موبایل`,
    },
    ...(faqs.length > 0 ? [buildFaqSchema(faqs)] : []),
  ]);

  return (
    <>
      <JsonLd data={graph} />

      {/* --- Hero --- */}
      <section className={styles.hero} aria-labelledby="service-title">
        <div className={styles.heroBackdrop} aria-hidden="true">
          <span className={styles.heroGlow} />
          <span className={styles.heroGlow2} />
        </div>

        <div className="container">
          <nav className={styles.breadcrumb} aria-label="مسیر صفحه">
            <Link href="/">خانه</Link>
            <ArrowLeft size={13} strokeWidth={1.8} aria-hidden="true" />
            <Link href="/services">خدمات تعمیرات</Link>
            <ArrowLeft size={13} strokeWidth={1.8} aria-hidden="true" />
            <span aria-current="page">{service.title}</span>
          </nav>

          <div className={styles.heroGrid}>
            <div className={styles.copy}>
              <span className={styles.categoryBadge} data-category={info.color}>
                <CategoryIcon size={14} strokeWidth={2} aria-hidden="true" />
                خدمات {info.label}
              </span>

              <h1 id="service-title" className={styles.title}>
                {service.title}
              </h1>

              <p className={styles.summary}>{service.summary}</p>
              <p className={styles.detailText}>{service.detail}</p>

              <div className={styles.heroActions}>
                <a
                  href={buildWhatsAppLink(inquiry, shop.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.primaryButton}
                >
                  <MessageCircle size={17} strokeWidth={1.9} aria-hidden="true" />
                  پرسش در واتس‌اپ
                </a>
                <RubikaLink message={inquiry} className={styles.secondaryButton}>
                  <Send size={16} strokeWidth={1.9} aria-hidden="true" />
                  پیام در روبیکا
                </RubikaLink>
                <a
                  href={shop.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.ghostButton}
                >
                  <Instagram size={16} strokeWidth={1.9} aria-hidden="true" />
                  اینستاگرام
                </a>
              </div>

              <ul className={styles.heroFacts}>
                <li>بررسی دقیق پیش از تعمیر</li>
                <li>ابزار کارگاهی تخصصی</li>
                <li>اعلام شفاف هزینه</li>
              </ul>
            </div>

            <Reveal className={styles.visual} delay={0.08}>
              <div className={styles.visualFrame} data-category={info.color}>
                {image ? (
                  <Image
                    src={image}
                    alt={`${service.title} در موبایل افسرپور`}
                    fill
                    priority
                    sizes="(max-width: 960px) 92vw, 40vw"
                    className={styles.visualImage}
                  />
                ) : (
                  <div className={styles.visualArt} aria-hidden="true">
                    <span className={styles.visualRing} />
                    <span className={styles.visualIcon}>
                      <Icon size={72} strokeWidth={1.1} />
                    </span>
                    <span className={styles.visualArtLabel}>MOBILE AFSARPOUR · SERVICE</span>
                  </div>
                )}
                <span className={styles.visualTag}>
                  <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
                  {service.title}
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* --- Included points --- */}
      <section className={styles.section} aria-labelledby="included-title">
        <div className="container">
          <div className={styles.sectionHead}>
            <span className={styles.eyebrow}>
              <CheckCircle2 size={14} strokeWidth={2} aria-hidden="true" />
              WHAT&apos;S INCLUDED
            </span>
            <h2 id="included-title" className={styles.sectionTitle}>
              این خدمت شامل چه کارهایی است؟
            </h2>
            <p className={styles.sectionLead}>
              بسته به وضعیت دستگاه، خدمات زیر انجام می‌شود و پیش از شروع کار مسیر دقیق با شما
              هماهنگ می‌گردد.
            </p>
          </div>

          <ul className={styles.pointGrid}>
            {service.points.map((point, index) => (
              <Reveal key={point} delay={index * 0.05}>
                <li className={styles.pointCard}>
                  <span className={styles.pointIcon} aria-hidden="true">
                    <CheckCircle2 size={19} strokeWidth={1.9} />
                  </span>
                  <span>{point}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* --- Symptoms and causes --- */}
      {(symptoms.length > 0 || causes.length > 0) && (
        <section className={styles.sectionAlt} aria-labelledby="symptoms-title">
          <div className="container">
            <div className={styles.sectionHead}>
              <span className={styles.eyebrow}>
                <Microscope size={14} strokeWidth={2} aria-hidden="true" />
                SYMPTOMS &amp; CAUSES
              </span>
              <h2 id="symptoms-title" className={styles.sectionTitle}>
                چه زمانی به این خدمت نیاز دارید؟
              </h2>
            </div>

            <div className={styles.twoCol} data-single={causes.length === 0}>
              {symptoms.length > 0 ? (
                <div className={styles.infoCard}>
                  <div className={styles.infoHead}>
                    <span className={styles.infoIcon} aria-hidden="true">
                      <AlertCircle size={20} strokeWidth={1.9} />
                    </span>
                    <h3>نشانه‌های رایج</h3>
                  </div>
                  <ul className={styles.infoList}>
                    {symptoms.map((item) => (
                      <li key={item}>
                        <span className={styles.dot} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {causes.length > 0 ? (
                <div className={styles.infoCard}>
                  <div className={styles.infoHead}>
                    <span className={styles.infoIcon} aria-hidden="true">
                      <Info size={20} strokeWidth={1.9} />
                    </span>
                    <h3>علت‌های رایج</h3>
                  </div>
                  <ul className={styles.infoList}>
                    {causes.map((item) => (
                      <li key={item}>
                        <span className={styles.dot} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>

            {details.tip ? (
              <div className={styles.tipBanner} role="note">
                <span className={styles.tipIcon} aria-hidden="true">
                  <Lightbulb size={21} strokeWidth={1.9} />
                </span>
                <div>
                  <strong>نکته مهم</strong>
                  <p>{details.tip}</p>
                </div>
              </div>
            ) : null}
          </div>
        </section>
      )}

      {/* --- Steps --- */}
      <section className={styles.section} aria-labelledby="steps-title">
        <div className="container">
          <div className={styles.sectionHead}>
            <span className={styles.eyebrow}>
              <BadgeCheck size={14} strokeWidth={2} aria-hidden="true" />
              HOW IT WORKS
            </span>
            <h2 id="steps-title" className={styles.sectionTitle}>
              مسیر ارائه این خدمت
            </h2>
            <p className={styles.sectionLead}>
              از اولین تماس تا تحویل دستگاه، مراحل کار شفاف و قابل پیگیری است.
            </p>
          </div>

          <ol className={styles.steps}>
            {steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.06}>
                <li className={styles.stepCard}>
                  <span className={styles.stepNum}>{step.step}</span>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepText}>{step.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* --- FAQs --- */}
      {faqs.length > 0 && (
        <section className={styles.sectionAlt} aria-labelledby="faq-title">
          <div className="container">
            <div className={styles.sectionHead}>
              <span className={styles.eyebrow}>
                <HelpCircle size={14} strokeWidth={2} aria-hidden="true" />
                QUESTIONS
              </span>
              <h2 id="faq-title" className={styles.sectionTitle}>
                پرسش‌های رایج درباره {service.title}
              </h2>
            </div>

            <div className={styles.faqList}>
              {faqs.map((item) => (
                <details key={item.q} className={styles.faqItem}>
                  <summary className={styles.faqSummary}>
                    <span>{item.q}</span>
                    <span className={styles.faqPlus} aria-hidden="true" />
                  </summary>
                  <p className={styles.faqAnswer}>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* --- Related articles --- */}
      {relatedArticles.length > 0 && (
        <section className={styles.section} aria-labelledby="related-articles-title">
          <div className="container">
            <div className={styles.articlesHead}>
              <div className={styles.sectionHead}>
                <span className={styles.eyebrow}>
                  <BookOpen size={14} strokeWidth={2} aria-hidden="true" />
                  LEARN MORE
                </span>
                <h2 id="related-articles-title" className={styles.sectionTitle}>
                  مقالات مرتبط با این خدمت
                </h2>
                <p className={styles.sectionLead}>
                  پیش از مراجعه، این راهنماها را بخوانید تا با مشکل و مسیر تعمیر آشنا شوید.
                </p>
              </div>
              <Link
                href={`/articles?category=${category}`}
                className={styles.articlesLink}
              >
                همه مقالات {info.label}
                <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
              </Link>
            </div>

            <div className={styles.articleGrid}>
              {relatedArticles.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* --- CTA --- */}
      <section className={styles.ctaSection}>
        <div className="container">
          <Reveal className={styles.ctaPanel}>
            <span className={styles.ctaGlow} aria-hidden="true" />
            <div className={styles.ctaCopy}>
              <span className={styles.ctaEyebrow}>AFSARPOUR SERVICE</span>
              <h2 className={styles.ctaTitle}>مشکل دستگاه را برای ما توضیح دهید</h2>
              <p className={styles.ctaText}>
                مدل گوشی و مشکل آن را در واتس‌اپ یا روبیکا بنویسید تا راهنمایی اولیه و زمان
                مراجعه به شما اعلام شود. بررسی در موبایل افسرپور، دهدشت انجام می‌شود.
              </p>
              <div className={styles.ctaActions}>
                <a
                  href={buildWhatsAppLink(inquiry, shop.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.primaryButton}
                >
                  <MessageCircle size={17} strokeWidth={1.9} aria-hidden="true" />
                  درخواست بررسی دستگاه
                </a>
                <RubikaLink message={inquiry} className={styles.secondaryButton}>
                  <Send size={16} strokeWidth={1.9} aria-hidden="true" />
                  پیام در روبیکا
                </RubikaLink>
                <a href={`tel:${shop.phone}`} className={styles.ghostButton}>
                  <Phone size={16} strokeWidth={1.9} aria-hidden="true" />
                  <span dir="ltr">{shop.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className={styles.ctaSide}>
              <Link href="/services" className={styles.ctaSideLink}>
                <Wrench size={16} strokeWidth={1.9} aria-hidden="true" />
                همه خدمات تعمیرات
                <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
              </Link>
              <Link
                href={`/services#${otherCategory === 'software' ? 'software-services' : 'services'}`}
                className={styles.ctaSideLink}
              >
                <CategoryIcon size={16} strokeWidth={1.9} aria-hidden="true" />
                خدمات {categoryInfo[otherCategory].label}
                <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
              </Link>
              <a
                href={shop.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.ctaSideLink}
                dir="ltr"
              >
                <Instagram size={16} strokeWidth={1.9} aria-hidden="true" />
                {shop.instagramHandle}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

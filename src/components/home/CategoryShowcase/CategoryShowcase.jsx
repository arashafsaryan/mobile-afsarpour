import Link from 'next/link';
import {
  Smartphone,
  PlugZap,
  Headphones,
  ShieldCheck,
  Layers,
  Cable,
  Watch,
  ArrowUpLeft,
} from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading/SectionHeading';
import Reveal from '@/components/common/Reveal/Reveal';
import { categories as defaultCategories } from '@/data/categories';
import styles from './CategoryShowcase.module.css';

const icons = { Smartphone, PlugZap, Headphones, ShieldCheck, Layers, Cable, Watch };

export default function CategoryShowcase({ categories = [] }) {
  const list = categories.length > 0 ? categories : defaultCategories;
  const [lead, ...rest] = list;
  if (!lead) return null;
  const LeadIcon = icons[lead.icon] || Layers;

  return (
    <section id="categories" className={styles.section}>
      <div className="container">
        <SectionHeading
          eyebrow="CATEGORIES"
          title="از گوشی تا کوچک‌ترین لوازم جانبی"
          description="دسته‌بندی محصولات فروشگاه را مرور کنید و مستقیم وارد فهرست همان دسته شوید."
        />

        <div className={styles.grid}>
          <Reveal className={styles.leadWrap}>
            <Link href={`/products?category=${lead.slug}`} className={styles.lead}>
              <span className={styles.leadGlow} aria-hidden="true" />
              <span className={styles.leadTop}>
                <LeadIcon size={26} strokeWidth={1.4} />
                <span className={styles.leadSub}>{lead.subtitle}</span>
              </span>
              <span className={styles.leadContent}>
                <span className={styles.leadTitle}>{lead.title}</span>
                <span className={styles.leadDesc}>{lead.description}</span>
                <span className={styles.leadCta}>
                  مشاهده {lead.title}
                  <ArrowUpLeft size={16} strokeWidth={1.9} />
                </span>
              </span>
              <span className={styles.leadNumber} aria-hidden="true">
                01
              </span>
            </Link>
          </Reveal>

          <div className={styles.list}>
            {rest.map((category, index) => {
              const Icon = icons[category.icon] || Layers;
              return (
                <Reveal key={category.slug} delay={index * 0.04}>
                  <Link href={`/products?category=${category.slug}`} className={styles.row}>
                    <span className={styles.rowIndex}>{`0${index + 2}`}</span>
                    <span className={styles.rowIcon}>
                      <Icon size={18} strokeWidth={1.6} />
                    </span>
                    <span className={styles.rowText}>
                      <span className={styles.rowTitle}>{category.title}</span>
                      <span className={styles.rowDesc}>{category.description}</span>
                    </span>
                    <span className={styles.rowSub}>{category.subtitle}</span>
                    <span className={styles.rowArrow}>
                      <ArrowUpLeft size={15} strokeWidth={1.8} />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

'use client';

import { Archive, ChevronDown, Package, RotateCcw, Search, X } from 'lucide-react';
import AdminCard from '@/components/admin/ui/AdminCard/AdminCard';
import { formatCount } from '@/utils/admin/productHelpers';
import styles from './ProductFilters.module.css';

/** Search, tabs and filters for the admin product list. */
export default function ProductFilters({
  filters,
  updateFilter,
  resetFilters,
  activeFilterCount = 0,
  archiveStatus = 'active',
  setArchiveStatus,
  counts = { active: 0, archived: 0 },
  categories = [],
  brands = [],
}) {
  return (
    <AdminCard padding="none" className={styles.card}>
      <div className={styles.topRow}>
        <div className={styles.tabs} role="group" aria-label="وضعیت نمایش محصولات">
          <button
            type="button"
            className={styles.tab}
            data-active={archiveStatus === 'active'}
            aria-pressed={archiveStatus === 'active'}
            onClick={() => setArchiveStatus('active')}
          >
            <Package size={15} strokeWidth={1.9} aria-hidden="true" />
            <span>محصولات فعال</span>
            <span className={styles.tabCount}>{formatCount(counts.active)}</span>
          </button>
          <button
            type="button"
            className={styles.tab}
            data-active={archiveStatus === 'archived'}
            aria-pressed={archiveStatus === 'archived'}
            onClick={() => setArchiveStatus('archived')}
          >
            <Archive size={15} strokeWidth={1.9} aria-hidden="true" />
            <span>بایگانی‌شده</span>
            <span className={styles.tabCount}>{formatCount(counts.archived)}</span>
          </button>
        </div>

        {activeFilterCount > 0 ? (
          <button type="button" className={styles.reset} onClick={resetFilters}>
            <RotateCcw size={14} strokeWidth={1.9} aria-hidden="true" />
            <span>پاک کردن {formatCount(activeFilterCount)} فیلتر</span>
          </button>
        ) : null}
      </div>

      <div className={styles.filters}>
        <label className={`${styles.field} ${styles.searchField}`}>
          <span className={styles.fieldLabel}>جستجو</span>
          <span className={styles.searchWrap}>
            <Search size={16} strokeWidth={1.8} className={styles.searchIcon} aria-hidden="true" />
            <input
              type="search"
              value={filters.query}
              onChange={(event) => updateFilter('query', event.target.value)}
              placeholder="نام فارسی، نام لاتین یا مدل…"
              className={styles.searchInput}
              aria-label="جستجو در محصولات"
            />
            {filters.query ? (
              <button
                type="button"
                className={styles.clearSearch}
                onClick={() => updateFilter('query', '')}
                aria-label="پاک کردن جستجو"
              >
                <X size={14} strokeWidth={2} aria-hidden="true" />
              </button>
            ) : null}
          </span>
        </label>

        <label className={styles.field}>
          <span className={styles.fieldLabel}>دسته‌بندی</span>
          <span className={styles.selectWrap}>
            <select
              className={styles.select}
              value={filters.category}
              onChange={(event) => updateFilter('category', event.target.value)}
              aria-label="فیلتر دسته‌بندی"
            >
              <option value="all">همه دسته‌ها</option>
              {categories.map((category) => (
                <option key={category.slug} value={category.slug}>
                  {category.title}
                </option>
              ))}
            </select>
            <ChevronDown size={15} className={styles.chevron} aria-hidden="true" />
          </span>
        </label>

        <label className={styles.field}>
          <span className={styles.fieldLabel}>برند</span>
          <span className={styles.selectWrap}>
            <select
              className={styles.select}
              value={filters.brand}
              onChange={(event) => updateFilter('brand', event.target.value)}
              aria-label="فیلتر برند"
            >
              <option value="all">همه برندها</option>
              {brands.map((brand) => (
                <option key={brand.slug} value={brand.slug}>
                  {brand.titleFa}
                </option>
              ))}
            </select>
            <ChevronDown size={15} className={styles.chevron} aria-hidden="true" />
          </span>
        </label>

        <label className={styles.field}>
          <span className={styles.fieldLabel}>موجودی</span>
          <span className={styles.selectWrap}>
            <select
              className={styles.select}
              value={filters.stock}
              onChange={(event) => updateFilter('stock', event.target.value)}
              aria-label="فیلتر وضعیت موجودی"
            >
              <option value="all">همه</option>
              <option value="in">موجود</option>
              <option value="out">ناموجود</option>
            </select>
            <ChevronDown size={15} className={styles.chevron} aria-hidden="true" />
          </span>
        </label>

        <label className={styles.field}>
          <span className={styles.fieldLabel}>ویژه</span>
          <span className={styles.selectWrap}>
            <select
              className={styles.select}
              value={filters.featured}
              onChange={(event) => updateFilter('featured', event.target.value)}
              aria-label="فیلتر محصولات ویژه"
            >
              <option value="all">همه</option>
              <option value="featured">فقط ویژه‌ها</option>
              <option value="regular">غیرویژه</option>
            </select>
            <ChevronDown size={15} className={styles.chevron} aria-hidden="true" />
          </span>
        </label>

        <label className={styles.field}>
          <span className={styles.fieldLabel}>مرتب‌سازی</span>
          <span className={styles.selectWrap}>
            <select
              className={styles.select}
              value={filters.sort}
              onChange={(event) => updateFilter('sort', event.target.value)}
              aria-label="مرتب‌سازی محصولات"
            >
              <option value="name-asc">نام محصول (الف تا ی)</option>
              <option value="name-desc">نام محصول (ی تا الف)</option>
              <option value="price-asc">قیمت: کم به زیاد</option>
              <option value="price-desc">قیمت: زیاد به کم</option>
            </select>
            <ChevronDown size={15} className={styles.chevron} aria-hidden="true" />
          </span>
        </label>
      </div>
    </AdminCard>
  );
}

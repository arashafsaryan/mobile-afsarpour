"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Filter, RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import ProductCard from "@/components/products/ProductCard/ProductCard";
import { categories } from "@/data/categories";
import { brands } from "@/data/brands";
import { products } from "@/data/products";
import { useProductFilters } from "@/hooks/useProductFilters";
import { toPersianDigits } from "@/utils/format";
import styles from "./ProductExplorer.module.css";

const sortOptions = [
  { value: "featured", label: "پیشنهاد فروشگاه" },
  { value: "newest", label: "جدیدترین" },
  { value: "price-asc", label: "ارزان‌ترین" },
  { value: "price-desc", label: "گران‌ترین" },
];

export default function ProductExplorer({
  initialCategory = "all",
  initialQuery = "",
}) {
  const {
    query,
    setQuery,
    category,
    setCategory,
    brand,
    setBrand,
    sort,
    setSort,
    onlyAvailable,
    setOnlyAvailable,
    filtered,
    reset,
  } = useProductFilters(products, initialCategory, initialQuery);

  const activeFilters = [
    category !== "all",
    brand !== "all",
    onlyAvailable,
    query.trim().length > 0,
  ].filter(Boolean).length;

  return (
    <div className={styles.explorer}>
      <div className={styles.toolbar}>
        <div className={styles.searchWrap}>
          <Search size={16} strokeWidth={1.8} className={styles.searchIcon} />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="جستجو در نام محصول…"
            className={styles.searchInput}
            aria-label="جستجو در محصولات"
          />
          {query ? (
            <button
              type="button"
              className={styles.clear}
              onClick={() => setQuery("")}
              aria-label="پاک کردن جستجو"
            >
              <X size={14} strokeWidth={2} />
            </button>
          ) : null}
        </div>

        <div className={styles.selects}>
          <label className={styles.selectWrap}>
            <span className={styles.selectLabel}>
              <Filter size={13} strokeWidth={1.8} />
              برند
            </span>
            <select
              value={brand}
              onChange={(event) => setBrand(event.target.value)}
              className={styles.select}
              aria-label="فیلتر برند"
            >
              <option value="all">همه برندها</option>
              {brands.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.titleFa}
                </option>
              ))}
            </select>
          </label>

          <label className={styles.selectWrap}>
            <span className={styles.selectLabel}>
              <SlidersHorizontal size={13} strokeWidth={1.8} />
              ترتیب
            </span>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className={styles.select}
              aria-label="ترتیب نمایش"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            className={styles.available}
            data-active={onlyAvailable}
            onClick={() => setOnlyAvailable((value) => !value)}
            aria-pressed={onlyAvailable}
          >
            <span className={styles.availableDot} />
            فقط موجود
          </button>
        </div>
      </div>

      <div
        className={styles.chips}
        role="tablist"
        aria-label="دسته‌بندی محصولات"
      >
        <button
          type="button"
          role="tab"
          aria-selected={category === "all"}
          className={styles.chip}
          data-active={category === "all"}
          onClick={() => setCategory("all")}
        >
          همه محصولات
        </button>
        {categories.map((item) => (
          <button
            key={item.slug}
            type="button"
            role="tab"
            aria-selected={category === item.slug}
            className={styles.chip}
            data-active={category === item.slug}
            onClick={() => setCategory(item.slug)}
          >
            {item.title}
          </button>
        ))}
      </div>

      <div className={styles.resultBar}>
        <p className={styles.count}>
          {toPersianDigits(filtered.length)} محصول
          {category !== "all"
            ? ` در دسته ${categories.find((item) => item.slug === category)?.title}`
            : ""}
        </p>
        {activeFilters > 0 ? (
          <button type="button" className={styles.reset} onClick={reset}>
            <RotateCcw size={13} strokeWidth={1.9} />
            حذف فیلترها ({toPersianDigits(activeFilters)})
          </button>
        ) : null}
      </div>

      {filtered.length > 0 ? (
        <motion.div layout className={styles.grid}>
          <AnimatePresence mode="popLayout">
            {filtered.map((product) => (
              <motion.div
                key={product.slug}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className={styles.empty}>
          <Search size={28} strokeWidth={1.4} />
          <p className={styles.emptyTitle}>محصولی با این مشخصات پیدا نشد</p>
          <p className={styles.emptyText}>
            فیلترها را تغییر دهید یا همه فیلترها را حذف کنید. اگر محصول خاصی را
            پیدا نمی‌کنید، در واتس‌اپ بپرسید.
          </p>
          <button type="button" className={styles.emptyButton} onClick={reset}>
            نمایش همه محصولات
          </button>
        </div>
      )}
    </div>
  );
}

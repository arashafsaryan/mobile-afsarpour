'use client';

import { useEffect, useMemo, useState } from 'react';
import { matchesProductQuery, PRODUCT_LIMITS } from '@/utils/admin/productHelpers';

const DEFAULT_FILTERS = {
  query: '',
  category: 'all',
  brand: 'all',
  stock: 'all',
  featured: 'all',
  sort: 'name-asc',
  archiveStatus: 'active',
};

/** Filtering, sorting and pagination for the admin product list. */
export function useProductFilters(products = [], pageSize = PRODUCT_LIMITS.PAGE_SIZE) {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const list = [...products];

    const archiveFiltered = list.filter((product) =>
      filters.archiveStatus === 'archived' ? product.archived : !product.archived,
    );

    const categoryFiltered =
      filters.category === 'all'
        ? archiveFiltered
        : archiveFiltered.filter((product) => product.category === filters.category);

    const brandFiltered =
      filters.brand === 'all'
        ? categoryFiltered
        : categoryFiltered.filter((product) => product.brand === filters.brand);

    const stockFiltered = brandFiltered.filter((product) => {
      if (filters.stock === 'in') return product.inStock;
      if (filters.stock === 'out') return !product.inStock;
      return true;
    });

    const featuredFiltered = stockFiltered.filter((product) => {
      if (filters.featured === 'featured') return product.featured;
      if (filters.featured === 'regular') return !product.featured;
      return true;
    });

    const searched = featuredFiltered.filter((product) =>
      matchesProductQuery(product, filters.query),
    );

    searched.sort((a, b) => {
      switch (filters.sort) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'name-desc':
          return b.name.localeCompare(a.name, 'fa');
        case 'name-asc':
        default:
          return a.name.localeCompare(b.name, 'fa');
      }
    });

    return searched;
  }, [products, filters]);

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  useEffect(() => {
    setPage(1);
  }, [
    filters.query,
    filters.category,
    filters.brand,
    filters.stock,
    filters.featured,
    filters.sort,
    filters.archiveStatus,
  ]);

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  const updateFilter = (name, value) => {
    setFilters((current) => ({ ...current, [name]: value }));
  };

  const resetFilters = () => {
    setFilters((current) => ({ ...DEFAULT_FILTERS, archiveStatus: current.archiveStatus }));
  };

  const setArchiveStatus = (archiveStatus) => {
    setFilters((current) => ({ ...current, archiveStatus }));
  };

  const activeFilterCount = [
    filters.query.trim().length > 0,
    filters.category !== 'all',
    filters.brand !== 'all',
    filters.stock !== 'all',
    filters.featured !== 'all',
  ].filter(Boolean).length;

  return {
    ...filters,
    filters,
    updateFilter,
    resetFilters,
    setArchiveStatus,
    activeFilterCount,
    page: safePage,
    setPage,
    pageSize,
    total,
    totalPages,
    filtered,
    paginated,
  };
}

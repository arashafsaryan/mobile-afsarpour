'use client';

import { useEffect, useState } from 'react';
import { categories as defaultCategories } from '@/data/categories';
import { categoryService } from '@/services/admin/categoryService';

/**
 * Loads categories from the server so categories created in the admin panel
 * appear in every admin form and filter. Falls back to the default list.
 */
export function useAdminCategories() {
  const [categories, setCategories] = useState(defaultCategories);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    categoryService
      .listCategories()
      .then((list) => {
        if (!active || !Array.isArray(list) || list.length === 0) return;
        setCategories(list);
      })
      .catch(() => {
        /* Keep the default categories when the request fails. */
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return { categories, loading };
}

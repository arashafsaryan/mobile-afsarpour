'use client';

import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { productService } from '@/services/admin/productService';
import { useAdminAuth } from '@/components/admin/auth/AdminAuthProvider/AdminAuthProvider';

const AdminProductsContext = createContext(null);

/**
 * Holds the shared admin catalog state for one browser session.
 * All reads and writes go through productService, which can later be
 * replaced by PostgreSQL-backed server actions without changing components.
 */
export function AdminProductsProvider({ children }) {
  const { status } = useAdminAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [flash, setFlash] = useState(null);

  useEffect(() => {
    let active = true;
    if (status !== 'authed') {
      setProducts([]);
      setError(null);
      setLoading(status === 'loading');
      return () => {
        active = false;
      };
    }

    setLoading(true);
    setError(null);
    productService
      .listProducts()
      .then((list) => {
        if (!active) return;
        setProducts(list);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setError('بارگذاری محصولات ممکن نشد. صفحه را دوباره بارگذاری کنید.');
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [status]);

  const showFlash = useCallback((message, type = 'success') => {
    setFlash({ message, type, id: Date.now() });
  }, []);

  const clearFlash = useCallback(() => setFlash(null), []);

  const addProduct = useCallback(async (payload) => {
    const created = await productService.createProduct(payload);
    setProducts((current) => [created, ...current]);
    return created;
  }, []);

  const updateProduct = useCallback(async (id, payload) => {
    const updated = await productService.updateProduct(id, payload);
    setProducts((current) =>
      current.map((product) => (product.id === id ? updated : product)),
    );
    return updated;
  }, []);

  const archiveProduct = useCallback(async (id) => {
    const updated = await productService.archiveProduct(id);
    setProducts((current) =>
      current.map((product) => (product.id === id ? updated : product)),
    );
    return updated;
  }, []);

  const restoreProduct = useCallback(async (id) => {
    const updated = await productService.restoreProduct(id);
    setProducts((current) =>
      current.map((product) => (product.id === id ? updated : product)),
    );
    return updated;
  }, []);

  const deleteProduct = useCallback(async (id) => {
    await productService.deleteProduct(id);
    setProducts((current) => current.filter((product) => product.id !== id));
  }, []);

  const value = useMemo(
    () => ({
      products,
      loading,
      error,
      flash,
      showFlash,
      clearFlash,
      addProduct,
      updateProduct,
      archiveProduct,
      restoreProduct,
      deleteProduct,
    }),
    [
      products,
      loading,
      error,
      flash,
      showFlash,
      clearFlash,
      addProduct,
      updateProduct,
      archiveProduct,
      restoreProduct,
      deleteProduct,
    ],
  );

  return createElement(AdminProductsContext.Provider, { value }, children);
}

export function useAdminProducts() {
  const context = useContext(AdminProductsContext);
  if (!context) {
    throw new Error('useAdminProducts must be used inside AdminProductsProvider');
  }
  return context;
}

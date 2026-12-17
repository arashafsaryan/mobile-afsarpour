import { normalizeProduct } from '@/utils/admin/productHelpers';

/**
 * Admin catalog API client.
 * All reads and writes go to /api/admin/* (SQLite on the server).
 * Uploaded images are stored on the server and served from /api/uploads/*.
 */

const parseResponse = async (response) => {
  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    if (
      response.status === 401 &&
      typeof window !== 'undefined' &&
      window.location.pathname !== '/admin' &&
      window.location.pathname !== '/admin/login'
    ) {
      window.location.href = '/admin';
    }
    const error = new Error(data?.error || 'درخواست با خطا مواجه شد.');
    error.status = response.status;
    error.errors = data?.errors || null;
    throw error;
  }
  return data;
};

const request = (url, options = {}) =>
  fetch(url, {
    credentials: 'same-origin',
    cache: 'no-store',
    ...options,
    headers: {
      ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
      ...(options.headers || {}),
    },
  }).then(parseResponse);

/** Uploads one image file and returns its stored image entry. */
export const uploadProductImage = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  const data = await request('/api/admin/uploads', { method: 'POST', body: formData });
  return data.image;
};

export const productService = {
  async listProducts() {
    const data = await request('/api/admin/products');
    return (data.products || []).map((product) => normalizeProduct(product));
  },

  async getProductById(id) {
    const data = await request(`/api/admin/products/${encodeURIComponent(id)}`);
    return data.product ? normalizeProduct(data.product) : null;
  },

  async createProduct(payload) {
    const data = await request('/api/admin/products', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    return normalizeProduct(data.product);
  },

  async updateProduct(id, payload) {
    const data = await request(`/api/admin/products/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    });
    return normalizeProduct(data.product);
  },

  async archiveProduct(id) {
    const data = await request(`/api/admin/products/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify({ archived: true }),
    });
    return normalizeProduct(data.product);
  },

  async restoreProduct(id) {
    const data = await request(`/api/admin/products/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify({ archived: false }),
    });
    return normalizeProduct(data.product);
  },

  async deleteProduct(id) {
    const data = await request(`/api/admin/products/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    return { id: data.id || id };
  },
};

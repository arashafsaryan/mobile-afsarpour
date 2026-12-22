import { uploadProductImage } from '@/services/admin/productService';

/** Admin article API client. All reads and writes go through /api/admin/articles. */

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
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  }).then(parseResponse);

export const uploadArticleCover = (file) => uploadProductImage(file);

export const articleService = {
  async listArticles() {
    const data = await request('/api/admin/articles');
    return data.articles || [];
  },

  async getArticleById(id) {
    const data = await request(`/api/admin/articles/${encodeURIComponent(id)}`);
    return data.article || null;
  },

  async createArticle(payload) {
    const data = await request('/api/admin/articles', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    return data.article;
  },

  async updateArticle(id, payload) {
    const data = await request(`/api/admin/articles/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    });
    return data.article;
  },

  async deleteArticle(id) {
    const data = await request(`/api/admin/articles/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    return { id: data.id || id };
  },
};

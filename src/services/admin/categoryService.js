/** Admin category API client. All reads and writes go through /api/admin/categories. */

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

export const categoryService = {
  async listCategories() {
    const data = await request('/api/admin/categories');
    return data.categories || [];
  },

  async createCategory(payload) {
    const data = await request('/api/admin/categories', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    return data.category;
  },
};

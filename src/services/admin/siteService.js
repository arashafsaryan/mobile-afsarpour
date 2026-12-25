/** Admin site info API client. All reads and writes go through /api/admin/site. */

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

export const siteService = {
  async getSettings() {
    const data = await request('/api/admin/site');
    return data.settings || null;
  },

  async saveSettings(payload) {
    const data = await request('/api/admin/site', {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
    return data.settings || null;
  },
};

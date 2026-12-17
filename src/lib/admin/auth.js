/**
 * Admin session helpers for the browser.
 * The session lives in an HTTP-only cookie set by the server; no token or
 * password is stored in browser storage.
 */

export const fetchAdminSession = async () => {
  try {
    const response = await fetch('/api/admin/auth/session', {
      credentials: 'same-origin',
      cache: 'no-store',
    });
    if (!response.ok) return { authed: false, user: null };
    const data = await response.json();
    return { authed: Boolean(data.authed), user: data.user || null };
  } catch {
    return { authed: false, user: null };
  }
};

export const loginAdmin = async ({ username, password, remember = false }) => {
  try {
    const response = await fetch('/api/admin/auth/login', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password, remember }),
    });
    let data = null;
    try {
      data = await response.json();
    } catch {
      data = null;
    }
    if (!response.ok) {
      return { ok: false, error: data?.error || 'ورود ممکن نشد. دوباره تلاش کنید.' };
    }
    return { ok: true, user: data?.user || null };
  } catch {
    return { ok: false, error: 'ارتباط با سرور برقرار نشد. اتصال اینترنت را بررسی کنید.' };
  }
};

export const logoutAdmin = async () => {
  try {
    await fetch('/api/admin/auth/logout', {
      method: 'POST',
      credentials: 'same-origin',
    });
  } catch {
    /* The cookie is cleared on the next successful request. */
  }
};

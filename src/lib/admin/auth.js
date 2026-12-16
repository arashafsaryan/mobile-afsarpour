/**
 * DEVELOPMENT-ONLY mock session for previewing the admin interface.
 *
 * This is NOT authentication and must not be treated as security.
 * It stores a small preview flag in sessionStorage; no password or credential
 * is stored anywhere. The production version will replace these helpers with
 * secure server-side single-admin authentication (signed HTTP-only cookie,
 * database-backed session, rate limiting and route protection).
 */
export const MOCK_SESSION_KEY = 'afsarpour_admin_preview_session';

const getStorage = () => {
  if (typeof window === 'undefined') return null;
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
};

export const startMockSession = () => {
  const storage = getStorage();
  if (!storage) return false;
  try {
    storage.setItem(
      MOCK_SESSION_KEY,
      JSON.stringify({ preview: true, startedAt: Date.now() }),
    );
    return true;
  } catch {
    return false;
  }
};

export const readMockSession = () => {
  const storage = getStorage();
  if (!storage) return false;
  try {
    const raw = storage.getItem(MOCK_SESSION_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    return Boolean(parsed?.preview);
  } catch {
    return false;
  }
};

export const clearMockSession = () => {
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.removeItem(MOCK_SESSION_KEY);
  } catch {
    /* Nothing else to clean up. */
  }
};

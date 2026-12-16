'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { clearMockSession, readMockSession, startMockSession } from '@/lib/admin/auth';

/**
 * Development-only admin session context.
 * `status` is 'loading' until the preview flag has been read in the browser.
 * Replace this provider with the real server session later.
 */
const AdminAuthContext = createContext(null);

export function AdminAuthProvider({ children }) {
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    setStatus(readMockSession() ? 'authed' : 'guest');
  }, []);

  const login = useCallback(() => {
    const saved = startMockSession();
    if (saved) setStatus('authed');
    return saved;
  }, []);

  const logout = useCallback(() => {
    clearMockSession();
    setStatus('guest');
  }, []);

  const value = useMemo(
    () => ({ status, isAuthed: status === 'authed', login, logout }),
    [status, login, logout],
  );

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error('useAdminAuth must be used inside AdminAuthProvider');
  }
  return context;
}

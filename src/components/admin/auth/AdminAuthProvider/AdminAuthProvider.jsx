'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { fetchAdminSession, loginAdmin, logoutAdmin } from '@/lib/admin/auth';

/**
 * Admin session context backed by a server-side HTTP-only cookie.
 * `status` is 'loading' until the session has been checked with the server.
 */
const AdminAuthContext = createContext(null);

export function AdminAuthProvider({ children }) {
  const [status, setStatus] = useState('loading');
  const [user, setUser] = useState(null);

  useEffect(() => {
    let active = true;
    fetchAdminSession().then((session) => {
      if (!active) return;
      setUser(session.user);
      setStatus(session.authed ? 'authed' : 'guest');
    });
    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(async (credentials) => {
    const result = await loginAdmin(credentials);
    if (result.ok) {
      setUser(result.user);
      setStatus('authed');
    }
    return result;
  }, []);

  const logout = useCallback(async () => {
    await logoutAdmin();
    setUser(null);
    setStatus('guest');
  }, []);

  const value = useMemo(
    () => ({ status, isAuthed: status === 'authed', user, login, logout }),
    [status, user, login, logout],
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

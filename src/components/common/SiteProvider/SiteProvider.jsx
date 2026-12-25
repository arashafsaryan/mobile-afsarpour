'use client';

import { createContext, useContext } from 'react';
import { site as defaults } from '@/config/site';

const SiteContext = createContext(defaults);

/** Makes the editable store contact info available to client components. */
export function SiteProvider({ settings, children }) {
  return <SiteContext.Provider value={settings || defaults}>{children}</SiteContext.Provider>;
}

export const useSite = () => useContext(SiteContext);

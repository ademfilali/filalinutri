import React, { createContext, useContext } from 'react';
import type { LanguageCode, PageId } from '../types';

interface RouteContextValue {
  lang: LanguageCode;
  onNavigate: (page: PageId) => void;
}

const RouteContext = createContext<RouteContextValue>({
  lang: 'en',
  onNavigate: () => {},
});

interface RouteProviderProps {
  lang: LanguageCode;
  onNavigate: (page: PageId) => void;
  children: React.ReactNode;
}

export const RouteProvider: React.FC<RouteProviderProps> = ({ lang, onNavigate, children }) => {
  return <RouteContext.Provider value={{ lang, onNavigate }}>{children}</RouteContext.Provider>;
};

export function useRouteContext(): RouteContextValue {
  return useContext(RouteContext);
}

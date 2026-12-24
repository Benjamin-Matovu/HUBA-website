import React, { createContext, useContext, useEffect, useState } from 'react';

export type RoutePath =
  | '/'
  | '/about'
  | '/features'
  | '/how-to-use'
  | '/rate'
  | '/help'
  | '/legal'
  | '/auth'
  | '/download';

interface RouterContextValue {
  path: RoutePath;
  navigate: (to: RoutePath) => void;
}

const VALID_PATHS: RoutePath[] = [
  '/',
  '/about',
  '/features',
  '/how-to-use',
  '/rate',
  '/help',
  '/legal',
  '/auth',
  '/download',
];

function normalizePath(raw: string): RoutePath {
  const cleaned = raw.replace(/\/+$/, '') || '/';
  return (VALID_PATHS.includes(cleaned as RoutePath) ? cleaned : '/') as RoutePath;
}

const RouterContext = createContext<RouterContextValue>({
  path: '/',
  navigate: () => {},
});

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [path, setPath] = useState<RoutePath>(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const onPopState = () => {
      setPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (to: RoutePath) => {
    if (to !== path) {
      window.history.pushState({}, '', to);
      setPath(to);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <RouterContext.Provider value={{ path, navigate }}>{children}</RouterContext.Provider>
  );
};

export const useRouter = () => useContext(RouterContext);

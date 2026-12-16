import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';

export type PagePath =
  | '/'
  | '/about'
  | '/cv'
  | '/skills'
  | '/journey'
  | '/projects'
  | '/creative'
  | '/contact';

export interface PageMeta {
  path: PagePath;
  label: string;
  title: string;
  number: string;
}

export const PORTFOLIO_PAGES: PageMeta[] = [
  { path: '/', label: 'Home', title: 'NK — Navin Kumar | Full-Stack Developer & Creative Editor', number: '01' },
  { path: '/about', label: 'About', title: 'About — NK | Navin Kumar', number: '02' },
  { path: '/cv', label: 'Resume', title: 'Resume — Navin Kumar P | NK', number: '03' },
  { path: '/skills', label: 'Skills', title: 'Skills & Toolkit — NK | Navin Kumar', number: '04' },
  { path: '/journey', label: 'Journey', title: 'Development Journey — NK | Navin Kumar', number: '05' },
  { path: '/projects', label: 'Projects', title: 'Projects — NK | Navin Kumar', number: '06' },
  { path: '/creative', label: 'Creative Work', title: 'Creative Work (LUFFYEDITZ26) — NK', number: '07' },
  { path: '/contact', label: 'Contact', title: 'Contact — NK | Navin Kumar', number: '08' },
];

const VALID_PATHS = new Set<string>(PORTFOLIO_PAGES.map((p) => p.path));

function normalizePath(rawPath: string): PagePath {
  const cleaned = rawPath.length > 1 && rawPath.endsWith('/') ? rawPath.slice(0, -1) : rawPath;
  return VALID_PATHS.has(cleaned) ? (cleaned as PagePath) : '/';
}

interface RouterContextValue {
  currentPath: PagePath;
  navigate: (to: PagePath) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

export function RouterProvider({ children }: { children: ReactNode }) {
  const [currentPath, setCurrentPath] = useState<PagePath>(() =>
    normalizePath(window.location.pathname)
  );

  useEffect(() => {
    const meta = PORTFOLIO_PAGES.find((p) => p.path === currentPath);
    if (meta) {
      document.title = meta.title;
    }
  }, [currentPath]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: PagePath) => {
    const target = normalizePath(to);
    if (window.location.pathname !== target) {
      window.history.pushState({}, '', target);
    }
    setCurrentPath(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <RouterContext.Provider value={{ currentPath, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}

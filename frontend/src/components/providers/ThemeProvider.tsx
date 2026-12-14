import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';

export type ThemeMode = 'light' | 'dark';

type ThemeContextValue = {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
};

type ThemePortalContextValue = {
  container: HTMLElement | null;
};

const STORAGE_KEY = 'sr-theme';
const ThemeContext = createContext<ThemeContextValue | null>(null);
const ThemePortalContext = createContext<ThemePortalContextValue>({ container: null });

function readStoredTheme(): ThemeMode {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'dark' || stored === 'light') return stored;
  } catch {
    /* ignore */
  }
  return 'light';
}

function applyDocumentTheme(theme: ThemeMode) {
  const root = document.documentElement;
  root.dataset.srTheme = theme;
  root.classList.toggle('dark', theme === 'dark');
}

function clearDocumentTheme() {
  const root = document.documentElement;
  delete root.dataset.srTheme;
  root.classList.remove('dark');
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(() =>
    typeof window === 'undefined' ? 'light' : readStoredTheme(),
  );

  const apply = useCallback((next: ThemeMode) => {
    setThemeState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  const toggleTheme = useCallback(() => {
    apply(theme === 'dark' ? 'light' : 'dark');
  }, [apply, theme]);

  const value = useMemo(
    () => ({ theme, setTheme: apply, toggleTheme }),
    [theme, apply, toggleTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}

/** Portal mount target for Radix overlays so they inherit private-shell theme tokens. */
export function useThemePortalContainer() {
  return useContext(ThemePortalContext).container;
}

/**
 * Applies `.dark` on the private shell and on `document.documentElement` while mounted.
 * Clears document theme on unmount so public/login routes stay light-only (D26-15).
 */
export function ThemeShell({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const { theme } = useTheme();
  const shellRef = useRef<HTMLDivElement>(null);
  const [container, setContainer] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setContainer(shellRef.current);
  }, []);

  useEffect(() => {
    applyDocumentTheme(theme);
    return () => {
      clearDocumentTheme();
    };
  }, [theme]);

  const portalValue = useMemo(() => ({ container }), [container]);

  return (
    <ThemePortalContext.Provider value={portalValue}>
      <div
        ref={shellRef}
        className={[theme === 'dark' ? 'dark' : '', className].filter(Boolean).join(' ')}
      >
        {children}
      </div>
    </ThemePortalContext.Provider>
  );
}

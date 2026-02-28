import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

export type SpriteMode = 'pixel' | 'realistic';

interface SpriteModeContextValue {
  mode: SpriteMode;
  toggle: () => void;
}

const SpriteModeContext = createContext<SpriteModeContextValue>({
  mode: 'pixel',
  toggle: () => {},
});

const STORAGE_KEY = 'sprite-mode';

export function SpriteModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<SpriteMode>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored === 'realistic' ? 'realistic' : 'pixel';
    } catch {
      return 'pixel';
    }
  });

  const toggle = useCallback(() => {
    setMode((prev) => {
      const next = prev === 'pixel' ? 'realistic' : 'pixel';
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {}
      return next;
    });
  }, []);

  return (
    <SpriteModeContext.Provider value={{ mode, toggle }}>
      {children}
    </SpriteModeContext.Provider>
  );
}

export function useSpriteMode() {
  return useContext(SpriteModeContext);
}

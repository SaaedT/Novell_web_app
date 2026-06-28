import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

interface ComparisonContextType {
  colors: string[];
  addColor: (code: string) => void;
  removeColor: (code: string) => void;
  clearAll: () => void;
  isInComparison: (code: string) => boolean;
  maxReached: boolean;
  showToast: string | null;
}

const ComparisonContext = createContext<ComparisonContextType | undefined>(undefined);

const MAX_COLORS = 8;

export function ComparisonProvider({ children }: { children: ReactNode }) {
  const [colors, setColors] = useState<string[]>([]);
  const [showToast, setShowToast] = useState<string | null>(null);

  const addColor = useCallback((code: string) => {
    setColors(prev => {
      if (prev.includes(code)) return prev;
      if (prev.length >= MAX_COLORS) {
        setShowToast('max');
        setTimeout(() => setShowToast(null), 2000);
        return prev;
      }
      return [...prev, code];
    });
  }, []);

  const removeColor = useCallback((code: string) => {
    setColors(prev => prev.filter(c => c !== code));
  }, []);

  const clearAll = useCallback(() => {
    setColors([]);
  }, []);

  const isInComparison = useCallback((code: string) => {
    return colors.includes(code);
  }, [colors]);

  return (
    <ComparisonContext.Provider
      value={{
        colors,
        addColor,
        removeColor,
        clearAll,
        isInComparison,
        maxReached: colors.length >= MAX_COLORS,
        showToast,
      }}
    >
      {children}
    </ComparisonContext.Provider>
  );
}

export function useComparison() {
  const ctx = useContext(ComparisonContext);
  if (!ctx) throw new Error('useComparison must be used within ComparisonProvider');
  return ctx;
}

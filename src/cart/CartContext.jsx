import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { flavors } from '../data/flavors.js';

const CartContext = createContext(null);
const STORAGE_KEY = 'frugo.bag.v1';

const readStored = () => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((line) => flavors.some((f) => f.slug === line.slug) && line.qty > 0);
  } catch {
    return [];
  }
};

export function CartProvider({ children }) {
  const [lines, setLines] = useState(readStored);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* storage can be unavailable; the bag still works for this session */
    }
  }, [lines]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const add = (slug, qty = 1) => {
    setLines((current) => {
      const existing = current.find((line) => line.slug === slug);
      if (existing) {
        return current.map((line) =>
          line.slug === slug ? { ...line, qty: Math.min(line.qty + qty, 12) } : line,
        );
      }
      return [...current, { slug, qty }];
    });
    setIsOpen(true);
  };

  const setQty = (slug, qty) => {
    setLines((current) =>
      qty <= 0
        ? current.filter((line) => line.slug !== slug)
        : current.map((line) => (line.slug === slug ? { ...line, qty: Math.min(qty, 12) } : line)),
    );
  };

  const remove = (slug) => setLines((current) => current.filter((line) => line.slug !== slug));
  const clear = () => setLines([]);

  const detailed = useMemo(
    () =>
      lines
        .map((line) => {
          const flavor = flavors.find((f) => f.slug === line.slug);
          return flavor ? { ...line, flavor, total: flavor.price * line.qty } : null;
        })
        .filter(Boolean),
    [lines],
  );

  const count = lines.reduce((sum, line) => sum + line.qty, 0);
  const subtotal = detailed.reduce((sum, line) => sum + line.total, 0);
  const deposits = count; // €1 returnable glass deposit per bottle

  const value = {
    lines: detailed,
    count,
    subtotal,
    deposits,
    add,
    setQty,
    remove,
    clear,
    isOpen,
    open: () => setIsOpen(true),
    close: () => setIsOpen(false),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside CartProvider');
  return context;
}

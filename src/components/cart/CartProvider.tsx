'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type CartItem = {
  id: number;
  name: string;
  price: number;
  image: string;
  qty: number;
};

type CartContextValue = {
  items: CartItem[];
  add: (item: Omit<CartItem, 'qty'>) => void;
  remove: (id: number) => void;
  setQty: (id: number, qty: number) => void;
  clear: () => void;
  count: number;
  subtotal: number;
  open: boolean;
  setOpen: (open: boolean) => void;
  lastAdded: number | null;
  tableNo: number | null;
  setTableNo: (tableNo: number | null) => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = 'mkn_cart_v1';
const TABLE_KEY = 'mkn_table_v1';

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);
  const [lastAdded, setLastAdded] = useState<number | null>(null);
  const [tableNo, setTableNoState] = useState<number | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setItems(parsed);
      }
      const storedTable = Number(window.localStorage.getItem(TABLE_KEY));
      if (Number.isInteger(storedTable) && storedTable > 0) setTableNoState(storedTable);
    } catch {
      /* ignore malformed storage */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage may be unavailable */
    }
  }, [items, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      if (tableNo) window.localStorage.setItem(TABLE_KEY, String(tableNo));
      else window.localStorage.removeItem(TABLE_KEY);
    } catch {
      /* storage may be unavailable */
    }
  }, [tableNo, hydrated]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const add = useCallback((item: Omit<CartItem, 'qty'>) => {
    setItems((current) => {
      const existing = current.find((entry) => entry.id === item.id);
      if (existing) {
        return current.map((entry) =>
          entry.id === item.id ? { ...entry, qty: Math.min(entry.qty + 1, 20) } : entry,
        );
      }
      return [...current, { ...item, qty: 1 }];
    });
    setLastAdded(item.id);
    window.setTimeout(() => setLastAdded(null), 1400);
  }, []);

  const remove = useCallback((id: number) => {
    setItems((current) => current.filter((entry) => entry.id !== id));
  }, []);

  const setQty = useCallback((id: number, qty: number) => {
    setItems((current) =>
      qty <= 0
        ? current.filter((entry) => entry.id !== id)
        : current.map((entry) => (entry.id === id ? { ...entry, qty: Math.min(qty, 20) } : entry)),
    );
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const setTableNo = useCallback((value: number | null) => setTableNoState(value), []);

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = items.reduce((sum, item) => sum + item.qty * item.price, 0);
    return {
      items,
      add,
      remove,
      setQty,
      clear,
      count,
      subtotal,
      open,
      setOpen,
      lastAdded,
      tableNo,
      setTableNo,
    };
  }, [items, add, remove, setQty, clear, open, lastAdded, tableNo, setTableNo]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside CartProvider');
  return context;
}

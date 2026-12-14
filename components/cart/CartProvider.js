"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "athletica_cart_v1";

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [isOpen, setOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Load persisted cart once on mount.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  // Persist on change.
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* ignore */
    }
  }, [items, hydrated]);

  // Lock body scroll while the drawer is open.
  useEffect(() => {
    document.body.classList.toggle("no-scroll", isOpen);
    return () => document.body.classList.remove("no-scroll");
  }, [isOpen]);

  const addItem = useCallback((product, { size, qty = 1, price } = {}) => {
    const id = `${product.slug}__${size || "OS"}`;
    // Price charged is the live dashboard price when supplied, else the
    // build-time price — locked onto the line at add-to-bag time.
    const unitPrice = price != null ? price : product.price;
    setItems((prev) => {
      const existing = prev.find((it) => it.id === id);
      if (existing) {
        return prev.map((it) =>
          it.id === id ? { ...it, qty: it.qty + qty, price: unitPrice } : it
        );
      }
      return [
        ...prev,
        {
          id,
          slug: product.slug,
          name: product.name,
          color: product.color,
          size: size || "One size",
          price: unitPrice,
          image: product.images?.[0] || null,
          qty,
        },
      ];
    });
    setOpen(true);
  }, []);

  const removeItem = useCallback(
    (id) => setItems((prev) => prev.filter((it) => it.id !== id)),
    []
  );

  const updateQty = useCallback(
    (id, qty) =>
      setItems((prev) =>
        prev.map((it) => (it.id === id ? { ...it, qty: Math.max(1, qty) } : it))
      ),
    []
  );

  const clearCart = useCallback(() => setItems([]), []);

  const count = useMemo(
    () => items.reduce((s, it) => s + it.qty, 0),
    [items]
  );
  const subtotal = useMemo(
    () => items.reduce((s, it) => s + it.price * it.qty, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      count,
      subtotal,
      hydrated,
      isOpen,
      openCart: () => setOpen(true),
      closeCart: () => setOpen(false),
      addItem,
      removeItem,
      updateQty,
      clearCart,
    }),
    [items, count, subtotal, hydrated, isOpen, addItem, removeItem, updateQty, clearCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

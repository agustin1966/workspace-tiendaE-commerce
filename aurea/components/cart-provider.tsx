"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export interface CartItem {
  productId: number;
  slug: string;
  nombre: string;
  imagen: string;
  precio: number;
  cantidad: number;
  stock: number;
}

export interface AddableProduct {
  id: number;
  slug: string;
  nombre: string;
  imagen: string;
  precio: number;
  stock: number;
}

interface CartContextValue {
  items: CartItem[];
  ready: boolean;
  count: number;
  subtotal: number;
  addItem: (product: AddableProduct, cantidad?: number) => void;
  updateQuantity: (slug: string, cantidad: number) => void;
  removeItem: (slug: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "aurea-cart-v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      /* carrito corrupto: empezamos de cero */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* almacenamiento no disponible */
    }
  }, [items, ready]);

  const addItem = useCallback((product: AddableProduct, cantidad = 1) => {
    if (product.stock <= 0) return;
    setItems((prev) => {
      const existing = prev.find((i) => i.slug === product.slug);
      if (existing) {
        return prev.map((i) =>
          i.slug === product.slug
            ? {
                ...i,
                cantidad: Math.min(
                  i.cantidad + cantidad,
                  Math.max(product.stock, i.cantidad)
                ),
              }
            : i
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          slug: product.slug,
          nombre: product.nombre,
          imagen: product.imagen,
          precio: product.precio,
          cantidad: Math.min(cantidad, product.stock),
          stock: product.stock,
        },
      ];
    });
  }, []);

  const updateQuantity = useCallback((slug: string, cantidad: number) => {
    setItems((prev) =>
      prev
        .map((i) =>
          i.slug === slug
            ? { ...i, cantidad: Math.max(1, Math.min(cantidad, Math.max(i.stock, 1))) }
            : i
        )
        .filter((i) => i.cantidad > 0)
    );
  }, []);

  const removeItem = useCallback((slug: string) => {
    setItems((prev) => prev.filter((i) => i.slug !== slug));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const { count, subtotal } = useMemo(() => {
    return items.reduce(
      (acc, i) => ({
        count: acc.count + i.cantidad,
        subtotal: acc.subtotal + i.precio * i.cantidad,
      }),
      { count: 0, subtotal: 0 }
    );
  }, [items]);

  const value = useMemo(
    () => ({ items, ready, count, subtotal, addItem, updateQuantity, removeItem, clear }),
    [items, ready, count, subtotal, addItem, updateQuantity, removeItem, clear]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart debe usarse dentro de CartProvider");
  return ctx;
}

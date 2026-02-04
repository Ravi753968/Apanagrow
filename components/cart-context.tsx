"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

type CartItem = {
  id: string;
  productId: string;
  variantId: string | null;
  name: string;
  image: string;
  price: number;
  quantity: number;
};

type CartState = {
  items: CartItem[];
  total: number;
  refresh: () => Promise<void>;
  addItem: (payload: {
    productId: string;
    variantId?: string | null;
    quantity?: number;
  }) => Promise<void>;
  updateItem: (itemId: string, quantity: number) => Promise<void>;
  removeItem: (itemId: string) => Promise<void>;
};

const CartContext = createContext<CartState | undefined>(undefined);

export function CartProvider({
  children,
  actions,
}: {
  children: React.ReactNode;
  actions?: {
    addToCart?: (productId: string, variantId: string | null, quantity: number) => Promise<void>;
    updateItem?: (itemId: string, quantity: number) => Promise<void>;
    removeItem?: (itemId: string) => Promise<void>;
  };
}) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [total, setTotal] = useState(0);

  async function refresh() {
    const res = await fetch("/api/cart", { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      setItems(data.items);
      setTotal(data.total);
    }
  }

  async function addItem(payload: {
    productId: string;
    variantId?: string | null;
    quantity?: number;
  }) {
    if (actions?.addToCart) {
      await actions.addToCart(payload.productId, payload.variantId ?? null, payload.quantity ?? 1);
    } else {
      await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    }
    await refresh();
  }

  async function updateItem(itemId: string, quantity: number) {
    if (actions?.updateItem) {
      await actions.updateItem(itemId, quantity);
    } else {
      await fetch(`/api/cart/${itemId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity }),
      });
    }
    await refresh();
  }

  async function removeItem(itemId: string) {
    if (actions?.removeItem) {
      await actions.removeItem(itemId);
    } else {
      await fetch(`/api/cart/${itemId}`, { method: "DELETE" });
    }
    await refresh();
  }

  useEffect(() => {
    refresh();
  }, []);

  const value = useMemo(
    () => ({ items, total, refresh, addItem, updateItem, removeItem }),
    [items, total]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}

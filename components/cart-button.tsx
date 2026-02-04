"use client";

import Link from "next/link";
import { useCart } from "@/components/cart-context";

export default function CartButton() {
  const { items } = useCart();
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Link
      href="/cart"
      className="relative inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium"
    >
      <span>Cart</span>
      <span className="rounded-full bg-brand-500 px-2 py-0.5 text-xs text-white">
        {count}
      </span>
    </Link>
  );
}

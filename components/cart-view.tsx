"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/cart-context";

export default function CartView() {
  const { items, total, updateItem, removeItem } = useCart();

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
        <p className="text-slate-600">Your cart is empty.</p>
        <Link href="/products" className="mt-4 inline-flex text-sm font-semibold text-brand-700">
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.id} className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow">
            <div className="relative h-20 w-20 overflow-hidden rounded-xl bg-slate-100">
              {item.image && <Image src={item.image} alt={item.name} fill className="object-cover" />}
            </div>
            <div className="flex-1">
              <p className="font-semibold">{item.name}</p>
              <p className="text-sm text-slate-500">₹{item.price}</p>
              <div className="mt-2 flex items-center gap-2">
                <input
                  type="number"
                  min={1}
                  value={item.quantity}
                  onChange={(event) => updateItem(item.id, Number(event.target.value))}
                  className="w-20 rounded-lg border border-slate-200 px-3 py-1 text-sm"
                />
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-xs font-semibold text-red-500"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="rounded-2xl bg-white p-6 shadow">
        <h3 className="text-lg font-semibold">Order Summary</h3>
        <div className="mt-4 flex items-center justify-between text-sm">
          <span>Subtotal</span>
          <span>₹{total}</span>
        </div>
        <div className="mt-4 flex items-center justify-between text-sm">
          <span>Shipping</span>
          <span>Free</span>
        </div>
        <div className="mt-4 flex items-center justify-between text-base font-semibold">
          <span>Total</span>
          <span>₹{total}</span>
        </div>
        <Link
          href="/checkout"
          className="mt-6 inline-flex w-full justify-center rounded-full bg-brand-700 px-4 py-3 text-sm font-semibold text-white"
        >
          Proceed to checkout
        </Link>
      </div>
    </div>
  );
}

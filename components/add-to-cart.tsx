"use client";

import { useState } from "react";
import { useCart } from "@/components/cart-context";

type VariantOption = {
  id: string;
  label: string;
  price: number;
};

export default function AddToCart({
  productId,
  variants,
}: {
  productId: string;
  variants: VariantOption[];
}) {
  const { addItem } = useCart();
  const [variantId, setVariantId] = useState<string | null>(variants[0]?.id ?? null);
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm font-semibold text-slate-700">Select variant</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {variants.map((variant) => (
            <button
              key={variant.id}
              onClick={() => setVariantId(variant.id)}
              className={`rounded-full border px-4 py-2 text-sm ${
                variantId === variant.id
                  ? "border-brand-700 bg-brand-50 text-brand-700"
                  : "border-slate-200"
              }`}
            >
              {variant.label} · ₹{variant.price}
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-3">
        <label className="text-sm font-semibold text-slate-700">Qty</label>
        <input
          type="number"
          min={1}
          value={quantity}
          onChange={(event) => setQuantity(Number(event.target.value))}
          className="w-20 rounded-lg border border-slate-200 px-3 py-2 text-sm"
        />
      </div>
      <button
        onClick={() => addItem({ productId, variantId, quantity })}
        className="rounded-full bg-brand-700 px-6 py-3 text-sm font-semibold text-white"
      >
        Add to cart
      </button>
    </div>
  );
}

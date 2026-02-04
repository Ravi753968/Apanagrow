"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/cart-context";

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function CheckoutForm() {
  const router = useRouter();
  const { items, total } = useCart();
  const [loading, setLoading] = useState(false);

  async function handlePayment() {
    setLoading(true);
    const response = await fetch("/api/checkout", { method: "POST" });
    const data = await response.json();

    if (!response.ok) {
      setLoading(false);
      alert(data.error || "Unable to create order");
      return;
    }

    const options = {
      key: data.key,
      amount: data.amount,
      currency: "INR",
      name: "ApnaGrow",
      description: "Order payment",
      order_id: data.razorpayOrderId,
      handler: async function (response: any) {
        const verifyRes = await fetch("/api/checkout/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(response),
        });

        if (verifyRes.ok) {
          router.push("/orders");
        } else {
          alert("Payment verification failed");
        }
      },
      theme: {
        color: "#15803d",
      },
    };

    const razorpay = new window.Razorpay(options);
    razorpay.open();
    setLoading(false);
  }

  return (
    <div className="rounded-2xl bg-white p-6 shadow">
      <h3 className="text-lg font-semibold">Payment summary</h3>
      <div className="mt-4 space-y-2 text-sm text-slate-600">
        <p>Items: {items.length}</p>
        <p>Total payable: ₹{total}</p>
      </div>
      <button
        onClick={handlePayment}
        disabled={loading || items.length === 0}
        className="mt-6 w-full rounded-full bg-brand-700 px-4 py-3 text-sm font-semibold text-white disabled:opacity-50"
      >
        {loading ? "Processing..." : "Pay with Razorpay"}
      </button>
    </div>
  );
}

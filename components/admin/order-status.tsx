"use client";

import { useState } from "react";

export default function OrderStatus({
  orderId,
  currentStatus,
}: {
  orderId: string;
  currentStatus: string;
}) {
  const [status, setStatus] = useState(currentStatus);

  async function updateStatus(value: string) {
    setStatus(value);
    await fetch(`/api/admin/orders/${orderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ deliveryStatus: value }),
    });
  }

  return (
    <select
      value={status}
      onChange={(event) => updateStatus(event.target.value)}
      className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
    >
      <option value="PENDING">Pending</option>
      <option value="PROCESSING">Processing</option>
      <option value="SHIPPED">Shipped</option>
      <option value="DELIVERED">Delivered</option>
    </select>
  );
}

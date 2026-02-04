import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";

export default async function OrdersPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const orders = await prisma.order.findMany({
    where: { userId: user.id },
    include: { items: { include: { product: true, variant: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-semibold">Your Orders</h1>
      <div className="mt-6 space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="rounded-2xl bg-white p-6 shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Order #{order.id.slice(-6)}</p>
                <p className="text-sm text-slate-500">
                  Payment: {order.paymentStatus} · Delivery: {order.deliveryStatus}
                </p>
              </div>
              <p className="text-lg font-semibold">₹{order.total}</p>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {order.items.map((item) => (
                <li key={item.id}>
                  {item.product.name} {item.variant ? `(${item.variant.label})` : ""} × {item.quantity}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

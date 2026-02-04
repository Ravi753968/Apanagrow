import { prisma } from "@/lib/prisma";
import OrderStatus from "@/components/admin/order-status";

export default async function AdminOrdersPage() {
  const orders = await prisma.order.findMany({
    include: { user: true, items: { include: { product: true, variant: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">Orders</h1>
      <div className="rounded-2xl bg-white p-6 shadow">
        <div className="space-y-4 text-sm">
          {orders.map((order) => (
            <div key={order.id} className="border-b border-slate-100 pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">Order #{order.id.slice(-6)}</p>
                  <p className="text-slate-500">{order.user.email}</p>
                </div>
                <OrderStatus orderId={order.id} currentStatus={order.deliveryStatus} />
              </div>
              <ul className="mt-2 text-slate-600">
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
    </div>
  );
}

import { prisma } from "@/lib/prisma";

export default async function AdminDashboard() {
  const [ordersCount, usersCount, revenue] = await Promise.all([
    prisma.order.count(),
    prisma.user.count(),
    prisma.order.aggregate({ _sum: { total: true } }),
  ]);

  return (
    <div>
      <h1 className="text-3xl font-semibold">Dashboard</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl bg-white p-6 shadow">
          <p className="text-sm text-slate-500">Total Orders</p>
          <p className="mt-2 text-2xl font-semibold">{ordersCount}</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow">
          <p className="text-sm text-slate-500">Revenue</p>
          <p className="mt-2 text-2xl font-semibold">₹{revenue._sum.total ?? 0}</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow">
          <p className="text-sm text-slate-500">Users</p>
          <p className="mt-2 text-2xl font-semibold">{usersCount}</p>
        </div>
      </div>
    </div>
  );
}

import Link from "next/link";

export default function AdminSidebar() {
  return (
    <aside className="w-full rounded-2xl bg-white p-6 shadow lg:w-64">
      <h2 className="text-lg font-semibold">Admin</h2>
      <nav className="mt-4 space-y-2 text-sm">
        <Link href="/admin" className="block rounded-lg px-3 py-2 hover:bg-slate-100">
          Dashboard
        </Link>
        <Link href="/admin/products" className="block rounded-lg px-3 py-2 hover:bg-slate-100">
          Products
        </Link>
        <Link href="/admin/orders" className="block rounded-lg px-3 py-2 hover:bg-slate-100">
          Orders
        </Link>
      </nav>
    </aside>
  );
}

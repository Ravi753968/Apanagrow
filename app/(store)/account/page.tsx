import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";

export default async function AccountPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-semibold">Account</h1>
      <div className="mt-6 rounded-2xl bg-white p-6 shadow">
        <p className="text-sm text-slate-500">Signed in as</p>
        <p className="mt-2 text-lg font-semibold">{user.name}</p>
        <p className="text-sm text-slate-600">{user.email}</p>
        <div className="mt-6 flex gap-4">
          <Link
            href="/orders"
            className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold"
          >
            View orders
          </Link>
        </div>
      </div>
    </div>
  );
}

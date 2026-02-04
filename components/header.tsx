import Link from "next/link";
import CartButton from "@/components/cart-button";
import { getCurrentUser } from "@/lib/session";

export default async function Header() {
  const user = await getCurrentUser();

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-semibold text-brand-700">
          ApnaGrow
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link href="/products">Shop</Link>
          <Link href="/account">Account</Link>
          {user?.role === "ADMIN" && <Link href="/admin">Admin</Link>}
          <CartButton />
          {user ? (
            <form action="/api/auth/logout" method="post">
              <button className="rounded-full border border-slate-200 px-4 py-2 text-sm">
                Logout
              </button>
            </form>
          ) : (
            <Link href="/login" className="rounded-full border border-slate-200 px-4 py-2">
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}

import Link from "next/link";
import { prisma } from "@/lib/prisma";
import ProductCard from "@/components/product-card";

export default async function HomePage() {
  const products = await prisma.product.findMany({
    where: { isActive: true },
    include: { images: true },
    take: 6,
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <section className="grid gap-6 rounded-3xl bg-brand-50 p-8 md:grid-cols-2">
        <div>
          <p className="text-sm font-semibold text-brand-700">Organic Gardening Store</p>
          <h1 className="mt-3 text-4xl font-bold text-slate-900">
            Grow fresh, healthy gardens with ApnaGrow.
          </h1>
          <p className="mt-4 text-slate-600">
            Curated kits, boosters, and eco-friendly accessories crafted for Indian homes.
          </p>
          <Link
            href="/products"
            className="mt-6 inline-flex rounded-full bg-brand-700 px-6 py-3 text-sm font-semibold text-white"
          >
            Shop all products
          </Link>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow">
          <h3 className="text-lg font-semibold">Why ApnaGrow?</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            <li>✅ Organic certified products</li>
            <li>✅ Fast delivery across India</li>
            <li>✅ Expert gardening support</li>
          </ul>
        </div>
      </section>

      <section className="mt-12">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Featured picks</h2>
          <Link href="/products" className="text-sm font-semibold text-brand-700">
            View all
          </Link>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}

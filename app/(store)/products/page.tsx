import { prisma } from "@/lib/prisma";
import ProductCard from "@/components/product-card";

export default async function ProductsPage() {
  const products = await prisma.product.findMany({
    where: { isActive: true },
    include: { images: true, category: true },
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-semibold">All Products</h1>
      <p className="mt-2 text-slate-600">
        Explore kits, boosters, and accessories crafted for healthy plants.
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

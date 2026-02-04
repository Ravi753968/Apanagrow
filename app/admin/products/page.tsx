import { prisma } from "@/lib/prisma";
import ProductForm from "@/components/admin/product-form";

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({ include: { category: true } });
  const categories = await prisma.category.findMany();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">Products</h1>
      <ProductForm categories={categories} />
      <div className="rounded-2xl bg-white p-6 shadow">
        <h2 className="text-lg font-semibold">Inventory</h2>
        <div className="mt-4 space-y-3 text-sm">
          {products.map((product) => (
            <div key={product.id} className="flex items-center justify-between border-b border-slate-100 pb-2">
              <div>
                <p className="font-semibold">{product.name}</p>
                <p className="text-slate-500">{product.category.name}</p>
              </div>
              <p className="text-slate-600">Stock: {product.stock}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

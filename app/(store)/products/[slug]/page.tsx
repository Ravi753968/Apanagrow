import Image from "next/image";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import AddToCart from "@/components/add-to-cart";

export default async function ProductDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const product = await prisma.product.findUnique({
    where: { slug: params.slug },
    include: { images: true, variants: true, category: true },
  });

  if (!product) return notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="grid gap-10 md:grid-cols-2">
        <div className="space-y-4">
          <div className="relative h-96 w-full overflow-hidden rounded-3xl bg-slate-100">
            {product.images[0]?.url && (
              <Image
                src={product.images[0].url}
                alt={product.name}
                fill
                className="object-cover"
              />
            )}
          </div>
          <div className="grid grid-cols-3 gap-3">
            {product.images.map((image) => (
              <div key={image.id} className="relative h-24 w-full overflow-hidden rounded-xl">
                <Image src={image.url} alt={product.name} fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold text-brand-700">
            {product.category.name}
          </p>
          <h1 className="mt-2 text-3xl font-semibold">{product.name}</h1>
          <p className="mt-4 text-slate-600">{product.description}</p>
          <p className="mt-6 text-xl font-semibold">Starting at ₹{product.basePrice}</p>
          <div className="mt-6">
            <AddToCart
              productId={product.id}
              variants={product.variants.map((variant) => ({
                id: variant.id,
                label: variant.label,
                price: variant.price,
              }))}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

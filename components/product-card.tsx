import Link from "next/link";
import Image from "next/image";
import { Product, ProductImage } from "@prisma/client";

export type ProductCardProps = {
  product: Product & { images: ProductImage[] };
};

export default function ProductCard({ product }: ProductCardProps) {
  const image = product.images[0]?.url;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <Link href={`/products/${product.slug}`}>
        <div className="relative h-48 w-full overflow-hidden rounded-xl bg-slate-100">
          {image && (
            <Image src={image} alt={product.name} fill className="object-cover" />
          )}
        </div>
        <div className="mt-4">
          <h3 className="text-lg font-semibold text-slate-900">{product.name}</h3>
          <p className="text-sm text-slate-500">₹{product.basePrice}</p>
        </div>
      </Link>
    </div>
  );
}

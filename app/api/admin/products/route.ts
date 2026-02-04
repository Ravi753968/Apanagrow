import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";

export async function POST(request: Request) {
  await requireAdmin();
  const body = await request.json();

  const product = await prisma.product.create({
    data: {
      name: body.name,
      slug: body.slug,
      description: body.description,
      basePrice: body.basePrice,
      stock: body.stock,
      categoryId: body.categoryId,
      variants: {
        create: body.variants ?? [],
      },
      images: body.imageUrl
        ? {
            create: [{ url: body.imageUrl, publicId: body.publicId || "" }],
          }
        : undefined,
    },
  });

  return NextResponse.json({ product });
}

export async function GET() {
  await requireAdmin();
  const products = await prisma.product.findMany({ include: { variants: true, images: true } });
  return NextResponse.json({ products });
}

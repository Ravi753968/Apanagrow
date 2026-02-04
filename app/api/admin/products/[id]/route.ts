import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  await requireAdmin();
  const body = await request.json();

  const product = await prisma.product.update({
    where: { id: params.id },
    data: {
      name: body.name,
      slug: body.slug,
      description: body.description,
      basePrice: body.basePrice,
      stock: body.stock,
      isActive: body.isActive,
    },
  });

  return NextResponse.json({ product });
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  await requireAdmin();
  await prisma.product.delete({ where: { id: params.id } });
  return NextResponse.json({ success: true });
}

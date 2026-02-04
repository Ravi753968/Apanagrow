import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  await requireAdmin();
  const body = await request.json();

  const order = await prisma.order.update({
    where: { id: params.id },
    data: {
      deliveryStatus: body.deliveryStatus,
    },
  });

  return NextResponse.json({ order });
}

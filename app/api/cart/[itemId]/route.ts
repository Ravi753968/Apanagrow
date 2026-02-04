import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";

export async function PATCH(
  request: Request,
  { params }: { params: { itemId: string } }
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const quantity = Number(body.quantity || 1);

  const item = await prisma.cartItem.findUnique({ where: { id: params.itemId } });
  if (!item) return NextResponse.json({ error: "Item not found" }, { status: 404 });

  await prisma.cartItem.update({
    where: { id: params.itemId },
    data: { quantity },
  });

  return NextResponse.json({ success: true });
}

export async function DELETE(
  request: Request,
  { params }: { params: { itemId: string } }
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await prisma.cartItem.delete({ where: { id: params.itemId } });
  return NextResponse.json({ success: true });
}

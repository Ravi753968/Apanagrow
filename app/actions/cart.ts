"use server";

import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";

export async function addToCartAction(
  productId: string,
  variantId: string | null,
  quantity: number
) {
  const user = await requireUser();
  const cart = await prisma.cart.upsert({
    where: { userId: user.id },
    update: {},
    create: { userId: user.id },
  });

  const existing = await prisma.cartItem.findFirst({
    where: { cartId: cart.id, productId, variantId },
  });

  if (existing) {
    await prisma.cartItem.update({
      where: { id: existing.id },
      data: { quantity: existing.quantity + quantity },
    });
  } else {
    await prisma.cartItem.create({
      data: { cartId: cart.id, productId, variantId, quantity },
    });
  }
}

export async function updateCartItemAction(itemId: string, quantity: number) {
  await requireUser();
  await prisma.cartItem.update({ where: { id: itemId }, data: { quantity } });
}

export async function removeCartItemAction(itemId: string) {
  await requireUser();
  await prisma.cartItem.delete({ where: { id: itemId } });
}

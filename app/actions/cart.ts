"use server";

import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";

export async function addToCartAction(
  productId: string,
  variantId: string | null,
  quantity: number
) {
  const user = await requireUser();
  if (quantity < 1) {
    throw new Error("Quantity must be at least 1");
  }
  const product = await prisma.product.findUnique({
    where: { id: productId },
    include: { variants: true },
  });
  if (!product) {
    throw new Error("Product not found");
  }
  const variant = variantId ? product.variants.find((item) => item.id === variantId) : null;
  const availableStock = variant ? variant.stock : product.stock;
  const cart = await prisma.cart.upsert({
    where: { userId: user.id },
    update: {},
    create: { userId: user.id },
  });

  const existing = await prisma.cartItem.findFirst({
    where: { cartId: cart.id, productId, variantId },
  });

  const newQuantity = (existing?.quantity ?? 0) + quantity;
  if (newQuantity > availableStock) {
    throw new Error("Insufficient stock available");
  }

  if (existing) {
    await prisma.cartItem.update({
      where: { id: existing.id },
      data: { quantity: newQuantity },
    });
  } else {
    await prisma.cartItem.create({
      data: { cartId: cart.id, productId, variantId, quantity },
    });
  }
}

export async function updateCartItemAction(itemId: string, quantity: number) {
  const user = await requireUser();
  if (quantity < 1) {
    throw new Error("Quantity must be at least 1");
  }
  const item = await prisma.cartItem.findFirst({
    where: { id: itemId, cart: { userId: user.id } },
    include: { product: true, variant: true },
  });
  if (!item) {
    throw new Error("Item not found");
  }
  const availableStock = item.variant?.stock ?? item.product.stock;
  if (quantity > availableStock) {
    throw new Error("Insufficient stock available");
  }
  await prisma.cartItem.update({ where: { id: itemId }, data: { quantity } });
}

export async function removeCartItemAction(itemId: string) {
  const user = await requireUser();
  const item = await prisma.cartItem.findFirst({
    where: { id: itemId, cart: { userId: user.id } },
  });
  if (!item) {
    throw new Error("Item not found");
  }
  await prisma.cartItem.delete({ where: { id: itemId } });
}

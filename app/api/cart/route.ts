import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { calculateCartTotal } from "@/lib/cart";
import { getCurrentUser } from "@/lib/session";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ items: [], total: 0 });
  }

  const cart = await prisma.cart.findUnique({
    where: { userId: user.id },
    include: { items: { include: { product: { include: { images: true } }, variant: true } } },
  });

  if (!cart) {
    return NextResponse.json({ items: [], total: 0 });
  }

  const items = cart.items.map((item) => ({
    id: item.id,
    productId: item.productId,
    variantId: item.variantId,
    name: item.product.name,
    image: item.product.images?.[0]?.url || "",
    price: item.variant?.price ?? item.product.basePrice,
    quantity: item.quantity,
  }));

  const total = calculateCartTotal(cart.items);

  return NextResponse.json({ items, total });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const productId = body.productId as string;
  const variantId = (body.variantId as string) || null;
  const quantity = Number(body.quantity || 1);
  if (quantity < 1) {
    return NextResponse.json({ error: "Quantity must be at least 1" }, { status: 400 });
  }

  const product = await prisma.product.findUnique({
    where: { id: productId },
    include: { variants: true },
  });
  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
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
    return NextResponse.json(
      { error: "Insufficient stock available" },
      { status: 400 }
    );
  }

  if (existing) {
    await prisma.cartItem.update({
      where: { id: existing.id },
      data: { quantity: newQuantity },
    });
  } else {
    await prisma.cartItem.create({
      data: {
        cartId: cart.id,
        productId,
        variantId,
        quantity,
      },
    });
  }

  return NextResponse.json({ success: true });
}

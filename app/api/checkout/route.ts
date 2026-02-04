import { NextResponse } from "next/server";
import { razorpay } from "@/lib/razorpay";
import { prisma } from "@/lib/prisma";
import { calculateCartTotal } from "@/lib/cart";
import { getCurrentUser } from "@/lib/session";

export async function POST() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const cart = await prisma.cart.findUnique({
    where: { userId: user.id },
    include: { items: { include: { product: true, variant: true } } },
  });

  if (!cart || cart.items.length === 0) {
    return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
  }

  for (const item of cart.items) {
    const availableStock = item.variant?.stock ?? item.product.stock;
    if (item.quantity > availableStock) {
      return NextResponse.json(
        { error: `Insufficient stock for ${item.product.name}` },
        { status: 400 }
      );
    }
  }

  const amount = calculateCartTotal(cart.items);

  try {
    const razorpayOrder = await razorpay.orders.create({
      amount: amount * 100,
      currency: "INR",
      receipt: `rcpt_${cart.id}`,
    });

    const order = await prisma.order.create({
      data: {
        userId: user.id,
        total: amount,
        razorpayOrderId: razorpayOrder.id,
        items: {
          create: cart.items.map((item) => ({
            productId: item.productId,
            variantId: item.variantId,
            quantity: item.quantity,
            price: item.variant?.price ?? item.product.basePrice,
          })),
        },
      },
    });

    return NextResponse.json({
      key: process.env.RAZORPAY_KEY_ID,
      amount: amount * 100,
      razorpayOrderId: razorpayOrder.id,
      orderId: order.id,
    });
  } catch (error) {
    return NextResponse.json({ error: "Unable to create Razorpay order" }, { status: 500 });
  }
}

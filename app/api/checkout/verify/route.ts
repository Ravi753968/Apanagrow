import crypto from "crypto";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body;

  const generatedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET || "")
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest("hex");

  if (generatedSignature !== razorpay_signature) {
    await prisma.order.updateMany({
      where: { razorpayOrderId: razorpay_order_id, userId: user.id },
      data: { paymentStatus: "FAILED" },
    });
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  const order = await prisma.order.findFirst({
    where: { razorpayOrderId: razorpay_order_id, userId: user.id },
    include: { items: { include: { product: true, variant: true } } },
  });
  if (!order) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  for (const item of order.items) {
    const availableStock = item.variant?.stock ?? item.product.stock;
    if (item.quantity > availableStock) {
      await prisma.order.update({
        where: { id: order.id },
        data: { paymentStatus: "FAILED" },
      });
      return NextResponse.json({ error: "Insufficient stock" }, { status: 400 });
    }
  }

  await prisma.$transaction(async (tx) => {
    for (const item of order.items) {
      if (item.variantId) {
        await tx.variant.update({
          where: { id: item.variantId },
          data: { stock: { decrement: item.quantity } },
        });
      } else {
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        });
      }
    }

    await tx.order.update({
      where: { id: order.id },
      data: { paymentStatus: "PAID", razorpayPaymentId: razorpay_payment_id },
    });
  });

  await prisma.cartItem.deleteMany({
    where: { cart: { userId: user.id } },
  });

  return NextResponse.json({ success: true });
}

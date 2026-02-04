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

  await prisma.order.updateMany({
    where: { razorpayOrderId: razorpay_order_id, userId: user.id },
    data: { paymentStatus: "PAID", razorpayPaymentId: razorpay_payment_id },
  });

  await prisma.cartItem.deleteMany({
    where: { cart: { userId: user.id } },
  });

  return NextResponse.json({ success: true });
}

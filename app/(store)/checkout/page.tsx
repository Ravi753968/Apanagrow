import Script from "next/script";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import CheckoutForm from "@/components/checkout-form";

export default async function CheckoutPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />
      <h1 className="text-3xl font-semibold">Checkout</h1>
      <div className="mt-8 grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="rounded-2xl bg-white p-6 shadow">
          <h2 className="text-lg font-semibold">Delivery details</h2>
          <p className="mt-2 text-sm text-slate-600">
            We deliver across India within 3-5 business days. Ensure your account email is
            active to receive updates.
          </p>
        </div>
        <CheckoutForm />
      </div>
    </div>
  );
}

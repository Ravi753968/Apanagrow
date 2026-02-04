import CartView from "@/components/cart-view";

export default function CartPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-semibold">Your Cart</h1>
      <div className="mt-8">
        <CartView />
      </div>
    </div>
  );
}

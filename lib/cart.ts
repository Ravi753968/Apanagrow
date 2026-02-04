import { CartItem, Product, Variant } from "@prisma/client";

export type CartItemWithProduct = CartItem & {
  product: Product;
  variant: Variant | null;
};

export function calculateCartTotal(items: CartItemWithProduct[]) {
  return items.reduce((total, item) => {
    const price = item.variant?.price ?? item.product.basePrice;
    return total + price * item.quantity;
  }, 0);
}

import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { CartProvider } from "@/components/cart-context";
import { addToCartAction, updateCartItemAction, removeCartItemAction } from "@/app/actions/cart";

export const metadata: Metadata = {
  title: "ApnaGrow | Organic Gardening Essentials",
  description: "ApnaGrow - Indian gardening & organic products store.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <CartProvider
          actions={{
            addToCart: addToCartAction,
            updateItem: updateCartItemAction,
            removeItem: removeCartItemAction,
          }}
        >
          <Header />
          <main className="min-h-[70vh] bg-slate-50">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}

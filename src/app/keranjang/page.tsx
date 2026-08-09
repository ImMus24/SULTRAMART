import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { CartPage } from "@/features/cart/cart-page";

export const metadata: Metadata = buildMetadata({
  title: "Keranjang Belanja",
  description: "Tinjau produk UMKM di keranjang belanjamu sebelum checkout.",
});

export default function CartRoute() {
  return <CartPage />;
}

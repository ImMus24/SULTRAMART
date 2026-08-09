import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { CheckoutPage } from "@/features/checkout/checkout-page";

export const metadata: Metadata = buildMetadata({
  title: "Checkout",
  description: "Selesaikan pembayaran untuk pesanan produk UMKM kamu.",
});

export default function CheckoutRoute() {
  return <CheckoutPage />;
}

import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { WishlistPage } from "@/features/products/wishlist-page";

export const metadata: Metadata = buildMetadata({
  title: "Wishlist",
  description: "Kelola produk favoritmu dan pindahkan ke keranjang dengan mudah.",
});

export default function WishlistRoute() {
  return <WishlistPage />;
}

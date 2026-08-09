import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { ProductListPage } from "@/features/products/list-page";

export const metadata: Metadata = buildMetadata({
  title: "Semua Produk UMKM",
  description:
    "Jelajahi ribuan produk UMKM autentik dari Sulawesi Tenggara: tenun, kopi Buton, rumput laut Wakatobi, dan oleh-oleh lainnya.",
});

export default function ProductsPage() {
  return <ProductListPage />;
}

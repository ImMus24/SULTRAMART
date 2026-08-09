import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { SellerDashboardShell } from "@/features/seller/dashboard-shell";

export const metadata: Metadata = buildMetadata({
  title: "Dasbor Penjual",
  description: "Kelola toko UMKM, produk, pesanan, dan analitik penjualan di SultraMart.",
});

export default function SellerDashboardLayout({ children }: { children: React.ReactNode }) {
  return <SellerDashboardShell>{children}</SellerDashboardShell>;
}

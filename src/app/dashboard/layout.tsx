import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { BuyerDashboardShell } from "@/features/buyer/dashboard-shell";

export const metadata: Metadata = buildMetadata({
  title: "Dasbor Pembeli",
  description: "Kelola pesanan, wishlist, kupon, dan pengaturan akun SultraMart.",
});

export default function BuyerDashboardLayout({ children }: { children: React.ReactNode }) {
  return <BuyerDashboardShell>{children}</BuyerDashboardShell>;
}

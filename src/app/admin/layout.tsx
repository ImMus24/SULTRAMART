import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { AdminDashboardShell } from "@/features/admin/dashboard-shell";

export const metadata: Metadata = buildMetadata({
  title: "Dasbor Admin",
  description: "Kelola pengguna, UMKM, produk, pesanan, dan pengaturan platform SultraMart.",
});

export default function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  return <AdminDashboardShell>{children}</AdminDashboardShell>;
}

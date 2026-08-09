import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { RegisterPage } from "@/features/auth/register-page";

export const metadata: Metadata = buildMetadata({
  title: "Daftar",
  description: "Daftar gratis sebagai pembeli atau penjual UMKM di SultraMart.",
});

export default function RegisterRoute() {
  return <RegisterPage />;
}

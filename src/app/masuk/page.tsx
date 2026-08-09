import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { LoginPage } from "@/features/auth/login-page";

export const metadata: Metadata = buildMetadata({
  title: "Masuk",
  description: "Masuk ke akun SultraMart untuk melanjutkan belanja produk UMKM Sulawesi Tenggara.",
});

export default function LoginRoute() {
  return <LoginPage />;
}

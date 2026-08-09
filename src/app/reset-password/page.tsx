import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { ResetPasswordPage } from "@/features/auth/reset-page";

export const metadata: Metadata = buildMetadata({
  title: "Reset Kata Sandi",
  description: "Buat kata sandi baru untuk akun SultraMart kamu.",
});

export default function ResetRoute() {
  return <ResetPasswordPage />;
}

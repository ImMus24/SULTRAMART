import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { VerifyEmailPage } from "@/features/auth/verify-page";

export const metadata: Metadata = buildMetadata({
  title: "Verifikasi Email",
  description: "Verifikasi alamat email kamu untuk mengaktifkan akun SultraMart.",
});

export default function VerifyRoute() {
  return <VerifyEmailPage />;
}

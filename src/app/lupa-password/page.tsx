import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { ForgotPasswordPage } from "@/features/auth/forgot-page";

export const metadata: Metadata = buildMetadata({
  title: "Lupa Kata Sandi",
  description: "Atur ulang kata sandi akun SultraMart kamu.",
});

export default function ForgotRoute() {
  return <ForgotPasswordPage />;
}

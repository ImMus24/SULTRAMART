"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Loader2, MailCheck, Send } from "lucide-react";
import { toast } from "sonner";
import { forgotSchema, type ForgotValues } from "./schemas";
import { AuthLayout } from "./auth-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotValues>({ resolver: zodResolver(forgotSchema), defaultValues: { email: "" } });

  async function onSubmit(values: ForgotValues) {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false);
    setSent(true);
    toast.success("Link reset sandi dikirim ke email kamu");
  }

  return (
    <AuthLayout
      title="Lupa Kata Sandi?"
      subtitle="Masukkan email terdaftar, kami kirimkan tautan untuk mengatur ulang sandi."
    >
      {sent ? (
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-accent/30 bg-accent/5 p-8 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/15">
            <MailCheck className="h-8 w-8 text-accent" />
          </span>
          <h2 className="font-heading text-xl font-bold">Cek Email Kamu 📬</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Kami telah mengirimkan tautan reset sandi ke email kamu. Tautan berlaku selama 30 menit.
          </p>
          <Button variant="outline" asChild className="mt-2">
            <Link href="/masuk">Kembali ke Login</Link>
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
          <div className="space-y-2">
            <Label htmlFor="forgot-email">Email Terdaftar</Label>
            <Input id="forgot-email" type="email" placeholder="nama@email.com" autoComplete="email" aria-invalid={Boolean(errors.email)} {...register("email")} />
            {errors.email && <p className="text-xs font-medium text-destructive" role="alert">{errors.email.message}</p>}
          </div>
          <Button type="submit" size="lg" fullWidth variant="gradient" disabled={loading}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            Kirim Tautan Reset
          </Button>
        </form>
      )}

      <p className="mt-8 text-center">
        <Link href="/masuk" className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline">
          <ArrowLeft className="h-4 w-4" /> Kembali ke Login
        </Link>
      </p>
    </AuthLayout>
  );
}

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { verifySchema, type VerifyValues } from "./schemas";
import { AuthLayout } from "./auth-layout";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export function VerifyEmailPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<VerifyValues>({
    resolver: zodResolver(verifySchema),
    defaultValues: { code: "" },
  });

  const code = watch("code");

  async function onSubmit(values: VerifyValues) {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false);
    toast.success("Email berhasil diverifikasi! 🎉");
    router.push("/dashboard");
  }

  async function resend() {
    setResending(true);
    await new Promise((r) => setTimeout(r, 800));
    setResending(false);
    toast.success("Kode baru telah dikirim");
  }

  return (
    <AuthLayout title="Verifikasi Email" subtitle="Masukkan kode 6 digit yang kami kirim ke email kamu.">
      <div className="flex flex-col items-center gap-5">
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/15 to-accent/15">
          <ShieldCheck className="h-8 w-8 text-primary" />
        </span>

        <form onSubmit={handleSubmit(onSubmit)} className="w-full space-y-5" noValidate>
          <div className="space-y-2">
            <Label htmlFor="verify-code">Kode Verifikasi</Label>
            <Input
              id="verify-code"
              inputMode="numeric"
              maxLength={6}
              placeholder="000000"
              className="h-14 text-center font-heading text-2xl font-extrabold tracking-[0.5em]"
              aria-label="Kode verifikasi 6 digit"
              aria-invalid={Boolean(errors.code)}
              {...register("code", {
                onChange: (e) => {
                  setValue("code", e.target.value.replace(/\D/g, "").slice(0, 6), {
                    shouldValidate: true,
                  });
                },
              })}
            />
            {errors.code && <p className="text-xs font-medium text-destructive" role="alert">{errors.code.message}</p>}
          </div>
          <Button type="submit" size="lg" fullWidth variant="gradient" disabled={loading || code.length !== 6}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Verifikasi"}
          </Button>
        </form>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>Belum menerima kode?</span>
          <button onClick={resend} disabled={resending} className="font-bold text-primary hover:underline disabled:opacity-60">
            {resending ? "Mengirim..." : "Kirim ulang"}
          </button>
        </div>
      </div>

      <p className="mt-8 text-center">
        <Link href="/masuk" className="text-sm font-bold text-primary hover:underline">
          Kembali ke Login
        </Link>
      </p>
    </AuthLayout>
  );
}

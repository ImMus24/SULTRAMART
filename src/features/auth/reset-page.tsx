"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, KeyRound, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { resetSchema, type ResetValues } from "./schemas";
import { AuthLayout } from "./auth-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function ResetPasswordPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetValues>({ resolver: zodResolver(resetSchema), defaultValues: { password: "", confirmPassword: "" } });

  async function onSubmit() {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false);
    toast.success("Kata sandi berhasil diperbarui!");
    router.push("/masuk");
  }

  return (
    <AuthLayout title="Buat Sandi Baru" subtitle="Masukkan kata sandi baru untuk akunmu.">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <div className="space-y-2">
          <Label htmlFor="reset-password">Kata Sandi Baru</Label>
          <div className="relative">
            <Input id="reset-password" type={show ? "text" : "password"} placeholder="Min. 6 karakter" className="pr-11" aria-invalid={Boolean(errors.password)} {...register("password")} />
            <button type="button" onClick={() => setShow((v) => !v)} aria-label={show ? "Sembunyikan sandi" : "Tampilkan sandi"} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
              {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {errors.password && <p className="text-xs font-medium text-destructive" role="alert">{errors.password.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="reset-confirm">Ulangi Sandi Baru</Label>
          <Input id="reset-confirm" type="password" placeholder="Ulangi sandi baru" aria-invalid={Boolean(errors.confirmPassword)} {...register("confirmPassword")} />
          {errors.confirmPassword && <p className="text-xs font-medium text-destructive" role="alert">{errors.confirmPassword.message}</p>}
        </div>

        <Button type="submit" size="lg" fullWidth variant="gradient" disabled={loading}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <KeyRound className="h-4 w-4" />}
          Simpan Sandi Baru
        </Button>
      </form>

      <p className="mt-8 text-center">
        <Link href="/masuk" className="text-sm font-bold text-primary hover:underline">
          Kembali ke Login
        </Link>
      </p>
    </AuthLayout>
  );
}

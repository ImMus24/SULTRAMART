"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Loader2, UserPlus } from "lucide-react";
import { toast } from "sonner";
import { registerSchema, type RegisterValues } from "./schemas";
import { AuthLayout } from "./auth-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useUserStore } from "@/store";
import type { User } from "@/types";

export function RegisterPage() {
  const router = useRouter();
  const setAuth = useUserStore((s) => s.setAuth);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", phone: "", password: "", confirmPassword: "", role: "buyer", agree: false },
  });

  async function onSubmit(values: RegisterValues) {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));

    const user: User = {
      id: `u-${Date.now()}`,
      name: values.name,
      email: values.email,
      phone: values.phone,
      role: values.role,
      isVerified: true,
      isSellerVerified: values.role === "seller" ? false : undefined,
      joinedAt: new Date().toISOString(),
    };
    setAuth(user, "mock-token-sultramart");
    toast.success("Akun berhasil dibuat! 🎉");
    setLoading(false);
    router.push(values.role === "seller" ? "/seller-dashboard" : "/dashboard");
  }

  return (
    <AuthLayout
      title="Buat Akun Baru"
      subtitle="Bergabunglah dengan ribuan pembeli & UMKM di Sulawesi Tenggara."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <div className="space-y-2">
          <Label htmlFor="register-name">Nama Lengkap</Label>
          <Input id="register-name" placeholder="Nama kamu" autoComplete="name" aria-invalid={Boolean(errors.name)} {...register("name")} />
          {errors.name && <p className="text-xs font-medium text-destructive" role="alert">{errors.name.message}</p>}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="register-email">Email</Label>
            <Input id="register-email" type="email" placeholder="nama@email.com" autoComplete="email" aria-invalid={Boolean(errors.email)} {...register("email")} />
            {errors.email && <p className="text-xs font-medium text-destructive" role="alert">{errors.email.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="register-phone">Telepon (opsional)</Label>
            <Input id="register-phone" type="tel" placeholder="08xx-xxxx-xxxx" autoComplete="tel" {...register("phone")} />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="register-password">Kata Sandi</Label>
            <div className="relative">
              <Input id="register-password" type={showPassword ? "text" : "password"} placeholder="Min. 6 karakter" autoComplete="new-password" className="pr-11" aria-invalid={Boolean(errors.password)} {...register("password")} />
              <button type="button" onClick={() => setShowPassword((v) => !v)} aria-label={showPassword ? "Sembunyikan sandi" : "Tampilkan sandi"} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {errors.password && <p className="text-xs font-medium text-destructive" role="alert">{errors.password.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="register-confirm">Ulangi Sandi</Label>
            <Input id="register-confirm" type="password" placeholder="Ulangi sandi" autoComplete="new-password" aria-invalid={Boolean(errors.confirmPassword)} {...register("confirmPassword")} />
            {errors.confirmPassword && <p className="text-xs font-medium text-destructive" role="alert">{errors.confirmPassword.message}</p>}
          </div>
        </div>

        <div className="space-y-2">
          <Label>Daftar Sebagai</Label>
          <RadioGroup defaultValue="buyer" className="grid grid-cols-2 gap-3">
            <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-border p-3.5 text-sm font-semibold transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5">
              <RadioGroupItem value="buyer" {...register("role")} />
              🛍️ Pembeli
            </label>
            <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-border p-3.5 text-sm font-semibold transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5">
              <RadioGroupItem value="seller" {...register("role")} />
              🏪 Penjual UMKM
            </label>
          </RadioGroup>
        </div>

        <label className="flex items-start gap-2.5 text-sm font-medium text-muted-foreground">
          <Checkbox id="register-agree" {...register("agree")} />
          <span>
            Saya menyetujui <Link href="/syarat-ketentuan" className="font-bold text-primary">Syarat & Ketentuan</Link> dan{" "}
            <Link href="/kebijakan-privasi" className="font-bold text-primary">Kebijakan Privasi</Link>.
          </span>
        </label>
        {errors.agree && <p className="text-xs font-medium text-destructive" role="alert">{errors.agree.message}</p>}

        <Button type="submit" size="lg" fullWidth variant="gradient" disabled={loading}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <UserPlus className="h-4 w-4" />}
          Daftar Sekarang
        </Button>
      </form>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Sudah punya akun?{" "}
        <Link href="/masuk" className="font-bold text-primary hover:underline">
          Masuk di sini
        </Link>
      </p>
    </AuthLayout>
  );
}

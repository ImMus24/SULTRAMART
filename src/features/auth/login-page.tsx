"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Loader2, LogIn } from "lucide-react";
import { toast } from "sonner";
import { loginSchema, type LoginValues } from "./schemas";
import { AuthLayout } from "./auth-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useUserStore } from "@/store";
import { MOCK_USERS } from "@/lib/mock/data";

export function LoginPage() {
  const router = useRouter();
  const setAuth = useUserStore((s) => s.setAuth);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "", remember: true },
  });

  async function onSubmit(values: LoginValues) {
    setLoading(true);
    // Simulate network latency
    await new Promise((r) => setTimeout(r, 700));

    const user =
      MOCK_USERS.find((u) => u.email.toLowerCase() === values.email.toLowerCase()) ?? {
        id: "u-new",
        name: values.email.split("@")[0],
        email: values.email,
        role: "buyer",
        isVerified: true,
        joinedAt: new Date().toISOString(),
      };

    setAuth(user, "mock-token-sultramart");
    toast.success(`Selamat datang kembali, ${user.name}! 👋`);
    setLoading(false);
    router.push("/dashboard");
  }

  return (
    <AuthLayout
      title="Masuk ke Akun"
      subtitle="Lanjutkan belanja produk UMKM terbaik dari Sulawesi Tenggara."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <div className="space-y-2">
          <Label htmlFor="login-email">Email</Label>
          <Input
            id="login-email"
            type="email"
            placeholder="nama@email.com"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            {...register("email")}
          />
          {errors.email && <p className="text-xs font-medium text-destructive" role="alert">{errors.email.message}</p>}
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="login-password">Kata Sandi</Label>
            <Link href="/lupa-password" className="text-xs font-bold text-primary hover:underline">
              Lupa sandi?
            </Link>
          </div>
          <div className="relative">
            <Input
              id="login-password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              autoComplete="current-password"
              aria-invalid={Boolean(errors.password)}
              className="pr-11"
              {...register("password")}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Sembunyikan sandi" : "Tampilkan sandi"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {errors.password && <p className="text-xs font-medium text-destructive" role="alert">{errors.password.message}</p>}
        </div>

        <label className="flex items-center gap-2.5 text-sm font-medium text-muted-foreground">
          <Checkbox defaultChecked {...register("remember")} />
          Ingat saya di perangkat ini
        </label>

        <Button type="submit" size="lg" fullWidth variant="gradient" disabled={loading}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogIn className="h-4 w-4" />}
          Masuk
        </Button>
      </form>

      {/* Demo hint */}
      <div className="mt-6 rounded-xl border border-primary/15 bg-primary/5 p-4 text-xs leading-relaxed text-primary">
        <p className="font-bold">Akun demo:</p>
        <p>Pembeli: aulia@example.com · Budi: budi@example.com · Admin: admin@sultramart.id</p>
        <p className="mt-1 text-muted-foreground">Masukkan email mana pun (sandi bebas, min. 6 karakter).</p>
      </div>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Belum punya akun?{" "}
        <Link href="/daftar" className="font-bold text-primary hover:underline">
          Daftar gratis
        </Link>
      </p>
    </AuthLayout>
  );
}

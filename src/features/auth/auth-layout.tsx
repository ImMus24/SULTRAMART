"use client";

import { motion } from "framer-motion";
import { BadgeCheck, ShoppingBag, Truck, Lock } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { PlaceholderArt } from "@/components/shared/placeholder-art";

/**
 * Split-screen auth layout: brand story on the left, form on the right.
 */
export function AuthLayout({ children, title, subtitle }: { children: React.ReactNode; title: string; subtitle?: string }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden overflow-hidden bg-hero-mesh lg:flex lg:flex-col lg:justify-between lg:p-12">
        <Logo variant="icon" />
        <div className="relative mx-auto max-w-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="overflow-hidden rounded-3xl border border-white/20 shadow-2xl"
          >
            <PlaceholderArt category="auth" variant="auth" className="aspect-[4/3]" label="UMKM Sulawesi Tenggara" />
          </motion.div>
          <div className="relative z-10 -mt-16 ml-8 rounded-2xl border border-border bg-card/95 p-5 shadow-lift backdrop-blur">
            <p className="font-heading text-lg font-extrabold">
              “Belanja Produk Lokal, <span className="text-gradient-gold">Majukan UMKM Sulawesi Tenggara</span>”
            </p>
            <p className="mt-1 text-sm text-muted-foreground">Ribuan pengrajin, petani, dan nelayan bergabung di sini.</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3 text-center text-xs font-semibold text-muted-foreground">
          <div className="rounded-xl bg-white/60 p-3 backdrop-blur">
            <BadgeCheck className="mx-auto mb-1 h-5 w-5 text-accent" /> UMKM Terverifikasi
          </div>
          <div className="rounded-xl bg-white/60 p-3 backdrop-blur">
            <Lock className="mx-auto mb-1 h-5 w-5 text-primary" /> Pembayaran Aman
          </div>
          <div className="rounded-xl bg-white/60 p-3 backdrop-blur">
            <Truck className="mx-auto mb-1 h-5 w-5 text-secondary" /> Kirim ke Seluruh Indonesia
          </div>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex flex-col items-center justify-center bg-background px-4 py-12 sm:px-8">
        <Logo className="mb-10 lg:hidden" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="w-full max-w-md"
        >
          <h1 className="font-heading text-3xl font-extrabold tracking-tight">{title}</h1>
          {subtitle && <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>}
          <div className="mt-8">{children}</div>
        </motion.div>
      </div>
    </div>
  );
}

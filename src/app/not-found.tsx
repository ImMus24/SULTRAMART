"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home, PackageSearch, ArrowLeft, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-x flex min-h-[60vh] flex-col items-center justify-center gap-6 py-20 text-center">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      >
        <span className="flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-primary/15 to-accent/15 shadow-lift">
          <PackageSearch className="h-12 w-12 text-primary" aria-hidden />
        </span>
      </motion.div>
      <div className="space-y-2">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">404 — Tidak Ditemukan</p>
        <h1 className="font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
          Halaman Tidak Ditemukan
        </h1>
        <p className="mx-auto max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
          Halaman yang kamu cari tidak ada atau telah dipindahkan. Jangan khawatir, produk UMKM terbaik
          Sulawesi Tenggara masih menantimu!
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <Button size="lg" asChild>
          <Link href="/">
            <Home className="h-4 w-4" /> Beranda
          </Link>
        </Button>
        <Button size="lg" variant="outline-primary" asChild>
          <Link href="/produk">
            <ShoppingBag className="h-4 w-4" /> Jelajahi Produk
          </Link>
        </Button>
      </div>
      <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline">
        <ArrowLeft className="h-4 w-4" /> Kembali
      </Link>
    </div>
  );
}

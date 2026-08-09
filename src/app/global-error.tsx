"use client";

import { motion } from "framer-motion";
import { RotateCcw, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="id">
      <body className="flex min-h-screen items-center justify-center bg-background p-6 font-sans text-foreground antialiased">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex max-w-md flex-col items-center gap-4 rounded-3xl border border-border bg-card p-10 text-center shadow-lift"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-destructive/10 text-3xl" aria-hidden>
            ⚠️
          </span>
          <h1 className="font-heading text-2xl font-extrabold">Terjadi Kesalahan</h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Maaf, terjadi kendala tak terduga. Silakan muat ulang halaman.
          </p>
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => {
                window.location.href = "/";
              }}
            >
              <Home className="h-4 w-4" /> Beranda
            </Button>
            <Button onClick={reset}>
              <RotateCcw className="h-4 w-4" /> Coba Lagi
            </Button>
          </div>
        </motion.div>
      </body>
    </html>
  );
}

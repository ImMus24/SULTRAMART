"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function subscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Masukkan email yang valid");
      return;
    }
    setSubscribed(true);
    toast.success("Berhasil berlangganan! 🎉");
  }

  return (
    <section className="container-x py-16" aria-label="Berlangganan newsletter">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-sky-600 to-accent p-8 shadow-lift sm:p-12"
      >
        <div aria-hidden className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-secondary/20 blur-3xl" />

        <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-5 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur-sm">
            <Mail className="h-7 w-7" />
          </span>
          <h2 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Dapatkan Penawaran & Promo Terbaik
          </h2>
          <p className="max-w-lg text-sm leading-relaxed text-white/85 sm:text-base">
            Berlangganan newsletter kami untuk menerima produk baru, flash sale, dan cerita inspiratif UMKM Sulawesi Tenggara langsung di inbox-mu.
          </p>

          {subscribed ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center gap-3 rounded-2xl bg-white/15 px-6 py-4 text-white backdrop-blur-sm"
            >
              <CheckCircle2 className="h-6 w-6 text-secondary" />
              <p className="font-bold">Terima kasih! Kamu sudah berlangganan.</p>
            </motion.div>
          ) : (
            <form onSubmit={subscribe} className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
              <label htmlFor="newsletter-email" className="sr-only">
                Email
              </label>
              <Input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Masukkan email kamu"
                className="h-12 flex-1 border-0 bg-white/95 shadow-lift placeholder:text-muted-foreground focus-visible:ring-white"
                autoComplete="email"
              />
              <Button type="submit" size="lg" variant="gradient-gold" className="h-12 shrink-0">
                Berlangganan <Send className="h-4 w-4" />
              </Button>
            </form>
          )}
          <p className="text-xs text-white/70">Tanpa spam. Berhenti kapan saja.</p>
        </div>
      </motion.div>
    </section>
  );
}

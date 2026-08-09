"use client";

import { motion } from "framer-motion";
import { ShieldCheck, BadgeCheck, Lock, Truck } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "Produk Lokal Autentik",
    desc: "Setiap produk bersumber langsung dari UMKM Sulawesi Tenggara — asli, bukan tiruan.",
    color: "from-primary to-sky-500",
  },
  {
    icon: BadgeCheck,
    title: "UMKM Terverifikasi",
    desc: "Toko dan produk diverifikasi tim kami untuk menjaga kualitas dan kepercayaan.",
    color: "from-accent to-emerald-600",
  },
  {
    icon: Lock,
    title: "Pembayaran Aman",
    desc: "QRIS, Virtual Account, dan e-wallet dengan proteksi transaksi berlapis.",
    color: "from-secondary to-amber-500",
  },
  {
    icon: Truck,
    title: "Pengiriman Cepat",
    desc: "Jaringan logistik ke seluruh Indonesia dengan gratis ongkir pilihan.",
    color: "from-violet-500 to-purple-600",
  },
];

export function WhyUsSection() {
  return (
    <section className="bg-hero-mesh py-16" aria-label="Kenapa memilih SultraMart">
      <div className="container-x">
        <SectionHeading
          eyebrow="Kenapa SultraMart?"
          title="Belanja dengan Tenang, Bangga Produk Lokal"
          description="Kami hadir untuk memberdayakan UMKM dan menghadirkan pengalaman belanja terbaik."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-soft transition-shadow hover:shadow-lift"
            >
              <div aria-hidden className={`absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${f.color} opacity-10 blur-2xl transition-opacity group-hover:opacity-20`} />
              <span className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${f.color} text-white shadow-glow`}>
                <f.icon className="h-7 w-7" />
              </span>
              <h3 className="mt-4 font-heading text-lg font-bold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

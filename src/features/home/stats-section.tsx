"use client";

import { motion } from "framer-motion";
import { Store, Package, MapPin, ShoppingBag, TrendingUp, type LucideIcon } from "lucide-react";
import { STATS } from "@/lib/seo";

const ICONS: LucideIcon[] = [Store, Package, MapPin, ShoppingBag, TrendingUp];

export function StatsSection() {
  return (
    <section className="container-x relative -mt-8 z-10" aria-label="Statistik platform">
      <div className="grid grid-cols-2 gap-4 rounded-2xl border border-border bg-card p-6 shadow-lift sm:grid-cols-3 lg:grid-cols-5">
        {STATS.map((stat, i) => {
          const Icon = ICONS[i % ICONS.length];
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="flex flex-col items-center gap-2 rounded-xl bg-muted/40 p-4 text-center"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-accent/15 text-primary">
                <Icon className="h-5 w-5" />
              </span>
              <p className="font-heading text-2xl font-extrabold tracking-tight sm:text-3xl">
                {stat.value.toLocaleString("id-ID")}
                <span className="text-gradient-gold">{stat.suffix}</span>
              </p>
              <p className="text-xs font-semibold text-muted-foreground sm:text-sm">{stat.label}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

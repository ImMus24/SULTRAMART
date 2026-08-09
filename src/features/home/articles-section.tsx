"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { useArticles } from "@/features/products/hooks";
import { PlaceholderArt } from "@/components/shared/placeholder-art";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDateShort } from "@/lib/format";

export function ArticlesSection() {
  const { data: articles, isLoading } = useArticles();

  return (
    <section className="container-x py-16" aria-label="Artikel terbaru">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          align="left"
          eyebrow="Artikel & Berita"
          title="Cerita di Balik UMKM Sultra"
          description="Inspirasi budaya, kuliner, dan kisah sukses pelaku usaha Sulawesi Tenggara."
          className="mb-0"
        />
        <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <Link
            href="/artikel"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-bold text-foreground shadow-soft transition-colors hover:border-primary/40 hover:text-primary"
          >
            Semua Artikel <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-80 rounded-2xl" />)
          : (articles ?? []).slice(0, 4).map((article, i) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
                whileHover={{ y: -6 }}
                className="group overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-lift"
              >
                <Link href={`/artikel/${article.slug}`} className="block">
                  <div className="relative h-44 overflow-hidden">
                    <PlaceholderArt category="article" variant="article" className="h-full w-full transition-transform duration-500 group-hover:scale-105" label={article.category} />
                    <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-foreground backdrop-blur">
                      {article.category}
                    </span>
                  </div>
                  <div className="flex flex-col gap-2 p-5">
                    <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" /> {formatDateShort(article.date)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {article.readMinutes} mnt baca
                      </span>
                    </div>
                    <h3 className="line-clamp-2 font-heading text-base font-bold leading-snug transition-colors group-hover:text-primary">
                      {article.title}
                    </h3>
                    <p className="line-clamp-2 text-sm text-muted-foreground">{article.excerpt}</p>
                    <p className="mt-1 text-xs font-semibold text-primary">{article.author}</p>
                  </div>
                </Link>
              </motion.article>
            ))}
      </div>
    </section>
  );
}

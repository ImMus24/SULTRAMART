import type { MetadataRoute } from "next";
import { MOCK_ALL } from "@/lib/mock/data";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL;
  const now = new Date();

  const staticRoutes = [
    { path: "", priority: 1 },
    { path: "/produk", priority: 0.9 },
    { path: "/kategori", priority: 0.7 },
    { path: "/artikel", priority: 0.7 },
    { path: "/umkm", priority: 0.7 },
    { path: "/tentang", priority: 0.5 },
    { path: "/promo", priority: 0.5 },
    { path: "/masuk", priority: 0.3 },
    { path: "/daftar", priority: 0.3 },
  ].map((r) => ({
    url: `${base}${r.path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: r.priority,
  }));

  const productRoutes = MOCK_ALL.products.slice(0, 20).map((p) => ({
    url: `${base}/produk/${p.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const articleRoutes = MOCK_ALL.articles.map((a) => ({
    url: `${base}/artikel/${a.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const storeRoutes = MOCK_ALL.stores.slice(0, 12).map((s) => ({
    url: `${base}/umkm/${s.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...productRoutes, ...articleRoutes, ...storeRoutes];
}

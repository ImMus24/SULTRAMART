import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SultraMart — Marketplace UMKM Sulawesi Tenggara",
    short_name: "SultraMart",
    description: "Belanja Produk Lokal, Majukan UMKM Sulawesi Tenggara.",
    start_url: "/",
    display: "standalone",
    background_color: "#F8FAFC",
    theme_color: "#0B5ED7",
    icons: [
      { src: "/images/og-image.png", sizes: "any", type: "image/png" },
    ],
    categories: ["shopping", "business", "lifestyle"],
  };
}

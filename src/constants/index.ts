import type { Metadata, Viewport } from "next";
import type { Category, Region, PaymentMethod } from "@/types";

export const SITE_NAME = "SultraMart";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sultramart.example.com";
export const SITE_DESCRIPTION =
  "Belanja Produk Lokal, Majukan UMKM Sulawesi Tenggara. Marketplace digital produk UMKM autentik dari Sulawesi Tenggara.";
export const SITE_TAGLINE = "Belanja Produk Lokal, Majukan UMKM Sulawesi Tenggara.";

export const BRAND = {
  primary: "#0B5ED7",
  secondary: "#FFC107",
  accent: "#22C55E",
  background: "#F8FAFC",
};

export function buildMetadata(overrides?: Metadata): Metadata {
  const title = overrides?.title?.toString() ?? SITE_NAME;
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: `${SITE_NAME} — ${SITE_TAGLINE}`,
      template: `%s | ${SITE_NAME}`,
    },
    description: SITE_DESCRIPTION,
    applicationName: SITE_NAME,
    keywords: [
      "SultraMart",
      "marketplace Indonesia",
      "UMKM Sulawesi Tenggara",
      "produk lokal",
      "belanja online",
      "tenun",
      "kopi",
      "oleh-oleh kendari",
      "produk UMKM",
    ],
    openGraph: {
      title,
      description: SITE_DESCRIPTION,
      url: SITE_URL,
      siteName: SITE_NAME,
      locale: "id_ID",
      type: "website",
      images: [{ url: "/images/og-image.png", width: 1200, height: 630, alt: SITE_TAGLINE }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: SITE_DESCRIPTION,
      images: ["/images/og-image.png"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
    ...overrides,
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0B5ED7" },
    { media: "(prefers-color-scheme: dark)", color: "#0B1220" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const NAV_LINKS = [
  { href: "/promo", label: "Promo" },
  { href: "/umkm", label: "UMKM" },
  { href: "/artikel", label: "Artikel" },
  { href: "/tentang", label: "Tentang" },
] as const;

export const SORT_OPTIONS = [
  { value: "popular", label: "Terpopuler" },
  { value: "newest", label: "Terbaru" },
  { value: "price_asc", label: "Harga Termurah" },
  { value: "price_desc", label: "Harga Termahal" },
  { value: "rating", label: "Rating Tertinggi" },
] as const;

export const RATING_FILTERS = [4.5, 4, 3] as const;

export const PRICE_RANGES = [
  { label: "Di bawah Rp 50.000", min: 0, max: 50_000 },
  { label: "Rp 50.000 – Rp 100.000", min: 50_000, max: 100_000 },
  { label: "Rp 100.000 – Rp 250.000", min: 100_000, max: 250_000 },
  { label: "Rp 250.000 – Rp 500.000", min: 250_000, max: 500_000 },
  { label: "Di atas Rp 500.000", min: 500_000, max: Infinity },
] as const;

export const STATS = [
  { label: "UMKM Terdaftar", value: 3500, suffix: "+" },
  { label: "Produk UMKM", value: 25000, suffix: "+" },
  { label: "Kabupaten/Kota", value: 17, suffix: "" },
  { label: "Pembeli Aktif", value: 150000, suffix: "+" },
  { label: "Transaksi Sukses", value: 500000, suffix: "+" },
] as const;

export const FOOTER_LINKS = {
  marketplace: [
    { label: "Semua Produk", href: "/produk" },
    { label: "Flash Sale", href: "/flash-sale" },
    { label: "UMKM Unggulan", href: "/umkm" },
    { label: "Artikel", href: "/artikel" },
    { label: "Kategori", href: "/kategori" },
  ],
  umkm: [
    { label: "Daftar Jadi UMKM", href: "/umkm/daftar" },
    { label: "Pusat Edukasi", href: "/edukasi" },
    { label: "Program Bina UMKM", href: "/umkm/program" },
    { label: "Komunitas", href: "/umkm/komunitas" },
  ],
  help: [
    { label: "Pusat Bantuan", href: "/bantuan" },
    { label: "Cara Berbelanja", href: "/bantuan/berbelanja" },
    { label: "Metode Pembayaran", href: "/bantuan/pembayaran" },
    { label: "Lacak Pesanan", href: "/bantuan/lacak" },
    { label: "Hubungi Kami", href: "/kontak" },
  ],
  policies: [
    { label: "Kebijakan Privasi", href: "/kebijakan-privasi" },
    { label: "Syarat & Ketentuan", href: "/syarat-ketentuan" },
    { label: "Kebijakan Pengembalian", href: "/kebijakan-pengembalian" },
    { label: "Kebijakan Keamanan", href: "/kebijakan-keamanan" },
  ],
} as const;

export const SOCIAL_LINKS = [
  { name: "Facebook", href: "#", icon: "facebook" },
  { name: "Instagram", href: "#", icon: "instagram" },
  { name: "Twitter", href: "#", icon: "twitter" },
  { name: "YouTube", href: "#", icon: "youtube" },
] as const;

export const STORE_STATUS = {
  pending: "Menunggu Verifikasi",
  verified: "Terverifikasi",
  rejected: "Ditolak",
  suspended: "Ditangguhkan",
} as const;

export const DEFAULT_CATEGORIES: Category[] = [
  { id: "kuliner", name: "Kuliner", slug: "kuliner", icon: "🍜", color: "#FF6B35", productCount: 6400, image: "/images/categories/kuliner.jpg" },
  { id: "fashion", name: "Fashion", slug: "fashion", icon: "👕", color: "#0B5ED7", productCount: 5200, image: "/images/categories/fashion.jpg" },
  { id: "kerajinan", name: "Kerajinan", slug: "kerajinan", icon: "🧺", color: "#8B5CF6", productCount: 3800, image: "/images/categories/kerajinan.jpg" },
  { id: "perikanan", name: "Perikanan", slug: "perikanan", icon: "🐟", color: "#0EA5E9", productCount: 2900, image: "/images/categories/perikanan.jpg" },
  { id: "pertanian", name: "Pertanian", slug: "pertanian", icon: "🌾", color: "#22C55E", productCount: 3100, image: "/images/categories/pertanian.jpg" },
  { id: "kecantikan", name: "Kecantikan", slug: "kecantikan", icon: "💄", color: "#EC4899", productCount: 1800, image: "/images/categories/kecantikan.jpg" },
  { id: "dekorasi", name: "Dekorasi", slug: "dekorasi", icon: "🏡", color: "#F59E0B", productCount: 1200, image: "/images/categories/dekorasi.jpg" },
  { id: "oleh-oleh", name: "Oleh-Oleh", slug: "oleh-oleh", icon: "🎁", color: "#EF4444", productCount: 2600, image: "/images/categories/oleh-oleh.jpg" },
];

export const DEFAULT_REGIONS = [
  { id: "baubau", name: "Baubau", slug: "baubau", umkmCount: 480, productCount: 3600, image: "/images/regions/baubau.jpg", popularProducts: ["Tenun kain", "Kue cucur", "Abon ikan"] },
  { id: "kendari", name: "Kendari", slug: "kendari", umkmCount: 620, productCount: 4800, image: "/images/regions/kendari.jpg", popularProducts: ["Ikan asap", "Sari laut", "Kerajinan rotan"] },
  { id: "buton", name: "Buton", slug: "buton", umkmCount: 390, productCount: 2900, image: "/images/regions/buton.jpg", popularProducts: ["Aspal", "Gula aren", "Kain tenun"] },
  { id: "wakatobi", name: "Wakatobi", slug: "wakatobi", umkmCount: 210, productCount: 1500, image: "/images/regions/wakatobi.jpg", popularProducts: ["Rumput laut", "Ikan segar", "Kerajinan mutiara"] },
  { id: "kolaka", name: "Kolaka", slug: "kolaka", umkmCount: 340, productCount: 2400, image: "/images/regions/kolaka.jpg", popularProducts: ["Nikel olahan", "Kakao", "Madu hutan"] },
  { id: "muna", name: "Muna", slug: "muna", umkmCount: 280, productCount: 2000, image: "/images/regions/muna.jpg", popularProducts: ["Gula aren", "Jagung", "Keripik singkong"] },
  { id: "bombana", name: "Bombana", slug: "bombana", umkmCount: 230, productCount: 1600, image: "/images/regions/bombana.jpg", popularProducts: ["Cengkih", "Kelapa", "Ikan teri"] },
  { id: "konawe", name: "Konawe", slug: "konawe", umkmCount: 450, productCount: 3200, image: "/images/regions/konawe.jpg", popularProducts: ["Kopi", "Cokelat", "Ubi"] },
];

export const DEFAULT_PAYMENT_METHODS: PaymentMethod[] = [
  { id: "qris", name: "QRIS", label: "QRIS (Scan sekali, bayar semua)", type: "qris", icon: "/images/payments/qris.svg" },
  { id: "va-bca", name: "BCA Virtual Account", label: "VA Bank BCA", type: "va", icon: "/images/payments/bca.svg" },
  { id: "va-mandiri", name: "Mandiri Virtual Account", label: "VA Bank Mandiri", type: "va", icon: "/images/payments/mandiri.svg" },
  { id: "va-bni", name: "BNI Virtual Account", label: "VA Bank BNI", type: "va", icon: "/images/payments/bni.svg" },
  { id: "gopay", name: "GoPay", label: "E-wallet GoPay", type: "ewallet", icon: "/images/payments/gopay.svg" },
  { id: "ovo", name: "OVO", label: "E-wallet OVO", type: "ewallet", icon: "/images/payments/ovo.svg" },
  { id: "dana", name: "DANA", label: "E-wallet DANA", type: "ewallet", icon: "/images/payments/dana.svg" },
  { id: "cod", name: "COD", label: "Bayar di Tempat", type: "cod", icon: "/images/payments/cod.svg" },
];

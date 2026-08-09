"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Users,
  Store,
  Package,
  ListTree,
  ShoppingBag,
  CreditCard,
  FileBarChart,
  Newspaper,
  Image,
  Megaphone,
  Settings,
  ShieldCheck,
  LogOut,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/shared/logo";
import { Button } from "@/components/ui/button";
import { useUserStore } from "@/store";

export const ADMIN_NAV = [
  { href: "/admin", label: "Ringkasan", icon: LayoutDashboard },
  { href: "/admin/analitik", label: "Analitik", icon: FileBarChart },
  { href: "/admin/pengguna", label: "Pengguna", icon: Users },
  { href: "/admin/umkm", label: "UMKM", icon: Store },
  { href: "/admin/produk", label: "Produk", icon: Package },
  { href: "/admin/kategori", label: "Kategori", icon: ListTree },
  { href: "/admin/pesanan", label: "Pesanan", icon: ShoppingBag },
  { href: "/admin/pembayaran", label: "Pembayaran", icon: CreditCard },
  { href: "/admin/laporan", label: "Laporan", icon: FileBarChart },
  { href: "/admin/artikel", label: "Artikel", icon: Newspaper },
  { href: "/admin/banner", label: "Banner", icon: Image },
  { href: "/admin/promosi", label: "Promosi", icon: Megaphone },
  { href: "/admin/pengaturan", label: "Pengaturan", icon: Settings },
] as const;

export function AdminDashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const user = useUserStore((s) => s.user);
  const logout = useUserStore((s) => s.logout);

  return (
    <div className="flex min-h-screen bg-muted/30">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-border bg-card lg:flex">
        <div className="flex h-16 items-center border-b border-border px-5">
          <Logo />
        </div>
        <div className="flex items-center gap-2 border-b border-border bg-primary/5 px-5 py-3">
          <ShieldCheck className="h-4 w-4 text-primary" />
          <p className="text-xs font-bold text-primary">Kontrol Admin</p>
        </div>
        <nav className="flex-1 space-y-0.5 overflow-y-auto p-3" aria-label="Menu admin">
          {ADMIN_NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors",
                  active ? "bg-primary text-primary-foreground shadow-glow" : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-border p-3">
          <div className="flex items-center gap-3 rounded-xl bg-muted/50 p-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-sm font-bold text-white">
              {user?.name?.slice(0, 1).toUpperCase() ?? "A"}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold">{user?.name ?? "Admin"}</p>
              <p className="truncate text-xs text-muted-foreground">Administrator</p>
            </div>
          </div>
          <button onClick={logout} className="mt-2 flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-destructive transition-colors hover:bg-destructive/10">
            <LogOut className="h-4 w-4" /> Keluar
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-border bg-background/80 px-4 backdrop-blur-xl sm:px-6">
          <div className="flex items-center gap-3">
            <Logo variant="icon" className="lg:hidden" />
            <div>
              <p className="font-heading text-sm font-bold sm:text-base">Dasbor Admin</p>
              <p className="hidden text-xs text-muted-foreground sm:block">Pantau kesehatan platform</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-bold text-accent sm:flex">
              ● Sistem Operasional
            </span>
            <Button variant="outline" size="sm" asChild>
              <Link href="/">Kembali ke Toko</Link>
            </Button>
          </div>
        </header>

        {/* Mobile nav */}
        <div className="flex gap-1.5 overflow-x-auto border-b border-border bg-card px-4 py-2 scrollbar-none lg:hidden">
          {ADMIN_NAV.slice(0, 8).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors",
                pathname === item.href ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
              )}
            >
              <item.icon className="h-3.5 w-3.5" /> {item.label}
            </Link>
          ))}
        </div>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}

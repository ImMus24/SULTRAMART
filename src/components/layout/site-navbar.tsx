"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Search, ShoppingCart, Heart, Bell, User, ChevronDown, X, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "@/components/shared/logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { useCartStore, useWishlistStore, useSearchStore, useUserStore } from "@/store";
import { NAV_LINKS, DEFAULT_CATEGORIES } from "@/lib/seo";

export function SiteNavbar() {
  const cartCount = useCartStore((s) => s.items.reduce((a, i) => a + i.qty, 0));
  const wishlistCount = useWishlistStore((s) => s.ids.length);
  const { isAuthenticated, user } = useUserStore();
  const openSearch = useSearchStore((s) => s.openSearch);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-xl">
      {/* Top utility bar */}
      <div className="hidden border-b border-border/50 bg-primary/5 lg:block">
        <div className="container-x flex h-9 items-center justify-between text-xs text-muted-foreground">
          <p className="font-medium">
            🌴 Belanja Produk Lokal, Majukan UMKM Sulawesi Tenggara.
          </p>
          <nav aria-label="Link bantuan" className="flex items-center gap-5">
            <Link href="/bantuan" className="hover:text-primary">Pusat Bantuan</Link>
            <Link href="/umkm/daftar" className="hover:text-primary">Daftar Jadi UMKM</Link>
            <Link href="/bantuan/lacak" className="hover:text-primary">Lacak Pesanan</Link>
          </nav>
        </div>
      </div>

      {/* Main bar */}
      <div className="container-x flex h-[4.5rem] items-center gap-3 lg:gap-5">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label="Buka menu"
          onClick={() => setMobileOpen(true)}
        >
          <Menu className="h-5 w-5" />
        </Button>

        <Logo />

        {/* Desktop nav links */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi utama">
          {/* Categories dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="gap-1.5 font-semibold">
                Kategori <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="grid w-72 grid-cols-2 gap-1 p-2">
              {DEFAULT_CATEGORIES.map((cat) => (
                <DropdownMenuItem key={cat.id} asChild>
                  <Link href={`/produk?kategori=${cat.slug}`} className="gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg text-base" style={{ backgroundColor: `${cat.color}1A` }}>
                      {cat.icon}
                    </span>
                    {cat.name}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="rounded-lg px-3 py-2 text-sm font-semibold text-foreground/85 transition-colors hover:bg-muted hover:text-primary">
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Search trigger (opens search dialog) */}
        <button
          onClick={openSearch}
          className="mx-1 hidden h-11 flex-1 items-center gap-3 rounded-xl border border-input bg-muted/40 px-4 text-sm text-muted-foreground transition-colors hover:border-primary/40 md:flex lg:max-w-md"
          aria-label="Cari produk"
        >
          <Search className="h-4 w-4" />
          <span className="flex-1 text-left">Cari produk UMKM, tenun, kopi...</span>
          <kbd className="rounded-md border border-border bg-card px-1.5 py-0.5 text-[10px] font-semibold text-muted-foreground">⌘K</kbd>
        </button>

        {/* Right actions */}
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="md:hidden" aria-label="Cari" onClick={openSearch}>
            <Search className="h-5 w-5" />
          </Button>

          <ThemeToggle />

          {/* Wishlist */}
          <Button variant="ghost" size="icon" asChild aria-label={`Wishlist (${wishlistCount})`}>
            <Link href="/wishlist" className="relative">
              <Heart className="h-5 w-5" />
              {wishlistCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-secondary px-1 text-[10px] font-bold text-amber-950">
                  {wishlistCount}
                </span>
              )}
            </Link>
          </Button>

          {/* Cart */}
          <Button variant="ghost" size="icon" asChild className="relative" aria-label={`Keranjang, ${cartCount} item`}>
            <Link href="/keranjang">
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
                  {cartCount}
                </span>
              )}
            </Link>
          </Button>

          {/* User */}
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full" aria-label="Menu akun">
                  <AvatarMini name={user.name} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel className="font-normal">
                  <p className="font-bold text-foreground">{user.name}</p>
                  <p className="truncate text-xs font-medium normal-case">{user.email}</p>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild><Link href="/dashboard">Dasbor</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link href="/pesanan">Pesanan Saya</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link href="/wishlist">Wishlist</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link href="/profil">Profil</Link></DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive focus:text-destructive" onClick={() => useUserStore.getState().logout()}>
                  Keluar
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="hidden items-center gap-2 md:flex">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/masuk">Masuk</Link>
              </Button>
              <Button size="sm" asChild>
                <Link href="/daftar">Daftar</Link>
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-black/50 lg:hidden"
              aria-hidden
            />
            <motion.aside
              key="drawer"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.28 }}
              className="fixed inset-y-0 left-0 z-50 flex w-[86%] max-w-sm flex-col bg-background shadow-2xl lg:hidden"
              role="dialog"
              aria-label="Menu navigasi"
            >
              <div className="flex items-center justify-between border-b border-border p-4">
                <Logo />
                <Button variant="ghost" size="icon" aria-label="Tutup menu" onClick={() => setMobileOpen(false)}>
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <nav className="flex-1 space-y-1 overflow-y-auto p-4">
                <MobileLink href="/produk" label="Semua Produk" />
                {DEFAULT_CATEGORIES.slice(0, 6).map((cat) => (
                  <MobileLink key={cat.id} href={`/produk?kategori=${cat.slug}`} label={`${cat.icon} ${cat.name}`} />
                ))}
                {NAV_LINKS.map((l) => (
                  <MobileLink key={l.href} href={l.href} label={l.label} />
                ))}
              </nav>
              <div className="border-t border-border p-4">
                {user ? (
                  <Button fullWidth onClick={() => useUserStore.getState().logout()}>Keluar</Button>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline" asChild><Link href="/masuk">Masuk</Link></Button>
                    <Button asChild><Link href="/daftar">Daftar</Link></Button>
                  </div>
                )}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

function MobileLink({ href, label, onClick, className }: { href: string; label: string; onClick?: () => void; className?: string }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "block rounded-xl px-4 py-3 text-[15px] font-semibold text-foreground/85 transition-colors hover:bg-muted hover:text-primary",
        className,
      )}
    >
      {label}
    </Link>
  );
}

function AvatarMini({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-xs font-bold text-white">
      {initials}
    </span>
  );
}

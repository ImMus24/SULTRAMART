import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck, BadgeCheck } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { FOOTER_LINKS } from "@/lib/seo";

function SocialIcon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden>
      <path d={d} />
    </svg>
  );
}

const socialIcons: { name: string; href: string; path: string }[] = [
  { name: "Facebook", href: "#", path: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" },
  { name: "Instagram", href: "#", path: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm10 2H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm-1 4.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zM12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" },
  { name: "Twitter", href: "#", path: "M23 5.13a9.6 9.6 0 0 1-2.76 2.26c.05.31.05.62.05.94 0 9.6-7.3 20.67-20.67 20.67a20.6 20.6 0 0 1-11.4-3.34 13.6 13.6 0 0 0 10.1-2.83 6.8 6.8 0 0 1-6.36-4.71 6.8 6.8 0 0 0 3.06-.1 6.78 6.78 0 0 1-5.44-6.65v-.08a6.85 6.85 0 0 0 3.08.85 6.78 6.78 0 0 1-2.1-9.05 19.24 19.24 0 0 0 13.96 7.08 6.78 6.78 0 0 1 11.56-6.18 13.56 13.56 0 0 0 4.3-1.64z" },
  { name: "YouTube", href: "#", path: "M23.5 6.2a3.05 3.05 0 0 0-2.15-2.17C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.35.48A3.05 3.05 0 0 0 .5 6.2 32 32 0 0 0 0 12a32 32 0 0 0 .5 5.8 3.05 3.05 0 0 0 2.15 2.17c1.85.48 9.35.48 9.35.48s7.5 0 9.35-.48a3.05 3.05 0 0 0 2.15-2.17A32 32 0 0 0 24 12a32 32 0 0 0-.5-5.8zM9.6 15.6V8.4L15.82 12z" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      {/* Trust strip */}
      <div className="container-x grid grid-cols-2 gap-4 border-b border-border py-8 md:grid-cols-4">
        {[
          { icon: ShieldCheck, title: "Pembayaran Aman", desc: "QRIS, VA, E-wallet" },
          { icon: BadgeCheck, title: "UMKM Terverifikasi", desc: "100% autentik" },
          { icon: MapPin, title: "Kirim ke Seluruh Indonesia", desc: "17 kab/kota Sultra" },
          { icon: Mail, title: "Dukungan 24/7", desc: "CS siap membantu" },
        ].map((item) => (
          <div key={item.title} className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <item.icon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-bold">{item.title}</p>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Link columns */}
      <div className="container-x grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Marketplace digital yang menghubungkan pengrajin, petani, nelayan, dan pelaku UMKM
            Sulawesi Tenggara dengan pembeli di seluruh Indonesia. 🌴
          </p>
          <div className="mt-5 space-y-2 text-sm text-muted-foreground">
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" /> Kendari, Sulawesi Tenggara
            </p>
            <p className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-primary" /> halo@sultramart.id
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-primary" /> (0401) 123-4567
            </p>
          </div>
          <div className="mt-5 flex gap-2">
            {socialIcons.map((social) => (
              <Link
                key={social.name}
                href={social.href}
                aria-label={social.name}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
              >
                <SocialIcon d={social.path} />
              </Link>
            ))}
          </div>
        </div>

        {[
          { title: "Marketplace", links: FOOTER_LINKS.marketplace },
          { title: "UMKM", links: FOOTER_LINKS.umkm },
          { title: "Pusat Bantuan", links: FOOTER_LINKS.help },
          { title: "Kebijakan", links: FOOTER_LINKS.policies },
        ].map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h3 className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-foreground">
              {col.title}
            </h3>
            <ul className="space-y-3">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-muted-foreground transition-colors hover:text-primary">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} SultraMart. Seluruh hak cipta dilindungi.</p>
          <p className="flex items-center gap-1.5">
            Dibuat dengan <span aria-hidden>💙</span> untuk UMKM Sulawesi Tenggara
          </p>
        </div>
      </div>
    </footer>
  );
}

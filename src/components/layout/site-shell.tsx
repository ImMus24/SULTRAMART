import Link from "next/link";
import { Logo } from "@/components/shared/logo";
import { SiteNavbar } from "@/components/layout/site-navbar";
import { SiteFooter } from "@/components/layout/site-footer";

/**
 * Renders the marketing chrome (navbar + footer) around page content.
 * Marketing pages use this shell; dashboard routes provide their own.
 */
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteNavbar />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}

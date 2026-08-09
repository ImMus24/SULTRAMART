import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import "./globals.css";
import { QueryProvider } from "@/lib/query-client";
import { MockBootstrap } from "@/components/shared/mock-bootstrap";
import { SiteShell } from "@/components/layout/site-shell";
import { buildMetadata, viewport as baseViewport } from "@/lib/seo";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = buildMetadata();
export const viewport: Viewport = { ...baseViewport };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning className={`${inter.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <QueryProvider>
            <MockBootstrap />
            <SiteShell>{children}</SiteShell>
            <Toaster position="top-right" richColors closeButton toastOptions={{ className: "rounded-xl font-sans" }} />
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

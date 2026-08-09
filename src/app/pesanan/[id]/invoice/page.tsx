import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { InvoicePage } from "@/features/orders/invoice-page";

export const metadata: Metadata = buildMetadata({
  title: "Invoice",
  description: "Invoice resmi pesanan SultraMart.",
  robots: { index: false, follow: false },
});

export default function InvoiceRoute() {
  return <InvoicePage />;
}

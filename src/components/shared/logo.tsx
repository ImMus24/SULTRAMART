import Link from "next/link";
import { cn } from "@/lib/utils";
import { SITE_NAME } from "@/lib/seo";

/**
 * SultraMart brand logo — a gradient mark + wordmark.
 * `variant="icon"` renders only the mark.
 */
export function Logo({
  className,
  variant = "full",
  href = "/",
}: {
  className?: string;
  variant?: "full" | "icon";
  href?: string;
}) {
  const mark = (
    <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-primary via-sky-600 to-accent shadow-glow">
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-white" aria-hidden>
        <path
          d="M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8 8h8M8 12h6"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="15" cy="15" r="2.2" fill="#FFC107" />
      </svg>
    </span>
  );

  if (variant === "icon") {
    return (
      <Link href={href} className={cn("inline-flex shrink-0 items-center", className)} aria-label={SITE_NAME}>
        {mark}
      </Link>
    );
  }

  return (
    <Link href={href} className={cn("group inline-flex shrink-0 items-center gap-2.5", className)} aria-label={SITE_NAME}>
      {mark}
      <span className="flex flex-col leading-none">
        <span className="font-heading text-xl font-extrabold tracking-tight text-foreground">
          Sultra<span className="text-gradient-gold">Mart</span>
        </span>
        <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          UMKM Sulawesi Tenggara
        </span>
      </span>
    </Link>
  );
}

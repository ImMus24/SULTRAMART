import { cn } from "@/lib/utils";

/** Emerald/orange/gold brand gradient placeholder for missing imagery. */
const GRADIENTS: Record<string, string> = {
  default: "from-primary via-sky-600 to-accent",
  product: "from-primary via-sky-500 to-accent",
  store: "from-primary via-indigo-500 to-accent",
  region: "from-accent via-emerald-500 to-primary",
  article: "from-secondary via-amber-500 to-primary",
  auth: "from-primary via-sky-600 to-accent",
  cart: "from-primary via-indigo-600 to-primary",
};

interface PlaceholderArtProps {
  category?: string;
  label?: string;
  className?: string;
  variant?: keyof typeof GRADIENTS;
}

/**
 * Premium SVG placeholder artwork — used whenever an image hasn't been
 * generated/uploaded yet. Renders a soft gradient with the brand palette
 * and a subtle pattern, keeping every surface visually consistent.
 */
export function PlaceholderArt({ category = "product", label, variant, className }: PlaceholderArtProps) {
  const grad = GRADIENTS[variant ?? category] ?? GRADIENTS.default;
  const seed = category.length ? category.charCodeAt(0) % 7 : 0;

  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br",
        grad,
        className,
      )}
      role="img"
      aria-label={label ?? category}
    >
      {/* soft radial highlights */}
      <div
        aria-hidden
        className="absolute -left-16 -top-16 h-48 w-48 rounded-full bg-white/20 blur-2xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-20 -right-16 h-56 w-56 rounded-full bg-black/10 blur-2xl"
      />
      {/* dot grid pattern */}
      <svg aria-hidden className="absolute inset-0 h-full w-full opacity-[0.14]" width="100%" height="100%">
        <defs>
          <pattern id={`dots-${seed}`} x="0" y="0" width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.5" fill="white" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#dots-${seed})`} />
      </svg>
      {label && (
        <span className="relative z-10 mx-6 text-center font-heading text-sm font-bold uppercase tracking-widest text-white/90 drop-shadow-md">
          {label}
        </span>
      )}
    </div>
  );
}

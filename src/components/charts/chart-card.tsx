import { cn } from "@/lib/utils";

export function ChartCard({
  title,
  subtitle,
  className,
  children,
  action,
}: {
  title: string;
  subtitle?: string;
  className?: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div className={cn("rounded-2xl border border-border bg-card p-6 shadow-soft", className)}>
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-heading text-base font-bold">{title}</h3>
          {subtitle && <p className="mt-0.5 text-sm text-muted-foreground">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}

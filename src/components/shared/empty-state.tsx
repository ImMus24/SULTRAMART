"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { PackageSearch } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  actionHref?: string;
  className?: string;
}

export function EmptyState({
  icon: Icon = PackageSearch,
  title,
  description,
  actionLabel,
  onAction,
  actionHref,
  className,
}: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={cn("flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-border bg-muted/30 px-6 py-16 text-center", className)}
      role="status"
    >
      <div className="relative">
        <div className="absolute inset-0 scale-150 rounded-full bg-primary/5 blur-xl" aria-hidden />
        <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/15 to-accent/15 shadow-soft">
          <Icon className="h-9 w-9 text-primary" aria-hidden />
        </div>
      </div>
      <div className="space-y-1">
        <h3 className="font-heading text-lg font-bold">{title}</h3>
        {description && <p className="mx-auto max-w-sm text-sm leading-relaxed text-muted-foreground">{description}</p>}
      </div>
      {actionLabel && (actionHref || onAction) && (
        <Button asChild={Boolean(actionHref)} onClick={onAction} variant="default" className="mt-2">
          {actionLabel}
        </Button>
      )}
    </motion.div>
  );
}

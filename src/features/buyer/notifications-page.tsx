"use client";

import { useEffect, useState } from "react";
import { Bell, CheckCheck, Package, Tag, Info, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";
import { useNotificationStore } from "@/store";
import { MOCK_ALL } from "@/lib/mock/data";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/empty-state";
import { formatRelativeTime } from "@/lib/format";
import { motion } from "framer-motion";

const ICON_MAP = {
  order: Package,
  promo: Tag,
  system: Info,
  chat: MessageSquare,
};

export function NotificationsPage() {
  const { items, hydrateItems, markAllRead, remove } = useNotificationStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    hydrateItems(MOCK_ALL.notifications);
    setMounted(true);
  }, [hydrateItems]);

  if (!mounted) return null;

  if (!items.length) {
    return <EmptyState icon={Bell} title="Tidak ada notifikasi" description="Notifikasi pesanan dan promo akan muncul di sini." />;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-extrabold tracking-tight">Notifikasi</h1>
          <p className="mt-1 text-sm text-muted-foreground">{useNotificationStore.getState().unreadCount} belum dibaca</p>
        </div>
        <Button variant="outline" size="sm" onClick={markAllRead}>
          <CheckCheck className="h-4 w-4" /> Tandai Semua Dibaca
        </Button>
      </div>

      <div className="space-y-2">
        {items.map((n, i) => {
          const Icon = ICON_MAP[n.type] ?? Info;
          return (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className={cn(
                "flex items-start gap-3 rounded-2xl border bg-card p-4 shadow-soft transition-colors",
                n.read ? "border-border" : "border-primary/25 bg-primary/[0.03]",
              )}
            >
              <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl", n.read ? "bg-muted text-muted-foreground" : "bg-primary/10 text-primary")}>
                <Icon className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className={cn("text-sm font-bold", !n.read && "text-primary")}>{n.title}</p>
                  <span className="shrink-0 text-xs text-muted-foreground">{formatRelativeTime(n.createdAt)}</span>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{n.content}</p>
              </div>
              <button onClick={() => remove(n.id)} aria-label="Hapus notifikasi" className="text-xs font-semibold text-muted-foreground transition-colors hover:text-destructive">
                Hapus
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

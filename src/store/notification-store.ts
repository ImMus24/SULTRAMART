"use client";

import { create } from "zustand";
import type { NotificationItem } from "@/types";

interface NotificationState {
  items: NotificationItem[];
  unreadCount: number;
  add: (item: NotificationItem) => void;
  markAllRead: () => void;
  remove: (id: string) => void;
  hydrateItems: (items: NotificationItem[]) => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
  items: [],
  unreadCount: 0,
  add: (item) =>
    set((state) => ({
      items: [item, ...state.items],
      unreadCount: state.unreadCount + (item.read ? 0 : 1),
    })),
  markAllRead: () =>
    set((state) => ({
      items: state.items.map((i) => ({ ...i, read: true })),
      unreadCount: 0,
    })),
  remove: (id) =>
    set((state) => {
      const target = state.items.find((i) => i.id === id);
      return {
        items: state.items.filter((i) => i.id !== id),
        unreadCount: state.unreadCount - (target && !target.read ? 1 : 0),
      };
    }),
  hydrateItems: (items) =>
    set({
      items,
      unreadCount: items.filter((i) => !i.read).length,
    }),
}));

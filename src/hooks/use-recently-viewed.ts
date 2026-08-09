"use client";

import { useMemo } from "react";
import type { Product } from "@/types";

const KEY = "sultramart-recently-viewed";

export function getRecentlyViewed(): string[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(window.localStorage.getItem(KEY) ?? "[]") as string[];
  } catch {
    return [];
  }
}

export function useRecentlyViewed(products: Product[]): Product[] {
  const ids = useMemo(() => getRecentlyViewed().slice(0, 8), []);
  return useMemo(() => {
    const map = new Map(products.map((p) => [p.id, p]));
    return ids.map((id) => map.get(id)).filter((p): p is Product => Boolean(p));
  }, [products, ids]);
}

export function trackRecentlyViewed(productId: string) {
  if (typeof window === "undefined") return;
  try {
    const current = getRecentlyViewed().filter((id) => id !== productId);
    window.localStorage.setItem(KEY, JSON.stringify([productId, ...current].slice(0, 12)));
  } catch {
    /* ignore quota */
  }
}

import { useQuery } from "@tanstack/react-query";
import type { Product, ProductQuery, Store, Category, Region } from "@/types";
import { mockDb, type ProductListResult } from "@/lib/mock/db";

/**
 * Feature hooks — the ONLY place components read product data.
 * Uses the mock database with realistic latency (swappable to a real
 * backend later by replacing the `mockDb` import with service calls).
 */

export function useProductList(query: ProductQuery = {}) {
  return useQuery<ProductListResult>({
    queryKey: ["products", query],
    queryFn: () => mockDb.listProducts(query),
    placeholderData: (prev) => prev,
  });
}

export function useProduct(id: string) {
  return useQuery<Product | undefined>({
    queryKey: ["product", id],
    queryFn: () => mockDb.getProduct(id),
    enabled: Boolean(id),
  });
}

export function useRelatedProducts(productId: string) {
  return useQuery({
    queryKey: ["related", productId],
    queryFn: () => mockDb.getRelated(productId),
    enabled: Boolean(productId),
  });
}

export function useFeaturedProducts() {
  return useQuery({ queryKey: ["featured"], queryFn: () => mockDb.getFeatured() });
}

export function useFlashSaleProducts() {
  return useQuery({ queryKey: ["flash-sale"], queryFn: () => mockDb.getFlashSale() });
}

export function usePopularProducts() {
  return useQuery({ queryKey: ["popular"], queryFn: () => mockDb.getPopular() });
}

export function useTrendingProducts() {
  return useQuery({ queryKey: ["trending"], queryFn: () => mockDb.getTrending() });
}

export function useCategories() {
  return useQuery({ queryKey: ["categories"], queryFn: () => mockDb.getCategories() });
}

export function useRegions() {
  return useQuery({ queryKey: ["regions"], queryFn: () => mockDb.getRegions() });
}

export function useStores() {
  return useQuery({ queryKey: ["stores"], queryFn: () => mockDb.getStores() });
}

export function useTopStores() {
  return useQuery({ queryKey: ["top-stores"], queryFn: () => mockDb.getTopStores() });
}

export function useStore(id: string) {
  return useQuery<Store | undefined>({
    queryKey: ["store", id],
    queryFn: () => mockDb.getStore(id),
    enabled: Boolean(id),
  });
}

export function useStoreProducts(id: string) {
  return useQuery({
    queryKey: ["store-products", id],
    queryFn: () => mockDb.getStoreProducts(id),
    enabled: Boolean(id),
  });
}

export function useArticles() {
  return useQuery({ queryKey: ["articles"], queryFn: () => mockDb.getArticles() });
}

export function useArticle(id: string) {
  return useQuery({
    queryKey: ["article", id],
    queryFn: () => mockDb.getArticle(id),
    enabled: Boolean(id),
  });
}

export type { Product, Category, Region };

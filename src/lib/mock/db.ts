import { MOCK_ALL } from "./data";
import type { Product, ProductQuery } from "@/types";

export const USE_MOCK = !process.env.NEXT_PUBLIC_API_URL;

const LATENCY_MIN = 220;
const LATENCY_MAX = 520;

function latency(): Promise<void> {
  const ms = LATENCY_MIN + Math.random() * (LATENCY_MAX - LATENCY_MIN);
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export interface ProductListResult {
  products: Product[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

function matches(query: ProductQuery = {}, product: Product): boolean {
  if (query.search) {
    const q = query.search.toLowerCase();
    const hay = `${product.name} ${product.tags?.join(" ") ?? ""} ${product.region} ${product.categoryId}`.toLowerCase();
    if (!hay.includes(q)) return false;
  }
  if (query.category && product.categoryId !== query.category) return false;
  if (query.region && product.region.toLowerCase() !== query.region.toLowerCase()) return false;
  if (query.minPrice !== undefined && product.price < query.minPrice) return false;
  if (query.maxPrice !== undefined && product.price > query.maxPrice) return false;
  if (query.minRating !== undefined && product.rating < query.minRating) return false;
  if (query.inStock && product.stock <= 0) return false;
  if (query.freeShipping && !product.freeShipping) return false;
  return true;
}

function sortProducts(products: Product[], sort?: ProductQuery["sort"]): Product[] {
  const arr = [...products];
  switch (sort) {
    case "price_asc":
      return arr.sort((a, b) => a.price - b.price);
    case "price_desc":
      return arr.sort((a, b) => b.price - a.price);
    case "rating":
      return arr.sort((a, b) => b.rating - a.rating);
    case "popular":
    default:
      return arr.sort((a, b) => b.soldCount - a.soldCount);
  }
}

export const mockDb = {
  async listProducts(query: ProductQuery = {}): Promise<ProductListResult> {
    await latency();
    const filtered = MOCK_ALL.products.filter((p) => matches(query, p));
    const sorted = sortProducts(filtered, query.sort ?? "popular");
    const page = query.page ?? 1;
    const pageSize = query.pageSize ?? 12;
    const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
    return {
      products: sorted.slice((page - 1) * pageSize, page * pageSize),
      total: sorted.length,
      page,
      pageSize,
      totalPages,
    };
  },

  async getProduct(id: string): Promise<Product | undefined> {
    await latency();
    return MOCK_ALL.products.find((p) => p.id === id || p.slug === id);
  },

  async getRelated(productId: string): Promise<Product[]> {
    await latency();
    const product = MOCK_ALL.products.find((p) => p.id === productId);
    if (!product) return [];
    return MOCK_ALL.products
      .filter((p) => p.id !== productId && (p.categoryId === product.categoryId || p.region === product.region))
      .slice(0, 8);
  },

  async getFeatured(): Promise<Product[]> {
    await latency();
    return MOCK_ALL.products.filter((p) => p.isFeatured).slice(0, 8);
  },

  async getFlashSale(): Promise<Product[]> {
    await latency();
    return MOCK_ALL.products.filter((p) => p.isFlashSale).slice(0, 10);
  },

  async getPopular(): Promise<Product[]> {
    await latency();
    return sortProducts(MOCK_ALL.products, "popular").slice(0, 8);
  },

  async getTrending(): Promise<Product[]> {
    await latency();
    return MOCK_ALL.products.filter((p) => p.isTrending).slice(0, 8);
  },

  async searchProducts(q: string): Promise<Product[]> {
    await latency();
    return MOCK_ALL.products
      .filter((p) => `${p.name} ${p.description} ${p.tags?.join(" ")}`.toLowerCase().includes(q.toLowerCase()))
      .slice(0, 8);
  },

  async getCategories() {
    await latency();
    return MOCK_ALL.categories;
  },

  async getRegions() {
    await latency();
    return MOCK_ALL.regions;
  },

  async getStores() {
    await latency();
    return MOCK_ALL.stores;
  },

  async getTopStores() {
    await latency();
    return MOCK_ALL.stores.filter((s) => s.isTop);
  },

  async getStore(id: string) {
    await latency();
    return MOCK_ALL.stores.find((s) => s.id === id || s.slug === id);
  },

  async getStoreProducts(id: string) {
    await latency();
    return MOCK_ALL.products.filter((p) => p.storeId === id);
  },

  async getReviews(productId: string) {
    await latency();
    return MOCK_ALL.reviews.filter((r) => r.productId === productId);
  },

  async getArticles() {
    await latency();
    return MOCK_ALL.articles;
  },

  async getArticle(id: string) {
    await latency();
    return MOCK_ALL.articles.find((a) => a.id === id || a.slug === id);
  },

  async getNotifications() {
    await latency();
    return MOCK_ALL.notifications;
  },

  async getCoupons() {
    await latency();
    return MOCK_ALL.coupons;
  },

  async getOrders() {
    await latency();
    return MOCK_ALL.orders;
  },

  async getOrder(id: string) {
    await latency();
    return MOCK_ALL.orders.find((o) => o.id === id || o.orderNumber === id);
  },

  async getPayments() {
    await latency();
    return MOCK_ALL.payments;
  },

  async getAddresses() {
    await latency();
    return MOCK_ALL.addresses;
  },
};

import { MOCK_ALL } from "@/lib/mock/data";

/**
 * Resolves mock API endpoint paths — used by the axios custom adapter
 * so the UI can call services/* exactly as it would against a real backend,
 * while the mock database serves realistic data in-memory.
 */
export function resolveMock(path: string, params: unknown = {}, body?: unknown): unknown {
  const normalized = path.split("?")[0].replace(/\/+$/, "");

  // --- marketing / public
  if (normalized === "/products" && Object.keys(params as object).length) {
    // product list with query filters
  }

  // Product list with filters
  if (normalized === "/products" || normalized === "/produk") {
    const query = (params ?? {}) as Record<string, unknown>;
    return filterProducts(query);
  }

  // Single product by id or slug
  const productMatch = normalized.match(/^\/products\/(.+)$/) ?? normalized.match(/^\/produk\/(.+)$/);
  if (productMatch) {
    const slug = decodeURIComponent(productMatch[1]);
    return Promise.resolve(MOCK_ALL.products.find((p) => p.id === slug || p.slug === slug) ?? null);
  }

  if (normalized === "/categories") return Promise.resolve(MOCK_ALL.categories);
  if (normalized === "/regions" || normalized === "/wilayah") return Promise.resolve(MOCK_ALL.regions);
  if (normalized === "/stores" || normalized === "/toko") return Promise.resolve(MOCK_ALL.stores);
  if (normalized === "/stores/top") return Promise.resolve(MOCK_ALL.stores.filter((s) => s.isTop));
  if (normalized === "/articles" || normalized === "/artikel") return Promise.resolve(MOCK_ALL.articles);
  if (normalized === "/articles/featured") return Promise.resolve(MOCK_ALL.articles.slice(0, 3));
  if (normalized === "/me") return Promise.resolve(MOCK_ALL.users[0]);
  if (normalized === "/auth/me") return Promise.resolve(MOCK_ALL.users[0]);

  // --- recommended / trending helpers
  if (normalized === "/recommended") {
    return Promise.resolve(MOCK_ALL.products.filter((p) => p.isTrending).slice(0, 8));
  }
  if (normalized === "/trending") {
    return Promise.resolve(MOCK_ALL.products.filter((p) => p.isTrending).slice(0, 8));
  }

  // --- default: try to find a single product name match
  return Promise.resolve([]);
}

function filterProducts(query: Record<string, unknown>) {
  let result = MOCK_ALL.products;
  const search = String(query.q ?? "").toLowerCase();
  const category = String(query.category ?? "");
  const region = String(query.region ?? "");
  const minPrice = Number(query.minPrice ?? 0);
  const maxPrice = Number(query.maxPrice ?? Infinity);
  const minRating = Number(query.minRating ?? 0);
  const sort = String(query.sort ?? "popular");

  if (search) {
    result = result.filter((p) => `${p.name} ${p.description} ${p.tags?.join(" ")}`.toLowerCase().includes(search));
  }
  if (category && category !== "all") result = result.filter((p) => p.categoryId === category);
  if (region && region !== "all") {
    result = result.filter((p) => p.region?.toLowerCase() === region.toLowerCase());
  }
  if (minPrice > 0) result = result.filter((p) => p.price >= minPrice);
  if (Number.isFinite(maxPrice) && maxPrice > 0) result = result.filter((p) => p.price <= maxPrice);
  if (minRating > 0) result = result.filter((p) => p.rating >= minRating);

  switch (sort) {
    case "price_asc":
      result = [...result].sort((a, b) => a.price - b.price);
      break;
    case "price_desc":
      result = [...result].sort((a, b) => b.price - a.price);
      break;
    case "rating":
      result = [...result].sort((a, b) => b.rating - a.rating);
      break;
    case "newest":
      break;
    default:
      result = [...result].sort((a, b) => b.soldCount - a.soldCount);
  }

  const page = Math.max(1, Number(query.page ?? 1));
  const pageSize = Math.max(1, Number(query.pageSize ?? 24));
  const totalPages = Math.ceil(result.length / pageSize);
  return Promise.resolve({
    products: result.slice((page - 1) * pageSize, page * pageSize),
    total: result.length,
    page,
    pageSize,
    totalPages,
  });
}

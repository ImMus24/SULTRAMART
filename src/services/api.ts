import { apiGet } from "@/lib/api/client";

export const productApi = {
  list: (params?: unknown) => apiGet("/products", { params }),
  detail: (id: string) => apiGet(`/products/${id}`),
  categories: () => apiGet("/categories"),
  regions: () => apiGet("/regions"),
  featured: () => apiGet("/products/featured"),
  flashSale: () => apiGet("/products/flash-sale"),
  popular: () => apiGet("/products/popular"),
  trending: () => apiGet("/products/trending"),
  recommendations: () => apiGet("/products/recommendations"),
  related: (id: string) => apiGet(`/products/${id}/related`),
  search: (query: string) => apiGet("/products/search", { params: { q: query } }),
  reviews: (productId: string) => apiGet(`/products/${productId}/reviews`),
  compare: (ids: string[]) => apiGet("/products/compare", { params: { ids: ids.join(",") } }),
};

export const storeApi = {
  list: (params?: unknown) => apiGet("/stores", { params }),
  detail: (id: string) => apiGet(`/stores/${id}`),
  products: (id: string) => apiGet(`/stores/${id}/products`),
  top: () => apiGet("/stores/top"),
};

export const authApi = {
  login: (credentials: unknown) => apiGet("/auth/login", { params: credentials }),
  register: (data: unknown) => apiGet("/auth/register", { params: data }),
  forgot: (data: unknown) => apiGet("/auth/forgot", { params: data }),
  verify: (data: unknown) => apiGet("/auth/verify", { params: data }),
  me: () => apiGet("/auth/me"),
};

export const userApi = {
  profile: () => apiGet("/user/profile"),
  updateProfile: (data: unknown) => apiGet("/user/profile", { params: data }),
  addresses: () => apiGet("/user/addresses"),
  coupons: () => apiGet("/user/coupons"),
  reviews: () => apiGet("/user/reviews"),
};

export const orderApi = {
  history: () => apiGet("/orders"),
  detail: (id: string) => apiGet(`/orders/${id}`),
  track: (id: string) => apiGet(`/orders/${id}/tracking`),
  create: (data: unknown) => apiGet("/orders", { params: data }),
  cancel: (id: string) => apiGet(`/orders/${id}/cancel`),
  confirm: (id: string) => apiGet(`/orders/${id}/confirm`),
};

export const paymentApi = {
  methods: () => apiGet("/payments/methods"),
  create: (data: unknown) => apiGet("/payments", { params: data }),
  invoices: () => apiGet("/payments/invoices"),
};

export const notificationApi = {
  list: () => apiGet("/notifications"),
  markAllRead: () => apiGet("/notifications/read-all"),
};

export const sellerApi = {
  stats: () => apiGet("/seller/stats"),
  salesChart: () => apiGet("/seller/chart"),
  revenue: () => apiGet("/seller/revenue"),
  orders: () => apiGet("/seller/orders"),
  products: () => apiGet("/seller/products"),
  inventory: () => apiGet("/seller/inventory"),
  customers: () => apiGet("/seller/customers"),
  messages: () => apiGet("/seller/messages"),
  withdrawals: () => apiGet("/seller/withdrawals"),
  profile: () => apiGet("/seller/profile"),
};

export const adminApi = {
  stats: () => apiGet("/admin/stats"),
  users: (params?: unknown) => apiGet("/admin/users", { params }),
  stores: (params?: unknown) => apiGet("/admin/stores", { params }),
  products: (params?: unknown) => apiGet("/admin/products", { params }),
  categories: () => apiGet("/admin/categories"),
  orders: (params?: unknown) => apiGet("/admin/orders", { params }),
  payments: () => apiGet("/admin/payments"),
  articles: () => apiGet("/admin/articles"),
  banners: () => apiGet("/admin/banners"),
  promotions: () => apiGet("/admin/promotions"),
  reports: () => apiGet("/admin/reports"),
};

export const articleApi = {
  list: () => apiGet("/articles"),
  detail: (id: string) => apiGet(`/articles/${id}`),
};

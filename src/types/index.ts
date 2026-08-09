export type Role = "buyer" | "seller" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  role: Role;
  isVerified: boolean;
  isSellerVerified?: boolean;
  joinedAt: string;
}

export interface Address {
  id: string;
  label: string;
  recipientName: string;
  phone: string;
  province: string;
  city: string;
  district: string;
  detail: string;
  postalCode: string;
  isDefault: boolean;
}

export type ProductStatus = "active" | "draft" | "sold_out";

export interface Product {
  id: string;
  slug: string;
  name: string;
  categoryId: string;
  region: string; // city/kabupaten
  province: string;
  storeId: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  soldCount: number;
  stock: number;
  image: string;
  gallery?: { src: string; alt: string }[];
  description: string;
  specifications?: { label: string; value: string }[];
  isFeatured?: boolean;
  isFlashSale?: boolean;
  isTrending?: boolean;
  isVerified?: boolean;
  freeShipping?: boolean;
  tags?: string[];
  discount?: number;
}

export interface Store {
  id: string;
  name: string;
  slug: string;
  logo: string;
  cover: string;
  description: string;
  city: string;
  province?: number;
  verified: boolean;
  joinedAt: string;
  rating: number;
  followers: number;
  productsSold: number;
  isTop?: boolean;
  categories?: string[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  color: string;
  productCount: number;
  image: string;
}

export interface Region {
  id: string;
  name: string;
  slug: string;
  umkmCount: number;
  productCount: number;
  image: string;
  lat?: number;
  lng?: number;
  popularProducts: string[];
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  avatar?: string;
  rating: number;
  title: string;
  content: string;
  date: string;
  verifiedPurchase?: boolean;
  images?: string[];
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  image: string;
  author: string;
  date: string;
  readMinutes: number;
  tags?: string[];
}

export interface Testimonial {
  id: string;
  userName: string;
  role: string;
  avatar: string;
  rating: number;
  content: string;
}

export interface CartItem {
  productId: string;
  qty: number;
  variantLabel?: string;
}

export interface Coupon {
  id: string;
  code: string;
  name: string;
  type: "percent" | "nominal";
  value: number;
  minSpend: number;
  maxDiscount?: number;
  expiresAt: string;
  storeId?: string;
}

export interface NotificationItem {
  id: string;
  type: "order" | "promo" | "system" | "chat";
  title: string;
  content: string;
  createdAt: string;
  read: boolean;
  link?: string;
}

export type OrderStatus =
  | "pending"
  | "paid"
  | "processed"
  | "shipped"
  | "delivered"
  | "completed"
  | "cancelled";

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  qty: number;
  image: string;
  storeName: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  items: OrderItem[];
  subtotal: number;
  shippingCost: number;
  discount: number;
  total: number;
  status: OrderStatus;
  paymentMethod: string;
  createdAt: string;
  address: Address;
  trackingNumber?: string;
  timeline: {
    status: OrderStatus;
    label: string;
    date: string;
    description?: string;
  }[];
}

export interface ChatMessage {
  id: string;
  roomId: string;
  senderId: string;
  content: string;
  createdAt: string;
  read: boolean;
  attachments?: string[];
}

export interface ChatRoom {
  id: string;
  participantId: string;
  participantName: string;
  participantAvatar?: string;
  lastMessage: string;
  lastMessageAt: string;
  unreadCount: number;
}

export interface PaymentMethod {
  id: string;
  name: string;
  type: "qris" | "va" | "ewallet" | "bank" | "cod";
  icon: string;
  label: string;
  fee?: number;
}

export interface Withdrawal {
  id: string;
  storeId: string;
  amount: number;
  status: "pending" | "processing" | "completed" | "rejected";
  method: string;
  accountName: string;
  createdAt: string;
}

export interface Banner {
  id: string;
  title: string;
  subtitle?: string;
  image: string;
  link?: string;
  active: boolean;
  position: "hero" | "mid" | "bottom";
  sortOrder: number;
}

export interface SellerStat {
  label: string;
  value: number;
  trend: number; // percent change vs previous period
}

export interface AdminStat {
  label: string;
  value: number;
  trend: number;
  icon: string;
}

export interface ProductQuery {
  category?: string;
  region?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  inStock?: boolean;
  freeShipping?: boolean;
  sort?: "popular" | "price_asc" | "price_desc" | "newest" | "rating";
  page?: number;
  pageSize?: number;
}

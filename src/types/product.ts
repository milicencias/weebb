export interface Product {
  id: string;
  title: string;
  description?: string;
  category: string;
  imageUrl: string;
  price: number;
  originalPrice?: number;
  priceRange?: { min: number; max: number };
  slug: string;
  isVariable?: boolean;
  reviews?: {
    average: number;
    count: number;
  };
  tags?: string[];
  features?: Record<string, any>;
  stock?: number;
  sku?: string;
  brand?: string;
  availability?: 'in stock' | 'out of stock' | 'preorder';
  relatedProducts?: string[];
  images?: string[];
}

export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  description?: string;
  imageUrl?: string;
  parentId?: string;
  subcategories?: ProductCategory[];
}

export interface ProductReview {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  isVerified: boolean;
  helpful: number;
  notHelpful: number;
}

export interface ProductFilter {
  categories?: string[];
  brands?: string[];
  tags?: string[];
  ratings?: string[];
  price?: { min: number; max: number };
  sort?: 'price-asc' | 'price-desc' | 'rating' | 'newest';
}

export interface SearchResult {
  products: Product[];
  totalResults: number;
  page: number;
  totalPages: number;
  filters?: {
    categories: { id: string; name: string; count: number }[];
    brands: { id: string; name: string; count: number }[];
    tags: { id: string; name: string; count: number }[];
    ratings: { id: string; name: string; count: number }[];
    priceRange: { min: number; max: number };
  };
}
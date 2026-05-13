import { Product } from "../entities/Product";
import { ProductCategoryValue } from "../value-objects/ProductCategory";

export interface ProductFilters {
  category?: ProductCategoryValue;
  minPrice?: number;
  maxPrice?: number;
  inStockOnly?: boolean;
  search?: string;
}

export interface PaginationOptions {
  page: number;
  pageSize: number;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

/**
 * IProductRepository — Repository Interface (Port)
 *
 * This interface lives in the domain layer and defines what the application
 * needs from any persistence mechanism. It knows nothing about HTTP, databases,
 * or any infrastructure concern.
 *
 * The concrete implementation (HttpProductRepository, InMemoryProductRepository)
 * lives in the infrastructure layer and depends on this interface — not the other
 * way around. This is the Dependency Inversion Principle in practice.
 */
export interface IProductRepository {
  findById(id: string): Promise<Product | null>;
  findAll(
    filters?: ProductFilters,
    pagination?: PaginationOptions
  ): Promise<PaginatedResult<Product>>;
  search(query: string, pagination?: PaginationOptions): Promise<PaginatedResult<Product>>;
  findByCategory(
    category: ProductCategoryValue,
    pagination?: PaginationOptions
  ): Promise<PaginatedResult<Product>>;
  findFeatured(limit?: number): Promise<Product[]>;
}

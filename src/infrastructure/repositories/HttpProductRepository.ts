import { Product } from "@/domain/entities/Product";
import {
  IProductRepository,
  PaginatedResult,
  PaginationOptions,
  ProductFilters,
} from "@/domain/repositories/IProductRepository";
import { ProductCategoryValue } from "@/domain/value-objects/ProductCategory";
import apiClient from "../api/apiClient";

interface ApiProduct {
  id: string;
  name: string;
  description?: string;
  price: { amount: number; currency: string };
  category: string;
  stock: number;
  imageUrl?: string;
  sku?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

interface ApiPaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
  };
}

function toProduct(raw: ApiProduct): Product {
  return Product.create({
    ...raw,
    createdAt: new Date(raw.createdAt),
    updatedAt: new Date(raw.updatedAt),
  });
}

function toPaginatedResult(
  response: ApiPaginatedResponse<ApiProduct>
): PaginatedResult<Product> {
  const { data, meta } = response;
  return {
    data: data.map(toProduct),
    total: meta.total,
    page: meta.page,
    pageSize: meta.pageSize,
    totalPages: meta.totalPages,
    hasNextPage: meta.page < meta.totalPages,
    hasPreviousPage: meta.page > 1,
  };
}

/**
 * HttpProductRepository
 *
 * The real implementation of IProductRepository — communicates with the
 * remote API via the shared Axios client.
 *
 * The domain and application layers never import this class directly.
 * It is injected via the container (src/infrastructure/container.ts),
 * keeping all layers fully decoupled.
 */
export class HttpProductRepository implements IProductRepository {
  async findById(id: string): Promise<Product | null> {
    try {
      const { data } = await apiClient.get<ApiProduct>(`/products/${id}`);
      return toProduct(data);
    } catch (error: unknown) {
      if (
        error instanceof Error &&
        error.message.includes("404")
      ) {
        return null;
      }
      throw error;
    }
  }

  async findAll(
    filters?: ProductFilters,
    pagination: PaginationOptions = { page: 1, pageSize: 12 }
  ): Promise<PaginatedResult<Product>> {
    const params = {
      page: pagination.page,
      pageSize: pagination.pageSize,
      ...(filters?.category && { category: filters.category }),
      ...(filters?.inStockOnly && { inStock: true }),
      ...(filters?.minPrice !== undefined && { minPrice: filters.minPrice }),
      ...(filters?.maxPrice !== undefined && { maxPrice: filters.maxPrice }),
      ...(filters?.search && { search: filters.search }),
    };

    const { data } =
      await apiClient.get<ApiPaginatedResponse<ApiProduct>>("/products", {
        params,
      });

    return toPaginatedResult(data);
  }

  async search(
    query: string,
    pagination: PaginationOptions = { page: 1, pageSize: 12 }
  ): Promise<PaginatedResult<Product>> {
    const { data } =
      await apiClient.get<ApiPaginatedResponse<ApiProduct>>("/products/search", {
        params: { q: query, ...pagination },
      });
    return toPaginatedResult(data);
  }

  async findByCategory(
    category: ProductCategoryValue,
    pagination: PaginationOptions = { page: 1, pageSize: 12 }
  ): Promise<PaginatedResult<Product>> {
    const { data } =
      await apiClient.get<ApiPaginatedResponse<ApiProduct>>(
        `/products/category/${category}`,
        { params: pagination }
      );
    return toPaginatedResult(data);
  }

  async findFeatured(limit: number = 8): Promise<Product[]> {
    const { data } = await apiClient.get<ApiProduct[]>("/products/featured", {
      params: { limit },
    });
    return data.map(toProduct);
  }
}

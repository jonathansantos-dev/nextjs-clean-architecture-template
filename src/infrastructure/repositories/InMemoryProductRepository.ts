import { Product } from "@/domain/entities/Product";
import {
  IProductRepository,
  PaginatedResult,
  PaginationOptions,
  ProductFilters,
} from "@/domain/repositories/IProductRepository";
import { ProductCategoryValue } from "@/domain/value-objects/ProductCategory";
import { MOCK_PRODUCTS } from "../mock/products.mock";

function paginate<T>(
  items: T[],
  options: PaginationOptions
): PaginatedResult<T> {
  const { page, pageSize } = options;
  const total = items.length;
  const totalPages = Math.ceil(total / pageSize);
  const start = (page - 1) * pageSize;
  const data = items.slice(start, start + pageSize);

  return {
    data,
    total,
    page,
    pageSize,
    totalPages,
    hasNextPage: page < totalPages,
    hasPreviousPage: page > 1,
  };
}

/**
 * InMemoryProductRepository
 *
 * An in-memory implementation of IProductRepository — used in development,
 * testing, and as a fallback when no real API is available.
 *
 * This is the key benefit of the repository pattern: swapping from a mock
 * to a real HTTP-backed repository requires zero changes in the domain or
 * application layers.
 */
export class InMemoryProductRepository implements IProductRepository {
  private products: Product[];

  constructor(seedData = MOCK_PRODUCTS) {
    this.products = seedData.map(Product.create);
  }

  async findById(id: string): Promise<Product | null> {
    return this.products.find((p) => p.id === id) ?? null;
  }

  async findAll(
    filters?: ProductFilters,
    pagination: PaginationOptions = { page: 1, pageSize: 12 }
  ): Promise<PaginatedResult<Product>> {
    let results = this.products.filter((p) => p.isActive);

    if (filters?.category) {
      results = results.filter(
        (p) => p.category.value === filters.category
      );
    }

    if (filters?.inStockOnly) {
      results = results.filter((p) => p.isAvailable());
    }

    if (filters?.minPrice !== undefined) {
      results = results.filter(
        (p) => p.price.amount >= filters.minPrice!
      );
    }

    if (filters?.maxPrice !== undefined) {
      results = results.filter(
        (p) => p.price.amount <= filters.maxPrice!
      );
    }

    if (filters?.search) {
      const query = filters.search.toLowerCase();
      results = results.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description?.toLowerCase().includes(query)
      );
    }

    return paginate(results, pagination);
  }

  async search(
    query: string,
    pagination: PaginationOptions = { page: 1, pageSize: 12 }
  ): Promise<PaginatedResult<Product>> {
    const lower = query.toLowerCase();
    const results = this.products.filter(
      (p) =>
        p.isActive &&
        (p.name.toLowerCase().includes(lower) ||
          p.description?.toLowerCase().includes(lower) ||
          p.category.value.includes(lower) ||
          p.sku?.toLowerCase().includes(lower))
    );
    return paginate(results, pagination);
  }

  async findByCategory(
    category: ProductCategoryValue,
    pagination: PaginationOptions = { page: 1, pageSize: 12 }
  ): Promise<PaginatedResult<Product>> {
    const results = this.products.filter(
      (p) => p.isActive && p.category.value === category
    );
    return paginate(results, pagination);
  }

  async findFeatured(limit: number = 8): Promise<Product[]> {
    return this.products
      .filter((p) => p.isActive && p.isAvailable())
      .slice(0, limit);
  }
}

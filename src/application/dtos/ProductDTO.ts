/**
 * ProductDTO — Data Transfer Object
 *
 * A plain, serializable representation of a Product for use outside the domain.
 * DTOs cross layer boundaries (e.g., returned from use cases to the presentation
 * layer) without exposing domain logic or internal entity structure.
 *
 * This decoupling means the API contract can evolve independently of the
 * domain model, and vice versa.
 */
export interface ProductDTO {
  id: string;
  name: string;
  description?: string;
  price: {
    amount: number;
    currency: string;
    formatted: string;
  };
  category: {
    value: string;
    label: string;
  };
  stock: number;
  imageUrl?: string;
  sku?: string;
  isActive: boolean;
  isAvailable: boolean;
  isLowStock: boolean;
  isOutOfStock: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PaginatedProductsDTO {
  products: ProductDTO[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

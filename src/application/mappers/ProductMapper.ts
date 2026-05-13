import { Product } from "@/domain/entities/Product";
import { PaginatedResult } from "@/domain/repositories/IProductRepository";
import { ProductDTO, PaginatedProductsDTO } from "../dtos/ProductDTO";

/**
 * ProductMapper
 *
 * Responsible for translating between domain entities and DTOs.
 * Centralizing this logic prevents it from leaking into use cases or components.
 */
export class ProductMapper {
  static toDTO(product: Product): ProductDTO {
    return {
      id: product.id,
      name: product.name,
      description: product.description,
      price: {
        amount: product.price.amount,
        currency: product.price.currency,
        formatted: product.price.format(),
      },
      category: {
        value: product.category.value,
        label: product.category.label,
      },
      stock: product.stock,
      imageUrl: product.imageUrl,
      sku: product.sku,
      isActive: product.isActive,
      isAvailable: product.isAvailable(),
      isLowStock: product.isLowStock(),
      isOutOfStock: product.isOutOfStock(),
      createdAt: product.createdAt.toISOString(),
      updatedAt: product.updatedAt.toISOString(),
    };
  }

  static toPaginatedDTO(result: PaginatedResult<Product>): PaginatedProductsDTO {
    return {
      products: result.data.map(ProductMapper.toDTO),
      total: result.total,
      page: result.page,
      pageSize: result.pageSize,
      totalPages: result.totalPages,
      hasNextPage: result.hasNextPage,
      hasPreviousPage: result.hasPreviousPage,
    };
  }
}

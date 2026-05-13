import { IProductRepository, PaginationOptions } from "@/domain/repositories/IProductRepository";
import { PaginatedProductsDTO } from "../dtos/ProductDTO";
import { ProductMapper } from "../mappers/ProductMapper";

export interface SearchProductsInput {
  query: string;
  pagination?: PaginationOptions;
}

/**
 * SearchProducts Use Case
 *
 * Handles full-text search across products.
 * Returns an empty paginated result for blank queries instead of throwing,
 * which is a deliberate UX-friendly business rule decision.
 */
export class SearchProducts {
  constructor(private readonly productRepository: IProductRepository) {}

  async execute(input: SearchProductsInput): Promise<PaginatedProductsDTO> {
    const trimmedQuery = input.query.trim();

    if (!trimmedQuery) {
      return {
        products: [],
        total: 0,
        page: 1,
        pageSize: input.pagination?.pageSize ?? 12,
        totalPages: 0,
        hasNextPage: false,
        hasPreviousPage: false,
      };
    }

    const pagination: PaginationOptions = input.pagination ?? {
      page: 1,
      pageSize: 12,
    };

    const result = await this.productRepository.search(trimmedQuery, pagination);
    return ProductMapper.toPaginatedDTO(result);
  }
}

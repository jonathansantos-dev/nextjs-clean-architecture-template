import { IProductRepository, ProductFilters, PaginationOptions } from "@/domain/repositories/IProductRepository";
import { PaginatedProductsDTO } from "../dtos/ProductDTO";
import { ProductMapper } from "../mappers/ProductMapper";

export interface GetProductListInput {
  filters?: ProductFilters;
  pagination?: PaginationOptions;
}

/**
 * GetProductList Use Case
 *
 * Orchestrates the retrieval of a paginated, filtered product list.
 * It depends on the IProductRepository interface (not a concrete implementation),
 * making it fully testable in isolation with any mock repository.
 */
export class GetProductList {
  constructor(private readonly productRepository: IProductRepository) {}

  async execute(input: GetProductListInput = {}): Promise<PaginatedProductsDTO> {
    const pagination: PaginationOptions = input.pagination ?? {
      page: 1,
      pageSize: 12,
    };

    const result = await this.productRepository.findAll(
      input.filters,
      pagination
    );

    return ProductMapper.toPaginatedDTO(result);
  }
}

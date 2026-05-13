import { IProductRepository } from "@/domain/repositories/IProductRepository";
import { ProductDTO } from "../dtos/ProductDTO";
import { ProductMapper } from "../mappers/ProductMapper";

export interface GetFeaturedProductsInput {
  limit?: number;
}

/**
 * GetFeaturedProducts Use Case
 *
 * Retrieves a curated list of featured products for homepage/landing displays.
 * The business rule of what "featured" means is delegated to the repository,
 * which may implement it via a flag, a ranking algorithm, or editorial curation.
 */
export class GetFeaturedProducts {
  constructor(private readonly productRepository: IProductRepository) {}

  async execute(input: GetFeaturedProductsInput = {}): Promise<ProductDTO[]> {
    const limit = input.limit ?? 8;
    const products = await this.productRepository.findFeatured(limit);
    return products.map(ProductMapper.toDTO);
  }
}

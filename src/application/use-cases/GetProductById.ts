import { IProductRepository } from "@/domain/repositories/IProductRepository";
import { ProductNotFoundError } from "@/domain/errors/DomainError";
import { ProductDTO } from "../dtos/ProductDTO";
import { ProductMapper } from "../mappers/ProductMapper";

export interface GetProductByIdInput {
  id: string;
}

/**
 * GetProductById Use Case
 *
 * Retrieves a single product by ID and throws a typed domain error
 * if the product does not exist — so the presentation layer can
 * handle it explicitly (404 page, error boundary, etc.).
 */
export class GetProductById {
  constructor(private readonly productRepository: IProductRepository) {}

  async execute(input: GetProductByIdInput): Promise<ProductDTO> {
    const product = await this.productRepository.findById(input.id);

    if (!product) {
      throw new ProductNotFoundError(input.id);
    }

    return ProductMapper.toDTO(product);
  }
}

import { IProductRepository } from "@/domain/repositories/IProductRepository";
import { HttpProductRepository } from "./repositories/HttpProductRepository";
import { InMemoryProductRepository } from "./repositories/InMemoryProductRepository";
import { GetProductList, GetProductById, SearchProducts, GetFeaturedProducts } from "@/application/use-cases";

/**
 * Dependency Injection Container
 *
 * The single location where concrete implementations are wired to interfaces.
 * Switching between InMemory (dev/test) and Http (production) requires
 * changing exactly one line here — nothing else in the codebase changes.
 *
 * In a larger application, this would be managed by an IoC container
 * library (tsyringe, inversify). For this template, manual wiring
 * keeps the dependency surface explicit and easy to understand.
 */

const isTestEnv = process.env.NODE_ENV === "test";
const useMock = process.env.NEXT_PUBLIC_USE_MOCK === "true";

function createProductRepository(): IProductRepository {
  if (isTestEnv || useMock) {
    return new InMemoryProductRepository();
  }
  return new HttpProductRepository();
}

const productRepository = createProductRepository();

export const container = {
  getProductList: new GetProductList(productRepository),
  getProductById: new GetProductById(productRepository),
  searchProducts: new SearchProducts(productRepository),
  getFeaturedProducts: new GetFeaturedProducts(productRepository),
};

import { describe, it, expect, beforeEach } from "vitest";
import { GetProductById } from "@/application/use-cases/GetProductById";
import { InMemoryProductRepository } from "@/infrastructure/repositories/InMemoryProductRepository";
import { ProductNotFoundError } from "@/domain/errors/DomainError";

describe("GetProductById Use Case", () => {
  let useCase: GetProductById;

  beforeEach(() => {
    useCase = new GetProductById(new InMemoryProductRepository());
  });

  it("returns a ProductDTO for a valid id", async () => {
    const product = await useCase.execute({ id: "prod-001" });

    expect(product.id).toBe("prod-001");
    expect(product.price.formatted).toBeDefined();
    expect(product.category.label).toBeDefined();
    expect(product.isAvailable).toBeDefined();
  });

  it("throws ProductNotFoundError for a non-existent id", async () => {
    await expect(
      useCase.execute({ id: "non-existent-id" })
    ).rejects.toThrow(ProductNotFoundError);
  });

  it("throws ProductNotFoundError with the correct code", async () => {
    try {
      await useCase.execute({ id: "ghost-id" });
    } catch (error) {
      expect(error).toBeInstanceOf(ProductNotFoundError);
      expect((error as ProductNotFoundError).code).toBe("PRODUCT_NOT_FOUND");
    }
  });
});

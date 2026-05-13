import { describe, it, expect, beforeEach } from "vitest";
import { GetProductList } from "@/application/use-cases/GetProductList";
import { InMemoryProductRepository } from "@/infrastructure/repositories/InMemoryProductRepository";

/**
 * Use case tests demonstrate the key benefit of Clean Architecture:
 * the use case is tested in complete isolation from HTTP, databases,
 * or any external system — using the in-memory repository as a substitute.
 *
 * If tomorrow the real repository changes (different API, different DB),
 * these tests remain valid without any modification.
 */
describe("GetProductList Use Case", () => {
  let useCase: GetProductList;

  beforeEach(() => {
    const repository = new InMemoryProductRepository();
    useCase = new GetProductList(repository);
  });

  it("returns a paginated list of products", async () => {
    const result = await useCase.execute({ pagination: { page: 1, pageSize: 4 } });

    expect(result.products).toHaveLength(4);
    expect(result.total).toBeGreaterThan(0);
    expect(result.page).toBe(1);
    expect(result.pageSize).toBe(4);
  });

  it("applies category filter correctly", async () => {
    const result = await useCase.execute({
      filters: { category: "electronics" },
      pagination: { page: 1, pageSize: 20 },
    });

    expect(result.products.every((p) => p.category.value === "electronics")).toBe(true);
  });

  it("applies inStockOnly filter correctly", async () => {
    const result = await useCase.execute({
      filters: { inStockOnly: true },
      pagination: { page: 1, pageSize: 20 },
    });

    expect(result.products.every((p) => p.isAvailable)).toBe(true);
  });

  it("returns correct pagination metadata", async () => {
    const result = await useCase.execute({ pagination: { page: 1, pageSize: 3 } });

    expect(result.totalPages).toBeGreaterThanOrEqual(1);
    expect(result.hasNextPage).toBeDefined();
    expect(result.hasPreviousPage).toBe(false);
  });

  it("returns price as formatted string in DTO", async () => {
    const result = await useCase.execute({ pagination: { page: 1, pageSize: 1 } });

    expect(result.products[0].price.formatted).toMatch(/\$/);
  });
});

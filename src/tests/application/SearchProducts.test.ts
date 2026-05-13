import { describe, it, expect, beforeEach } from "vitest";
import { SearchProducts } from "@/application/use-cases/SearchProducts";
import { InMemoryProductRepository } from "@/infrastructure/repositories/InMemoryProductRepository";

describe("SearchProducts Use Case", () => {
  let useCase: SearchProducts;

  beforeEach(() => {
    useCase = new SearchProducts(new InMemoryProductRepository());
  });

  it("returns matching products for a valid query", async () => {
    const result = await useCase.execute({ query: "keyboard" });
    expect(result.products.length).toBeGreaterThan(0);
    expect(
      result.products.some((p) =>
        p.name.toLowerCase().includes("keyboard")
      )
    ).toBe(true);
  });

  it("returns empty result for blank query without throwing", async () => {
    const result = await useCase.execute({ query: "   " });
    expect(result.products).toHaveLength(0);
    expect(result.total).toBe(0);
  });

  it("returns empty result for a query with no matches", async () => {
    const result = await useCase.execute({ query: "xyznonexistent12345" });
    expect(result.products).toHaveLength(0);
  });

  it("is case-insensitive", async () => {
    const lower = await useCase.execute({ query: "keyboard" });
    const upper = await useCase.execute({ query: "KEYBOARD" });
    expect(lower.total).toBe(upper.total);
  });
});

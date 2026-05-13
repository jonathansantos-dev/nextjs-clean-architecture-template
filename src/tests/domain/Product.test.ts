import { describe, it, expect } from "vitest";
import { Product } from "@/domain/entities/Product";
import { InvalidProductDataError } from "@/domain/errors/DomainError";

const validProps = {
  id: "prod-001",
  name: "Test Product",
  description: "A test product",
  price: { amount: 99.99, currency: "USD" },
  category: "electronics",
  stock: 10,
};

describe("Product Entity", () => {
  describe("creation", () => {
    it("creates a valid Product", () => {
      const product = Product.create(validProps);
      expect(product.id).toBe("prod-001");
      expect(product.name).toBe("Test Product");
      expect(product.price.amount).toBe(99.99);
      expect(product.category.value).toBe("electronics");
    });

    it("throws InvalidProductDataError for empty name", () => {
      expect(() =>
        Product.create({ ...validProps, name: "" })
      ).toThrow(InvalidProductDataError);
    });

    it("throws for negative stock", () => {
      expect(() =>
        Product.create({ ...validProps, stock: -1 })
      ).toThrow(InvalidProductDataError);
    });

    it("throws for invalid category", () => {
      expect(() =>
        Product.create({ ...validProps, category: "invalid-category" })
      ).toThrow();
    });

    it("defaults isActive to true", () => {
      const product = Product.create(validProps);
      expect(product.isActive).toBe(true);
    });
  });

  describe("business rules", () => {
    it("isAvailable returns true for active products with stock", () => {
      const product = Product.create({ ...validProps, stock: 5 });
      expect(product.isAvailable()).toBe(true);
    });

    it("isAvailable returns false when out of stock", () => {
      const product = Product.create({ ...validProps, stock: 0 });
      expect(product.isAvailable()).toBe(false);
    });

    it("isAvailable returns false when inactive", () => {
      const product = Product.create({ ...validProps, isActive: false });
      expect(product.isAvailable()).toBe(false);
    });

    it("isLowStock returns true when stock is at or below threshold", () => {
      const product = Product.create({ ...validProps, stock: 3 });
      expect(product.isLowStock(5)).toBe(true);
      expect(product.isLowStock(2)).toBe(false);
    });

    it("isOutOfStock returns true when stock is zero", () => {
      const outOfStock = Product.create({ ...validProps, stock: 0 });
      expect(outOfStock.isOutOfStock()).toBe(true);

      const inStock = Product.create({ ...validProps, stock: 1 });
      expect(inStock.isOutOfStock()).toBe(false);
    });
  });

  describe("immutability", () => {
    it("withUpdatedStock returns a new instance without mutating the original", () => {
      const original = Product.create({ ...validProps, stock: 10 });
      const updated = original.withUpdatedStock(5);

      expect(original.stock).toBe(10);
      expect(updated.stock).toBe(5);
      expect(original).not.toBe(updated);
    });

    it("deactivate returns a new inactive instance", () => {
      const active = Product.create(validProps);
      const deactivated = active.deactivate();

      expect(active.isActive).toBe(true);
      expect(deactivated.isActive).toBe(false);
    });
  });
});

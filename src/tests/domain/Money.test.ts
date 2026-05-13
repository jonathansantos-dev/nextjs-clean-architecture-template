import { describe, it, expect } from "vitest";
import { Money } from "@/domain/value-objects/Money";

describe("Money Value Object", () => {
  describe("creation", () => {
    it("creates a valid Money instance", () => {
      const money = Money.create(100, "USD");
      expect(money.amount).toBe(100);
      expect(money.currency).toBe("USD");
    });

    it("normalizes currency to uppercase", () => {
      const money = Money.create(50, "usd");
      expect(money.currency).toBe("USD");
    });

    it("throws for negative amounts", () => {
      expect(() => Money.create(-1, "USD")).toThrow();
    });

    it("throws for invalid currency code", () => {
      expect(() => Money.create(10, "US")).toThrow();
      expect(() => Money.create(10, "USDD")).toThrow();
    });

    it("creates zero money", () => {
      const zero = Money.zero("EUR");
      expect(zero.amount).toBe(0);
      expect(zero.currency).toBe("EUR");
    });
  });

  describe("arithmetic", () => {
    it("adds two money values of the same currency", () => {
      const a = Money.create(100, "USD");
      const b = Money.create(50, "USD");
      expect(a.add(b).amount).toBe(150);
    });

    it("subtracts two money values", () => {
      const a = Money.create(100, "USD");
      const b = Money.create(30, "USD");
      expect(a.subtract(b).amount).toBe(70);
    });

    it("throws when subtracting would result in negative amount", () => {
      const a = Money.create(10, "USD");
      const b = Money.create(20, "USD");
      expect(() => a.subtract(b)).toThrow();
    });

    it("throws when operating across different currencies", () => {
      const usd = Money.create(100, "USD");
      const eur = Money.create(100, "EUR");
      expect(() => usd.add(eur)).toThrow();
    });

    it("multiplies with rounding to 2 decimal places", () => {
      const price = Money.create(10, "USD");
      expect(price.multiply(1.5).amount).toBe(15);
      expect(price.multiply(3).amount).toBe(30);
    });
  });

  describe("comparison", () => {
    it("correctly identifies equality", () => {
      expect(Money.create(100, "USD").equals(Money.create(100, "USD"))).toBe(true);
      expect(Money.create(100, "USD").equals(Money.create(101, "USD"))).toBe(false);
    });

    it("correctly compares greater than", () => {
      expect(Money.create(100, "USD").isGreaterThan(Money.create(50, "USD"))).toBe(true);
      expect(Money.create(50, "USD").isGreaterThan(Money.create(100, "USD"))).toBe(false);
    });
  });

  describe("formatting", () => {
    it("formats USD correctly", () => {
      const money = Money.create(1234.56, "USD");
      expect(money.format()).toBe("$1,234.56");
    });
  });
});

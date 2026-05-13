import { z } from "zod";

export const PRODUCT_CATEGORIES = [
  "electronics",
  "clothing",
  "home-garden",
  "sports",
  "books",
  "toys",
  "food-beverages",
  "health-beauty",
  "automotive",
  "other",
] as const;

export type ProductCategoryValue = (typeof PRODUCT_CATEGORIES)[number];

const ProductCategorySchema = z.enum(PRODUCT_CATEGORIES);

/**
 * ProductCategory Value Object
 *
 * Restricts product categories to a well-defined set of values,
 * preventing invalid states from ever being represented in the domain.
 */
export class ProductCategory {
  private readonly _value: ProductCategoryValue;

  private constructor(value: ProductCategoryValue) {
    this._value = value;
  }

  static create(value: string): ProductCategory {
    const parsed = ProductCategorySchema.parse(value);
    return new ProductCategory(parsed);
  }

  static isValid(value: string): value is ProductCategoryValue {
    return PRODUCT_CATEGORIES.includes(value as ProductCategoryValue);
  }

  static all(): ProductCategory[] {
    return PRODUCT_CATEGORIES.map((c) => new ProductCategory(c));
  }

  get value(): ProductCategoryValue {
    return this._value;
  }

  get label(): string {
    const labels: Record<ProductCategoryValue, string> = {
      electronics: "Electronics",
      clothing: "Clothing",
      "home-garden": "Home & Garden",
      sports: "Sports",
      books: "Books",
      toys: "Toys",
      "food-beverages": "Food & Beverages",
      "health-beauty": "Health & Beauty",
      automotive: "Automotive",
      other: "Other",
    };
    return labels[this._value];
  }

  equals(other: ProductCategory): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }
}

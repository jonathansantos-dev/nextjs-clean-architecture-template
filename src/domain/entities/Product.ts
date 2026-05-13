import { z } from "zod";
import { Money } from "../value-objects/Money";
import { ProductCategory } from "../value-objects/ProductCategory";
import { InvalidProductDataError } from "../errors/DomainError";

const ProductSchema = z.object({
  id: z.string().min(1, "Product ID is required"),
  name: z.string().min(1, "Product name is required").max(200),
  description: z.string().max(2000).optional(),
  price: z.object({
    amount: z.number().nonnegative(),
    currency: z.string().length(3),
  }),
  category: z.string(),
  stock: z.number().int().nonnegative("Stock cannot be negative"),
  imageUrl: z.string().url().optional(),
  sku: z.string().optional(),
  isActive: z.boolean().default(true),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type ProductProps = z.infer<typeof ProductSchema>;

export interface CreateProductProps {
  id: string;
  name: string;
  description?: string;
  price: { amount: number; currency: string };
  category: string;
  stock: number;
  imageUrl?: string;
  sku?: string;
  isActive?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

/**
 * Product Entity
 *
 * The central entity of this domain. All business rules related to a product
 * live here — not in the UI, not in the API layer, not in a utility function.
 *
 * Key design decisions:
 * - Private constructor enforces creation through the static factory method,
 *   guaranteeing that no invalid Product can ever exist.
 * - Rich value objects (Money, ProductCategory) replace primitive obsession.
 * - All mutation operations return new instances, keeping state changes explicit.
 */
export class Product {
  private readonly _id: string;
  private readonly _name: string;
  private readonly _description: string | undefined;
  private readonly _price: Money;
  private readonly _category: ProductCategory;
  private readonly _stock: number;
  private readonly _imageUrl: string | undefined;
  private readonly _sku: string | undefined;
  private readonly _isActive: boolean;
  private readonly _createdAt: Date;
  private readonly _updatedAt: Date;

  private constructor(props: ProductProps) {
    this._id = props.id;
    this._name = props.name;
    this._description = props.description;
    this._price = Money.create(props.price.amount, props.price.currency);
    this._category = ProductCategory.create(props.category);
    this._stock = props.stock;
    this._imageUrl = props.imageUrl;
    this._sku = props.sku;
    this._isActive = props.isActive ?? true;
    this._createdAt = props.createdAt;
    this._updatedAt = props.updatedAt;
  }

  static create(props: CreateProductProps): Product {
    try {
      const parsed = ProductSchema.parse({
        ...props,
        isActive: props.isActive ?? true,
        createdAt: props.createdAt ?? new Date(),
        updatedAt: props.updatedAt ?? new Date(),
      });
      return new Product(parsed);
    } catch (error) {
      if (error instanceof z.ZodError) {
        throw new InvalidProductDataError(
          error.errors.map((e) => e.message).join(", ")
        );
      }
      throw error;
    }
  }

  // Getters
  get id(): string { return this._id; }
  get name(): string { return this._name; }
  get description(): string | undefined { return this._description; }
  get price(): Money { return this._price; }
  get category(): ProductCategory { return this._category; }
  get stock(): number { return this._stock; }
  get imageUrl(): string | undefined { return this._imageUrl; }
  get sku(): string | undefined { return this._sku; }
  get isActive(): boolean { return this._isActive; }
  get createdAt(): Date { return this._createdAt; }
  get updatedAt(): Date { return this._updatedAt; }

  // Business rules
  isAvailable(): boolean {
    return this._isActive && this._stock > 0;
  }

  isLowStock(threshold: number = 5): boolean {
    return this._stock > 0 && this._stock <= threshold;
  }

  isOutOfStock(): boolean {
    return this._stock === 0;
  }

  hasDiscount(originalPrice: Money): boolean {
    return this._price.isGreaterThan(originalPrice) === false &&
      !this._price.equals(originalPrice);
  }

  // Mutation — returns new instance (immutable pattern)
  withUpdatedStock(newStock: number): Product {
    return Product.create({
      ...this.toJSON(),
      stock: newStock,
      updatedAt: new Date(),
    });
  }

  withUpdatedPrice(newAmount: number): Product {
    return Product.create({
      ...this.toJSON(),
      price: { amount: newAmount, currency: this._price.currency },
      updatedAt: new Date(),
    });
  }

  deactivate(): Product {
    return Product.create({
      ...this.toJSON(),
      isActive: false,
      updatedAt: new Date(),
    });
  }

  toJSON(): CreateProductProps {
    return {
      id: this._id,
      name: this._name,
      description: this._description,
      price: this._price.toJSON(),
      category: this._category.value,
      stock: this._stock,
      imageUrl: this._imageUrl,
      sku: this._sku,
      isActive: this._isActive,
      createdAt: this._createdAt,
      updatedAt: this._updatedAt,
    };
  }
}

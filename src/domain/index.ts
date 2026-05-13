// Entities
export { Product } from "./entities/Product";
export type { ProductProps, CreateProductProps } from "./entities/Product";

// Value Objects
export { Money, ProductCategory, PRODUCT_CATEGORIES } from "./value-objects";
export type { MoneyProps, ProductCategoryValue } from "./value-objects";

// Repository interfaces (ports)
export type {
  IProductRepository,
  ProductFilters,
  PaginationOptions,
  PaginatedResult,
} from "./repositories";

// Errors
export {
  DomainError,
  ProductNotFoundError,
  InvalidProductDataError,
} from "./errors/DomainError";

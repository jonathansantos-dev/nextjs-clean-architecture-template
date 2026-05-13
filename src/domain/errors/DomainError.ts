/**
 * Base class for all domain errors.
 *
 * Keeping domain errors distinct from infrastructure or application errors
 * allows the application layer to handle them with appropriate semantics
 * (e.g., 404 vs 500, validation message vs system alert).
 */
export class DomainError extends Error {
  readonly code: string;

  constructor(message: string, code: string) {
    super(message);
    this.name = "DomainError";
    this.code = code;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class ProductNotFoundError extends DomainError {
  constructor(id: string) {
    super(`Product with id "${id}" was not found.`, "PRODUCT_NOT_FOUND");
    this.name = "ProductNotFoundError";
  }
}

export class InvalidProductDataError extends DomainError {
  constructor(details: string) {
    super(`Invalid product data: ${details}`, "INVALID_PRODUCT_DATA");
    this.name = "InvalidProductDataError";
  }
}

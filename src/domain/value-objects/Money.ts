import { z } from "zod";

const MoneySchema = z.object({
  amount: z.number().nonnegative("Amount must be a non-negative number"),
  currency: z.string().length(3, "Currency must be a 3-letter ISO 4217 code"),
});

export type MoneyProps = z.infer<typeof MoneySchema>;

/**
 * Money Value Object
 *
 * Encapsulates monetary values with currency, enforcing business rules:
 * - Amount must be non-negative
 * - Currency must be a valid 3-letter ISO 4217 code
 * - Value objects are immutable by design
 * - Arithmetic operations return new instances
 */
export class Money {
  private readonly _amount: number;
  private readonly _currency: string;

  private constructor(props: MoneyProps) {
    this._amount = props.amount;
    this._currency = props.currency.toUpperCase();
  }

  static create(amount: number, currency: string): Money {
    const parsed = MoneySchema.parse({ amount, currency });
    return new Money(parsed);
  }

  static zero(currency: string = "USD"): Money {
    return Money.create(0, currency);
  }

  get amount(): number {
    return this._amount;
  }

  get currency(): string {
    return this._currency;
  }

  add(other: Money): Money {
    this.assertSameCurrency(other);
    return Money.create(this._amount + other._amount, this._currency);
  }

  subtract(other: Money): Money {
    this.assertSameCurrency(other);
    const result = this._amount - other._amount;
    if (result < 0) {
      throw new Error("Subtraction would result in a negative amount");
    }
    return Money.create(result, this._currency);
  }

  multiply(factor: number): Money {
    if (factor < 0) {
      throw new Error("Multiplication factor must be non-negative");
    }
    return Money.create(
      Math.round(this._amount * factor * 100) / 100,
      this._currency
    );
  }

  equals(other: Money): boolean {
    return this._amount === other._amount && this._currency === other._currency;
  }

  isGreaterThan(other: Money): boolean {
    this.assertSameCurrency(other);
    return this._amount > other._amount;
  }

  format(locale: string = "en-US"): string {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency: this._currency,
    }).format(this._amount);
  }

  toJSON(): MoneyProps {
    return { amount: this._amount, currency: this._currency };
  }

  private assertSameCurrency(other: Money): void {
    if (this._currency !== other._currency) {
      throw new Error(
        `Currency mismatch: cannot operate on ${this._currency} and ${other._currency}`
      );
    }
  }
}

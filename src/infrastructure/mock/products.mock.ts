import { CreateProductProps } from "@/domain/entities/Product";

/**
 * Mock product data for local development and testing.
 * Structured to match the Product entity factory input exactly,
 * so InMemoryProductRepository can hydrate full domain objects from it.
 */
export const MOCK_PRODUCTS: CreateProductProps[] = [
  {
    id: "prod-001",
    name: "Mechanical Keyboard Pro X",
    description:
      "A full-size mechanical keyboard with Cherry MX Brown switches, RGB backlighting, and a detachable USB-C cable. Built for developers who spend long hours at the keyboard.",
    price: { amount: 129.99, currency: "USD" },
    category: "electronics",
    stock: 42,
    imageUrl: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600",
    sku: "KB-PRO-X-001",
    isActive: true,
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-06-10"),
  },
  {
    id: "prod-002",
    name: "Ergonomic Desk Chair",
    description:
      "Lumbar support, adjustable armrests, and breathable mesh back. Designed for 8+ hour workdays without compromising posture.",
    price: { amount: 349.0, currency: "USD" },
    category: "home-garden",
    stock: 15,
    imageUrl: "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=600",
    sku: "CHAIR-ERG-002",
    isActive: true,
    createdAt: new Date("2024-02-20"),
    updatedAt: new Date("2024-07-01"),
  },
  {
    id: "prod-003",
    name: "27-Inch 4K Monitor",
    description:
      "IPS panel with 144Hz refresh rate, HDR400, and USB-C connectivity. Color-accurate display for design and development work.",
    price: { amount: 499.99, currency: "USD" },
    category: "electronics",
    stock: 8,
    imageUrl: "https://images.unsplash.com/photo-1527443224154-c4a573d5f5c7?w=600",
    sku: "MON-4K-27-003",
    isActive: true,
    createdAt: new Date("2024-03-05"),
    updatedAt: new Date("2024-08-15"),
  },
  {
    id: "prod-004",
    name: "Wireless Noise-Cancelling Headphones",
    description:
      "40-hour battery life, active noise cancellation, and hi-res audio certification. Ideal for focused deep work sessions.",
    price: { amount: 279.99, currency: "USD" },
    category: "electronics",
    stock: 0,
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    sku: "HEAD-ANC-004",
    isActive: true,
    createdAt: new Date("2024-01-28"),
    updatedAt: new Date("2024-09-01"),
  },
  {
    id: "prod-005",
    name: "Running Shoes Ultra Boost",
    description:
      "Lightweight foam midsole with responsive energy return. Engineered for long-distance runs on any surface.",
    price: { amount: 159.95, currency: "USD" },
    category: "sports",
    stock: 30,
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    sku: "SHOE-RUN-005",
    isActive: true,
    createdAt: new Date("2024-04-12"),
    updatedAt: new Date("2024-07-20"),
  },
  {
    id: "prod-006",
    name: "Clean Code — Robert C. Martin",
    description:
      "A handbook of agile software craftsmanship. Essential reading for any developer serious about writing maintainable, professional-grade code.",
    price: { amount: 44.99, currency: "USD" },
    category: "books",
    stock: 100,
    imageUrl: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600",
    sku: "BOOK-CC-006",
    isActive: true,
    createdAt: new Date("2024-05-01"),
    updatedAt: new Date("2024-05-01"),
  },
  {
    id: "prod-007",
    name: "USB-C Hub 10-in-1",
    description:
      "Dual 4K HDMI, 100W PD, SD/microSD, 3x USB-A, Gigabit Ethernet — all in a compact aluminum chassis.",
    price: { amount: 79.99, currency: "USD" },
    category: "electronics",
    stock: 3,
    imageUrl: "https://images.unsplash.com/photo-1625948515291-3e53b2ed8f50?w=600",
    sku: "HUB-UC-007",
    isActive: true,
    createdAt: new Date("2024-06-15"),
    updatedAt: new Date("2024-10-01"),
  },
  {
    id: "prod-008",
    name: "Yoga Mat Premium",
    description:
      "6mm thick, non-slip grip, eco-friendly natural rubber. Wide enough to accommodate any flow without losing your footing.",
    price: { amount: 68.0, currency: "USD" },
    category: "sports",
    stock: 55,
    imageUrl: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=600",
    sku: "YOGA-MAT-008",
    isActive: true,
    createdAt: new Date("2024-03-22"),
    updatedAt: new Date("2024-06-30"),
  },
];

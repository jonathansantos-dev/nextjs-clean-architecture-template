# Next.js Clean Architecture Template

A production-ready boilerplate demonstrating Clean Architecture principles applied to a Next.js 15 e-commerce frontend. Built with TypeScript, shadcn/ui, TanStack Query, and Zod.

This template is the companion repository to the article [*"Clean Architecture in React: Why Most Frontend Teams Are Building It Wrong"*](https://medium.com/@jonathandossantos.c/clean-architecture-in-react-why-most-frontend-teams-are-building-it-wrong-3b733c2496c5).

---

## Why This Exists

Most React codebases start clean and get messy fast — not because developers are careless, but because there's no structural rule preventing business logic from leaking into components, API calls from living inside hooks, and domain rules from being scattered across utility files.

Clean Architecture provides that structural rule: a strict dependency direction where inner layers (domain, application) never depend on outer layers (infrastructure, presentation). The result is a codebase that is testable, replaceable, and readable — independent of the framework or library version in use.

---

## Architecture Overview

```
src/
├── domain/              # Enterprise business rules — no external dependencies
│   ├── entities/        # Product entity with encapsulated business logic
│   ├── value-objects/   # Money, ProductCategory — immutable, validated
│   ├── repositories/    # IProductRepository interface (port)
│   └── errors/          # Typed domain errors
│
├── application/         # Application business rules — depends only on domain
│   ├── use-cases/       # GetProductList, GetProductById, SearchProducts
│   ├── dtos/            # Serializable data shapes for cross-layer communication
│   └── mappers/         # Domain entity → DTO conversion
│
├── infrastructure/      # Frameworks, databases, HTTP — implements domain interfaces
│   ├── repositories/    # HttpProductRepository, InMemoryProductRepository
│   ├── api/             # Axios client with interceptors
│   ├── mock/            # Seed data for development and testing
│   ├── providers/       # QueryProvider (TanStack Query)
│   └── container.ts     # Dependency injection — wires interfaces to implementations
│
└── presentation/        # UI layer — depends on application layer via container
    ├── components/      # ProductCard, ProductList, ProductSearch (shadcn/ui)
    ├── hooks/           # useProducts, useProduct, useProductSearch
    └── lib/             # Tailwind utilities
```

### The Dependency Rule

```
Presentation → Application → Domain ← Infrastructure
```

The arrows show what depends on what. The domain has no outward arrows — it depends on nothing. The infrastructure layer implements domain interfaces but never the other way around. This is the Dependency Inversion Principle as a structural guarantee, not a good intention.

---

## Tech Stack

| Concern | Tool | Layer |
|---|---|---|
| Framework | Next.js 15 (App Router) | Presentation |
| Language | TypeScript | All |
| Components | shadcn/ui + Radix UI | Presentation |
| Styling | Tailwind CSS | Presentation |
| Server state | TanStack Query v5 | Presentation |
| Validation | Zod | Domain |
| HTTP client | Axios | Infrastructure |
| Testing | Vitest + Testing Library | Tests |

---

## Getting Started

```bash
# Clone and install
git clone https://github.com/jonathansantos-dev/nextjs-clean-architecture-template.git
cd nextjs-clean-architecture-template
npm install

# Run in development (uses InMemoryProductRepository by default)
npm run dev

# Run tests
npm test

# Run tests with coverage
npm run test:coverage
```

Open [http://localhost:3000](http://localhost:3000).

### Environment Variables

```bash
# .env.local
NEXT_PUBLIC_API_URL=https://your-api.com    # Real API base URL
NEXT_PUBLIC_USE_MOCK=true                   # Set to "true" to use in-memory mock
```

When `NEXT_PUBLIC_USE_MOCK=true`, the app uses `InMemoryProductRepository` and never makes real HTTP calls. Set to `false` (or omit) to use `HttpProductRepository` against the configured API.

---

## Key Design Decisions

### 1. Private constructor + static factory on entities

```ts
// You cannot do: new Product({ ... }) — invalid states are unrepresentable
const product = Product.create({ ... }); // Throws InvalidProductDataError if invalid
```

Zod validates the input at the boundary. Once a Product exists, it's guaranteed to be valid.

### 2. Value objects replace primitive types

```ts
// Not this:
const price: number = 99.99;

// This:
const price = Money.create(99.99, "USD");
price.add(Money.create(10, "EUR")); // throws — currency mismatch caught at runtime
price.format(); // "$99.99"
```

### 3. Repository interface in the domain, implementation in infrastructure

```ts
// Domain — defines the contract
interface IProductRepository {
  findById(id: string): Promise<Product | null>;
  findAll(filters?, pagination?): Promise<PaginatedResult<Product>>;
}

// Infrastructure — fulfills the contract (two implementations)
class HttpProductRepository implements IProductRepository { ... }
class InMemoryProductRepository implements IProductRepository { ... }
```

Switching between them requires changing one line in `container.ts`.

### 4. Use cases are pure functions of their dependencies

```ts
class GetProductList {
  constructor(private readonly repo: IProductRepository) {}

  async execute(input): Promise<PaginatedProductsDTO> {
    const result = await this.repo.findAll(input.filters, input.pagination);
    return ProductMapper.toPaginatedDTO(result);
  }
}
```

No framework imports. No HTTP calls. Fully testable with a mock repository in one line.

### 5. Container wires everything at the edge

```ts
// src/infrastructure/container.ts
const productRepository = useMock
  ? new InMemoryProductRepository()
  : new HttpProductRepository();

export const container = {
  getProductList: new GetProductList(productRepository),
  getProductById: new GetProductById(productRepository),
  // ...
};
```

The presentation layer never instantiates repositories. It calls use cases via the container, remaining completely decoupled from infrastructure.

---

## Testing

Tests are organized by layer, reflecting the architecture:

```
src/tests/
├── domain/
│   ├── Money.test.ts          # Value object arithmetic, validation, formatting
│   └── Product.test.ts        # Entity creation, business rules, immutability
└── application/
    ├── GetProductList.test.ts  # Pagination, filtering
    ├── GetProductById.test.ts  # Found/not-found, typed errors
    └── SearchProducts.test.ts  # Search logic, edge cases
```

Domain and application tests run with zero infrastructure dependencies — no network, no database, no Next.js runtime. The in-memory repository is injected directly.

```bash
npm test               # Watch mode
npm run test:coverage  # Coverage report
```

---

## Project Author

**Jonathan Castro dos Santos** — Senior Frontend Engineer with 10+ years of experience in enterprise software architecture.

- GitHub: [github.com/jonathansantos-dev](https://github.com/jonathansantos-dev)
- LinkedIn: [linkedin.com/in/jonathansantos-dev](https://linkedin.com/in/jonathansantos-dev)

---

## License

MIT

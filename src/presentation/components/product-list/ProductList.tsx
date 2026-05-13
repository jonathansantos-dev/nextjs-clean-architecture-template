"use client";

import { useProducts } from "@/presentation/hooks/useProducts";
import { ProductFilters, PaginationOptions } from "@/domain/repositories/IProductRepository";
import { ProductCard } from "../product-card/ProductCard";
import { ProductListSkeleton } from "./ProductListSkeleton";
import { Button } from "../ui/button";

interface ProductListProps {
  filters?: ProductFilters;
  pagination?: PaginationOptions;
}

export function ProductList({ filters, pagination }: ProductListProps) {
  const { data, isLoading, isError, error, refetch } = useProducts(
    filters,
    pagination
  );

  if (isLoading) {
    return <ProductListSkeleton count={pagination?.pageSize ?? 8} />;
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center gap-4 py-16 text-center">
        <p className="text-muted-foreground">
          {error instanceof Error ? error.message : "Failed to load products."}
        </p>
        <Button variant="outline" onClick={() => refetch()}>
          Try again
        </Button>
      </div>
    );
  }

  if (!data || data.products.length === 0) {
    return (
      <div className="flex flex-col items-center py-16 text-center text-muted-foreground">
        <p className="text-lg font-medium">No products found</p>
        <p className="text-sm">Try adjusting your filters or search query.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {data.products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>
          Showing {data.products.length} of {data.total} products
        </span>
        <span>
          Page {data.page} of {data.totalPages}
        </span>
      </div>
    </div>
  );
}

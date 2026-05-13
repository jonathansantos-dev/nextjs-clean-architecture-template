"use client";

import { Search, X } from "lucide-react";
import { useProductSearch } from "@/presentation/hooks/useProductSearch";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { ProductCard } from "../product-card/ProductCard";
import { ProductListSkeleton } from "../product-list/ProductListSkeleton";

export function ProductSearch() {
  const { query, setQuery, data, isLoading, isFetching } = useProductSearch();

  const showResults = query.trim().length > 0;

  return (
    <div className="space-y-6">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search products..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-10 pr-10"
        />
        {query && (
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-1 top-1/2 h-8 w-8 -translate-y-1/2"
            onClick={() => setQuery("")}
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      {showResults && (
        <div className="space-y-4">
          {isLoading || isFetching ? (
            <ProductListSkeleton count={4} />
          ) : data && data.products.length > 0 ? (
            <>
              <p className="text-sm text-muted-foreground">
                {data.total} result{data.total !== 1 ? "s" : ""} for &ldquo;
                {query}&rdquo;
              </p>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {data.products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          ) : (
            <p className="py-8 text-center text-muted-foreground">
              No results for &ldquo;{query}&rdquo;
            </p>
          )}
        </div>
      )}
    </div>
  );
}

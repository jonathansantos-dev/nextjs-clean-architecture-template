"use client";

import { useQuery } from "@tanstack/react-query";
import { container } from "@/infrastructure/container";
import { ProductFilters, PaginationOptions } from "@/domain/repositories/IProductRepository";

/**
 * useProducts
 *
 * Presentation-layer hook that orchestrates data fetching for the product list.
 * It knows nothing about HTTP or repositories — it only talks to the use case
 * via the container, keeping the component layer decoupled from infrastructure.
 */
export function useProducts(
  filters?: ProductFilters,
  pagination?: PaginationOptions
) {
  return useQuery({
    queryKey: ["products", filters, pagination],
    queryFn: () =>
      container.getProductList.execute({ filters, pagination }),
    staleTime: 60 * 1000,
  });
}

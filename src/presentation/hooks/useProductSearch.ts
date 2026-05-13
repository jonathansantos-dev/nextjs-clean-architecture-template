"use client";

import { useQuery } from "@tanstack/react-query";
import { useState, useCallback } from "react";
import { container } from "@/infrastructure/container";

/**
 * useProductSearch
 *
 * Manages search state and debouncing in one place.
 * Components consuming this hook get a clean API: set the query,
 * get back the results — no knowledge of the underlying use case required.
 */
export function useProductSearch(debounceMs: number = 300) {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  const updateQuery = useCallback(
    (value: string) => {
      setQuery(value);
      const timer = setTimeout(() => setDebouncedQuery(value), debounceMs);
      return () => clearTimeout(timer);
    },
    [debounceMs]
  );

  const result = useQuery({
    queryKey: ["products-search", debouncedQuery],
    queryFn: () =>
      container.searchProducts.execute({ query: debouncedQuery }),
    enabled: debouncedQuery.trim().length > 0,
    staleTime: 30 * 1000,
  });

  return {
    query,
    setQuery: updateQuery,
    ...result,
  };
}

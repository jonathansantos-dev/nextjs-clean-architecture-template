"use client";

import { useQuery } from "@tanstack/react-query";
import { container } from "@/infrastructure/container";

export function useProduct(id: string) {
  return useQuery({
    queryKey: ["product", id],
    queryFn: () => container.getProductById.execute({ id }),
    enabled: Boolean(id),
    staleTime: 5 * 60 * 1000,
  });
}

import type { Metadata } from "next";
import { ProductList } from "@/presentation/components/product-list/ProductList";
import { ProductSearch } from "@/presentation/components/product-search/ProductSearch";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse our full product catalog.",
};

export default function ProductsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Products</h1>
        <p className="mt-1 text-muted-foreground">
          Browse our catalog or search for something specific.
        </p>
      </div>

      <ProductSearch />

      <section>
        <h2 className="mb-4 text-xl font-semibold">All Products</h2>
        <ProductList pagination={{ page: 1, pageSize: 8 }} />
      </section>
    </div>
  );
}

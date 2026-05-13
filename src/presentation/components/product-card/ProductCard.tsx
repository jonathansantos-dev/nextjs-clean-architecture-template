import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, AlertTriangle } from "lucide-react";
import { ProductDTO } from "@/application/dtos/ProductDTO";
import { Card, CardContent, CardFooter } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";

interface ProductCardProps {
  product: ProductDTO;
}

/**
 * ProductCard
 *
 * A pure presentation component — it receives a ProductDTO and renders it.
 * No business logic lives here. Stock status, availability, and formatting
 * are computed in the domain and surfaced via the DTO, not recalculated here.
 */
export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-shadow hover:shadow-md">
      <div className="relative aspect-square overflow-hidden bg-muted">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            className="object-cover transition-transform hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground">
            No image
          </div>
        )}

        {!product.isAvailable && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50">
            <Badge variant="destructive" className="text-sm">
              Out of Stock
            </Badge>
          </div>
        )}
      </div>

      <CardContent className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <Link
            href={`/products/${product.id}`}
            className="line-clamp-2 text-sm font-semibold leading-snug hover:underline"
          >
            {product.name}
          </Link>
          <Badge variant="outline" className="shrink-0 text-xs">
            {product.category.label}
          </Badge>
        </div>

        {product.description && (
          <p className="line-clamp-2 text-xs text-muted-foreground">
            {product.description}
          </p>
        )}

        {product.isLowStock && (
          <div className="flex items-center gap-1 text-xs text-yellow-600">
            <AlertTriangle className="h-3 w-3" />
            Only {product.stock} left
          </div>
        )}
      </CardContent>

      <CardFooter className="flex items-center justify-between p-4 pt-0">
        <span className="text-lg font-bold">{product.price.formatted}</span>
        <Button size="sm" disabled={!product.isAvailable}>
          <ShoppingCart className="mr-1 h-4 w-4" />
          Add to cart
        </Button>
      </CardFooter>
    </Card>
  );
}

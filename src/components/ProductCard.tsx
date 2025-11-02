import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Coins } from "lucide-react";
import { Product } from "@/lib/mockData";

interface ProductCardProps {
  product: Product;
  userBalance: number;
}

export function ProductCard({ product, userBalance }: ProductCardProps) {
  const canAfford = userBalance >= product.pointsPrice;
  const isSoldOut = product.stock === 0;
  const isDropScheduled = product.dropStartAt && new Date() < product.dropStartAt;
  const isDropEnded = product.dropEndAt && new Date() > product.dropEndAt;

  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg">
      <Link to={`/product/${product.id}`}>
        <div className="aspect-square overflow-hidden bg-muted">
          <img
            src={product.images[0]}
            alt={product.name}
            className="h-full w-full object-cover transition-transform hover:scale-105"
          />
        </div>
      </Link>

      <CardContent className="p-4">
        <div className="mb-2 flex flex-wrap gap-1">
          {product.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
          {isSoldOut && (
            <Badge variant="destructive" className="text-xs">
              Sold Out
            </Badge>
          )}
          {isDropScheduled && (
            <Badge variant="outline" className="text-xs">
              Coming Soon
            </Badge>
          )}
        </div>

        <Link to={`/product/${product.id}`}>
          <h3 className="mb-1 font-semibold line-clamp-1 hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>
        
        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
          {product.descriptionShort}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Coins className="h-4 w-4 text-primary" />
            <span className="text-lg font-bold">{product.pointsPrice.toLocaleString()}</span>
            <span className="text-xs text-muted-foreground">LP</span>
          </div>
          <span className="text-xs text-muted-foreground">
            {product.stock} left
          </span>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        {isSoldOut || isDropEnded ? (
          <Button disabled className="w-full">
            Sold Out
          </Button>
        ) : isDropScheduled ? (
          <Button disabled className="w-full">
            Not Available Yet
          </Button>
        ) : canAfford ? (
          <Link to={`/product/${product.id}`} className="w-full">
            <Button className="w-full">
              Redeem
            </Button>
          </Link>
        ) : (
          <Link to="/points" className="w-full">
            <Button variant="outline" className="w-full">
              Earn LP
            </Button>
          </Link>
        )}
      </CardFooter>
    </Card>
  );
}

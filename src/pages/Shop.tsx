import { useState } from "react";
import { UserHeader } from "@/components/UserHeader";
import { ProductCard } from "@/components/ProductCard";
import { mockProducts, mockUser } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Grid3x3, List, SlidersHorizontal } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";

export default function Shop() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [category, setCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("newest");
  const [priceRange, setPriceRange] = useState<number[]>([0, 2000]);

  const filteredProducts = mockProducts
    .filter(product => category === "all" || product.category === category)
    .filter(product => product.pointsPrice >= priceRange[0] && product.pointsPrice <= priceRange[1])
    .sort((a, b) => {
      switch (sortBy) {
        case "price-asc":
          return a.pointsPrice - b.pointsPrice;
        case "price-desc":
          return b.pointsPrice - a.pointsPrice;
        case "popular":
          return b.tags.includes("Popular") ? 1 : -1;
        default:
          return 0;
      }
    });

  return (
    <div className="min-h-screen bg-background">
      <UserHeader />
      
      <main className="container mx-auto px-4 py-8">
        {/* Hero Banner */}
        <div className="mb-8 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent p-8 border">
          <h1 className="text-4xl font-bold mb-2">Longevity Points Shop</h1>
          <p className="text-lg text-muted-foreground">
            Earn Longevity Points. Trade them for impact.
          </p>
        </div>

        {/* Filters & Controls */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="merch">Merch</SelectItem>
                <SelectItem value="books">Books</SelectItem>
                <SelectItem value="consultations">Consultations</SelectItem>
                <SelectItem value="tickets">Tickets</SelectItem>
                <SelectItem value="digital">Digital</SelectItem>
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="popular">Popular</SelectItem>
                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                <SelectItem value="price-desc">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <SlidersHorizontal className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                  <SheetDescription>
                    Refine your product search
                  </SheetDescription>
                </SheetHeader>
                <div className="mt-6 space-y-6">
                  <div>
                    <Label className="mb-4 block">Price Range (LP)</Label>
                    <Slider
                      value={priceRange}
                      onValueChange={setPriceRange}
                      max={2000}
                      step={50}
                      className="mb-2"
                    />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>{priceRange[0]} LP</span>
                      <span>{priceRange[1]} LP</span>
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant={viewMode === "grid" ? "default" : "outline"}
              size="icon"
              onClick={() => setViewMode("grid")}
            >
              <Grid3x3 className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "outline"}
              size="icon"
              onClick={() => setViewMode("list")}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Results count */}
        <div className="mb-4 flex items-center gap-2">
          <p className="text-sm text-muted-foreground">
            {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"} found
          </p>
          {category !== "all" && (
            <Badge variant="secondary" className="capitalize">
              {category}
            </Badge>
          )}
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <p className="text-lg font-medium mb-2">No items match your filters</p>
            <p className="text-sm text-muted-foreground mb-4">
              Try resetting your filters or explore New Arrivals
            </p>
            <Button onClick={() => {
              setCategory("all");
              setPriceRange([0, 2000]);
            }}>
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className={`grid gap-6 ${
            viewMode === "grid" 
              ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" 
              : "grid-cols-1"
          }`}>
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                userBalance={mockUser.pointsBalance}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

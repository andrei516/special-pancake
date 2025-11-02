import { useParams, useNavigate } from "react-router-dom";
import { UserHeader } from "@/components/UserHeader";
import { mockProducts, mockUser } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Coins, ArrowLeft, Check, AlertCircle } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { useState } from "react";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [agreedToRules, setAgreedToRules] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  const product = mockProducts.find(p => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <UserHeader />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Product not found</h1>
          <Button onClick={() => navigate("/")}>Back to Shop</Button>
        </div>
      </div>
    );
  }

  const canAfford = mockUser.pointsBalance >= product.pointsPrice;
  const shortBy = product.pointsPrice - mockUser.pointsBalance;
  const progressPercent = Math.min((mockUser.pointsBalance / product.pointsPrice) * 100, 100);
  const isSoldOut = product.stock === 0;

  const handleRedeem = () => {
    if (!agreedToRules) {
      toast.error("Please agree to the redemption rules");
      return;
    }
    
    toast.success("Redemption confirmed!", {
      description: "Check 'My Rewards' for pickup instructions",
    });
    setDialogOpen(false);
    navigate("/rewards");
  };

  return (
    <div className="min-h-screen bg-background">
      <UserHeader />
      
      <main className="container mx-auto px-4 py-8">
        <Button
          variant="ghost"
          className="mb-6"
          onClick={() => navigate("/")}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Shop
        </Button>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-square overflow-hidden rounded-2xl bg-muted">
              <img
                src={product.images[0]}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="mb-3 flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
                <Badge variant="outline" className="capitalize">
                  {product.category}
                </Badge>
              </div>
              
              <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
              <p className="text-muted-foreground">{product.descriptionShort}</p>
            </div>

            <div className="flex items-baseline gap-2">
              <Coins className="h-6 w-6 text-primary" />
              <span className="text-4xl font-bold">{product.pointsPrice.toLocaleString()}</span>
              <span className="text-muted-foreground">LP</span>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Stock</span>
                <span className="font-medium">{product.stock} available</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Limit per user</span>
                <span className="font-medium">{product.perUserLimit}</span>
              </div>
            </div>

            <div className="rounded-lg border p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-medium">Do you have enough LP?</span>
                {canAfford ? (
                  <Badge variant="default" className="gap-1">
                    <Check className="h-3 w-3" />
                    Yes
                  </Badge>
                ) : (
                  <Badge variant="destructive" className="gap-1">
                    <AlertCircle className="h-3 w-3" />
                    Short by {shortBy} LP
                  </Badge>
                )}
              </div>
              
              <Progress value={progressPercent} className="h-2" />
              
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Your balance</span>
                <span className="font-medium">{mockUser.pointsBalance.toLocaleString()} LP</span>
              </div>
            </div>

            <div className="space-y-3">
              {isSoldOut ? (
                <Button disabled className="w-full" size="lg">
                  Sold Out
                </Button>
              ) : canAfford ? (
                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                  <DialogTrigger asChild>
                    <Button className="w-full" size="lg">
                      Redeem Now
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Confirm Redemption</DialogTitle>
                      <DialogDescription>
                        You're about to redeem {product.pointsPrice.toLocaleString()} LP for {product.name}
                      </DialogDescription>
                    </DialogHeader>
                    
                    <div className="space-y-4 py-4">
                      <div className="rounded-lg bg-muted p-4 space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm font-medium">Product</span>
                          <span className="text-sm">{product.name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm font-medium">Cost</span>
                          <span className="text-sm">{product.pointsPrice.toLocaleString()} LP</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm font-medium">Remaining balance</span>
                          <span className="text-sm font-semibold">
                            {(mockUser.pointsBalance - product.pointsPrice).toLocaleString()} LP
                          </span>
                        </div>
                      </div>

                      <div className="flex items-start space-x-2">
                        <Checkbox
                          id="rules"
                          checked={agreedToRules}
                          onCheckedChange={(checked) => setAgreedToRules(checked as boolean)}
                        />
                        <label
                          htmlFor="rules"
                          className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          I agree to the redemption rules and understand pickup instructions
                        </label>
                      </div>
                    </div>

                    <DialogFooter>
                      <Button variant="outline" onClick={() => setDialogOpen(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleRedeem} disabled={!agreedToRules}>
                        Confirm Redemption
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              ) : (
                <Button
                  variant="outline"
                  className="w-full"
                  size="lg"
                  onClick={() => navigate("/points")}
                >
                  Earn More LP
                </Button>
              )}
            </div>

            <div className="space-y-4 pt-6 border-t">
              <h2 className="text-xl font-semibold">About this item</h2>
              <p className="text-muted-foreground leading-relaxed">
                {product.descriptionLong}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

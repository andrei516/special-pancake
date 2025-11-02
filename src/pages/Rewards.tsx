import { UserHeader } from "@/components/UserHeader";
import { mockRedemptions, mockProducts } from "@/lib/mockData";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { QrCode, Clock, CheckCircle2, XCircle } from "lucide-react";

export default function Rewards() {
  const getProduct = (productId: string) => mockProducts.find(p => p.id === productId);

  return (
    <div className="min-h-screen bg-background">
      <UserHeader />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">My Rewards</h1>
          <p className="text-muted-foreground">View and manage your redeemed items</p>
        </div>

        {mockRedemptions.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-16 text-center">
              <QrCode className="h-16 w-16 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No rewards yet</h3>
              <p className="text-muted-foreground mb-4">
                Start redeeming your Longevity Points for amazing rewards!
              </p>
              <Button onClick={() => window.location.href = "/"}>
                Browse Shop
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {mockRedemptions.map((redemption) => {
              const product = getProduct(redemption.productId);
              if (!product) return null;

              const statusConfig = {
                pending: {
                  icon: Clock,
                  variant: "secondary" as const,
                  label: "Pending",
                  color: "text-yellow-600 dark:text-yellow-400",
                },
                fulfilled: {
                  icon: CheckCircle2,
                  variant: "default" as const,
                  label: "Collected",
                  color: "text-green-600 dark:text-green-400",
                },
                cancelled: {
                  icon: XCircle,
                  variant: "destructive" as const,
                  label: "Cancelled",
                  color: "text-red-600 dark:text-red-400",
                },
              };

              const status = statusConfig[redemption.status];
              const StatusIcon = status.icon;

              return (
                <Card key={redemption.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <CardTitle className="text-xl">{product.name}</CardTitle>
                        <CardDescription>
                          Redeemed on {redemption.createdAt.toLocaleDateString('en-US', {
                            month: 'long',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </CardDescription>
                      </div>
                      <Badge variant={status.variant} className="gap-1">
                        <StatusIcon className="h-3 w-3" />
                        {status.label}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-6 md:grid-cols-2">
                      <div>
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full rounded-lg object-cover aspect-video"
                        />
                      </div>
                      
                      <div className="space-y-4">
                        <div className="rounded-lg bg-muted p-4 space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Redemption Code</span>
                            <span className="font-mono font-semibold">{redemption.code}</span>
                          </div>
                          {redemption.note && (
                            <div className="pt-2 border-t">
                              <p className="text-sm text-muted-foreground">{redemption.note}</p>
                            </div>
                          )}
                        </div>

                        <div className="space-y-2">
                          <h4 className="font-medium text-sm">Instructions</h4>
                          <p className="text-sm text-muted-foreground">
                            {redemption.status === 'pending' 
                              ? "Show this code to a club officer at the next event to collect your reward."
                              : "Your reward has been collected. Thank you!"}
                          </p>
                        </div>

                        {redemption.status === 'pending' && (
                          <Button variant="outline" className="w-full gap-2">
                            <QrCode className="h-4 w-4" />
                            Show QR Code
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}

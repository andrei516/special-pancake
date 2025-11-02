import { BackofficeHeader } from "@/components/BackofficeHeader";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, ShoppingCart, Users, TrendingUp } from "lucide-react";
import { mockProducts, mockRedemptions } from "@/lib/mockData";

export default function Dashboard() {
  const activeProducts = mockProducts.filter(p => p.stock > 0).length;
  const weeklyRedemptions = mockRedemptions.length;
  const avgLPPerRedemption = mockRedemptions.length > 0
    ? mockRedemptions.reduce((sum, r) => {
        const product = mockProducts.find(p => p.id === r.productId);
        return sum + (product?.pointsPrice || 0);
      }, 0) / mockRedemptions.length
    : 0;

  const stats = [
    {
      title: "Active Products",
      value: activeProducts.toString(),
      description: "Items currently in stock",
      icon: Package,
    },
    {
      title: "Weekly Redemptions",
      value: weeklyRedemptions.toString(),
      description: "Redemptions in last 7 days",
      icon: ShoppingCart,
    },
    {
      title: "Avg LP/Redemption",
      value: Math.round(avgLPPerRedemption).toString(),
      description: "Average points per transaction",
      icon: TrendingUp,
    },
    {
      title: "Active Members",
      value: "127",
      description: "Members with LP balance",
      icon: Users,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <BackofficeHeader />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Overview of your Longevity Points Shop</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.title}>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </CardTitle>
                  <Icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold mb-1">{stat.value}</div>
                  <p className="text-xs text-muted-foreground">{stat.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest redemptions and product updates</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockRedemptions.map((redemption) => {
                const product = mockProducts.find(p => p.id === redemption.productId);
                return (
                  <div key={redemption.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div>
                      <p className="font-medium text-sm">{product?.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {redemption.createdAt.toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-sm">{product?.pointsPrice} LP</p>
                      <p className="text-xs text-muted-foreground capitalize">{redemption.status}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

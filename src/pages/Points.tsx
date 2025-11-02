import { UserHeader } from "@/components/UserHeader";
import { mockUser } from "@/lib/mockData";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Coins, TrendingUp, Calendar, Activity, Brain, Users, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const activityIcons = {
  event: Calendar,
  workout: Activity,
  meditation: Brain,
  referral: Users,
  integration: Zap,
  knowledgeCheck: Brain,
  redemption: Coins,
  challenge: TrendingUp,
};

export default function Points() {
  return (
    <div className="min-h-screen bg-background">
      <UserHeader />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">My Longevity Points</h1>
          <p className="text-muted-foreground">Track your earnings and activity</p>
        </div>

        {/* Balance Card */}
        <Card className="mb-8 border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 mb-2">
              <Coins className="h-8 w-8 text-primary" />
              <span className="text-sm font-medium text-muted-foreground">Current Balance</span>
            </div>
            <div className="text-6xl font-bold mb-4">
              {mockUser.pointsBalance.toLocaleString()}
              <span className="text-2xl text-muted-foreground ml-2">LP</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Keep earning to unlock premium rewards!
            </p>
          </CardContent>
        </Card>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* History */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Activity History</CardTitle>
                <CardDescription>Your recent point transactions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockUser.history.map((item) => {
                    const Icon = activityIcons[item.type];
                    const isPositive = item.deltaLP > 0;
                    
                    return (
                      <div
                        key={item.id}
                        className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`rounded-full p-2 ${
                            isPositive ? 'bg-green-100 dark:bg-green-900/20' : 'bg-red-100 dark:bg-red-900/20'
                          }`}>
                            <Icon className={`h-4 w-4 ${
                              isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                            }`} />
                          </div>
                          <div>
                            <p className="font-medium text-sm">{item.meta}</p>
                            <p className="text-xs text-muted-foreground">
                              {item.timestamp.toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric',
                              })}
                            </p>
                          </div>
                        </div>
                        <div className={`font-bold ${
                          isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                        }`}>
                          {isPositive ? '+' : ''}{item.deltaLP} LP
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* How to Earn */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>How to Earn LP</CardTitle>
                <CardDescription>Boost your points with these activities</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Calendar className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium text-sm">Attend Events</p>
                      <p className="text-xs text-muted-foreground">
                        Lectures: +200 LP<br />
                        Sports: +150 LP
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Activity className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium text-sm">Workouts</p>
                      <p className="text-xs text-muted-foreground">
                        +50 LP per 30-min session
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Brain className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium text-sm">Meditation</p>
                      <p className="text-xs text-muted-foreground">
                        +30 LP per 20-min session
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Users className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium text-sm">Referrals</p>
                      <p className="text-xs text-muted-foreground">
                        You: +100 LP<br />
                        Friend: +70 LP
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Zap className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium text-sm">Connect Trackers</p>
                      <p className="text-xs text-muted-foreground">
                        Oura/Apple Health: +100 LP
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Brain className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium text-sm">Knowledge Checks</p>
                      <p className="text-xs text-muted-foreground">
                        +80 LP per quiz passed
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <Badge variant="secondary" className="w-full justify-center py-2">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    Join active challenges for bonus LP!
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}

import { UserHeader } from "@/components/UserHeader";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Coins, Users, Clock } from "lucide-react";

const upcomingEvents = [
  {
    id: '1',
    title: 'Friday Longevity Seminar',
    date: new Date('2025-11-08'),
    time: '6:00 PM - 8:00 PM',
    location: 'Caltech Campus - Building 15',
    lpReward: 200,
    category: 'Lecture',
    spotsLeft: 25,
  },
  {
    id: '2',
    title: 'Morning HIIT Training',
    date: new Date('2025-11-05'),
    time: '7:00 AM - 8:00 AM',
    location: 'Fitness Center',
    lpReward: 150,
    category: 'Sports',
    spotsLeft: 12,
  },
  {
    id: '3',
    title: 'Meditation & Mindfulness Workshop',
    date: new Date('2025-11-06'),
    time: '5:30 PM - 6:30 PM',
    location: 'Wellness Room',
    lpReward: 120,
    category: 'Wellbeing',
    spotsLeft: 8,
  },
  {
    id: '4',
    title: 'Nutrition for Longevity Panel',
    date: new Date('2025-11-12'),
    time: '4:00 PM - 6:00 PM',
    location: 'Lecture Hall 3',
    lpReward: 200,
    category: 'Lecture',
    spotsLeft: 40,
  },
];

export default function Events() {
  return (
    <div className="min-h-screen bg-background">
      <UserHeader />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Upcoming Events</h1>
          <p className="text-muted-foreground">Attend events to earn Longevity Points</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {upcomingEvents.map((event) => (
            <Card key={event.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <Badge variant="secondary">{event.category}</Badge>
                  <div className="flex items-center gap-1 text-primary font-semibold">
                    <Coins className="h-4 w-4" />
                    <span>+{event.lpReward} LP</span>
                  </div>
                </div>
                <CardTitle className="text-xl">{event.title}</CardTitle>
                <CardDescription className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  {event.date.toLocaleDateString('en-US', {
                    weekday: 'long',
                    month: 'long',
                    day: 'numeric',
                  })}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span>{event.spotsLeft} spots remaining</span>
                  </div>
                </div>

                <Button className="w-full">
                  RSVP Now
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Award, Flame, HeartPulse, PawPrint, Stethoscope } from 'lucide-react';

const rewardsData = [
  {
    icon: Flame,
    title: 'Walk Streaks',
    value: '14 days',
    goal: 'Goal: 30 days',
    progress: (14 / 30) * 100,
  },
  {
    icon: HeartPulse,
    title: 'Health Check-ins',
    value: '3 / 4 this month',
    goal: 'Monthly Goal',
    progress: (3 / 4) * 100,
  },
  {
    icon: Stethoscope,
    title: 'Annual Vet Visit',
    value: 'Completed!',
    goal: 'Next visit in 10 months',
    progress: 100,
  },
];

export function RewardsTab() {
  return (
    <div className="relative">
      {/* Decorative floating paws */}
      <PawPrint className="absolute -top-10 -left-10 w-24 h-24 text-primary/5 opacity-50 animate-float-1" />
      <PawPrint className="absolute -bottom-16 right-0 w-32 h-32 text-primary/5 opacity-50 animate-float-2 -rotate-12" />
      <PawPrint className="absolute top-1/2 -right-16 w-20 h-20 text-primary/5 opacity-50 animate-float-3" />

      <Card className="relative z-10">
        <CardHeader>
          <div className="flex items-center gap-4">
            <Award className="w-8 h-8 text-primary" />
            <div>
              <CardTitle className="font-headline text-2xl">Rewards Dashboard</CardTitle>
              <CardDescription>Stay active and earn rewards for keeping your pup healthy.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rewardsData.map((reward) => (
              <Card key={reward.title} className="bg-muted/50 hover:bg-muted/80 transition-colors">
                <CardHeader className="flex-row items-center gap-4 space-y-0 pb-2">
                  <div className="p-3 bg-background rounded-lg">
                    <reward.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="font-headline text-xl">{reward.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{reward.value}</div>
                  <p className="text-xs text-muted-foreground">{reward.goal}</p>
                  <Progress value={reward.progress} className="mt-4 h-2" />
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

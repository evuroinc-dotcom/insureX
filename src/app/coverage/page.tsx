
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Gift, PawPrint, Scale, Shield, Plane, Sparkles, BrainCircuit, Stethoscope, Siren } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';
import DashboardHeader from '@/app/components/dashboard-header';

const coveragePlans = [
  {
    id: 'wellness',
    icon: Stethoscope,
    title: 'Vet Visits',
    summary: 'Routine check-ups, vaccinations, and essential preventive care.',
    cost: '15',
    color: 'text-green-400',
    defaultEnabled: true,
  },
  {
    id: 'emergency',
    icon: Siren,
    title: 'Emergency Care',
    summary: 'Comprehensive coverage for emergency visits, surgery, and prescriptions.',
    cost: '45',
    color: 'text-blue-400',
    defaultEnabled: true,
  },
  {
    id: 'travel',
    icon: Plane,
    title: 'Travel Protection',
    summary: 'Coverage for unexpected vet care while traveling with your pet.',
    cost: '10',
    color: 'text-purple-400',
    defaultEnabled: false,
  },
  {
    id: 'grooming',
    icon: Sparkles,
    title: 'Grooming & Wellness',
    summary: 'Includes professional grooming, spa treatments, and wellness products.',
    cost: '20',
    color: 'text-pink-400',
    defaultEnabled: false,
  },
  {
    id: 'training',
    icon: BrainCircuit,
    title: 'Behavioral Training',
    summary: 'Access to certified trainers and programs to ensure a well-behaved pup.',
    cost: '25',
    color: 'text-yellow-400',
    defaultEnabled: false,
  },
  {
    id: 'rewards',
    icon: Gift,
    title: 'Rewards Program',
    summary: 'Earn crypto for daily walks, health check-ins, and responsible ownership.',
    cost: '5',
    color: 'text-primary',
    defaultEnabled: true,
  },
];

export default function CoveragePage() {
    const router = useRouter();
    const [selectedPlans, setSelectedPlans] = useState(() => {
        const initialSelections: { [key: string]: boolean } = {};
        coveragePlans.forEach(plan => {
            initialSelections[plan.id] = plan.defaultEnabled;
        });
        return initialSelections;
    });

    const handleToggle = (planId: string) => {
        setSelectedPlans(prev => ({ ...prev, [planId]: !prev[planId] }));
    };
    
    const totalCost = coveragePlans.reduce((total, plan) => {
        return selectedPlans[plan.id] ? total + parseInt(plan.cost) : total;
    }, 0);

  return (
    <div className="flex flex-col min-h-screen">
      <DashboardHeader />
      <main className="flex-1 flex flex-col items-center p-4 sm:p-6 md:p-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h1 className="font-headline text-3xl sm:text-4xl md:text-5xl font-bold mb-3">Build Your Pet's Plan</h1>
          <p className="text-lg text-muted-foreground">Toggle coverage modules to create the perfect protection for your pup.
          </p>
        </div>

        <div className="w-full max-w-4xl space-y-4">
            {coveragePlans.map((plan) => (
                <Card 
                    key={plan.id}
                    className={cn(
                        "flex flex-col sm:flex-row items-start sm:items-center p-4 transition-all duration-300",
                        selectedPlans[plan.id] ? 'border-primary/80 bg-card' : 'border-border bg-muted/30'
                    )}
                >
                    <div className="flex items-center w-full sm:w-auto">
                      <div className="p-3 bg-muted rounded-lg mr-4">
                          <plan.icon className={cn('h-8 w-8 transition-colors duration-300', selectedPlans[plan.id] ? plan.color : 'text-muted-foreground')} />
                      </div>
                      <div className="flex-grow sm:hidden">
                          <h3 className="font-headline text-lg">{plan.title}</h3>
                          <p className="text-2xl font-bold font-headline text-foreground">
                              ${plan.cost}<span className="text-base font-normal text-muted-foreground">/mo</span>
                          </p>
                      </div>
                      <div className="ml-auto sm:hidden">
                          <Switch 
                              checked={selectedPlans[plan.id]}
                              onCheckedChange={() => handleToggle(plan.id)}
                              aria-label={`Toggle ${plan.title} coverage`}
                          />
                      </div>
                    </div>
                    <div className="flex-grow mt-2 sm:mt-0">
                        <h3 className="font-headline text-lg hidden sm:block">{plan.title}</h3>
                        <p className="text-sm text-muted-foreground">{plan.summary}</p>
                    </div>
                    <div className="hidden sm:flex items-center gap-6 mx-6">
                        <p className="text-2xl font-bold font-headline text-foreground">
                            ${plan.cost}<span className="text-base font-normal text-muted-foreground">/mo</span>
                        </p>
                         <Switch 
                            checked={selectedPlans[plan.id]}
                            onCheckedChange={() => handleToggle(plan.id)}
                            aria-label={`Toggle ${plan.title} coverage`}
                        />
                    </div>
                </Card>
            ))}
        </div>
        
        <Card className="w-full max-w-4xl mt-8 sticky bottom-4 z-10 backdrop-blur-sm bg-card/80 shadow-lg">
            <CardContent className="p-4 flex items-center justify-between">
                <div>
                     <p className="text-sm text-muted-foreground">Total Monthly Premium</p>
                     <p className="text-2xl sm:text-3xl font-bold font-headline text-primary">
                        ${totalCost}<span className="text-base font-normal text-muted-foreground">/mo</span>
                    </p>
                </div>
                <Button size="lg" onClick={() => router.push('/dashboard')}>
                    Continue <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
            </CardContent>
        </Card>

      </main>
    </div>
  );
}

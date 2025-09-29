'use client';

import Link from 'next/link';
import { ArrowRight, Gift, PawPrint, Scale, Shield } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { cn } from '@/lib/utils';
import DashboardHeader from '@/components/dashboard-header';

const coveragePlans = [
  {
    icon: PawPrint,
    title: 'Basic Wellness',
    summary: 'Routine check-ups, vaccinations, and essential preventive care to keep your best friend healthy.',
    cost: '15',
    color: 'text-green-400',
  },
  {
    icon: Shield,
    title: 'Accident & Illness',
    summary: 'Comprehensive coverage for emergency visits, surgery, and prescription medications when it matters most.',
    cost: '45',
    color: 'text-blue-400',
  },
  {
    icon: Scale,
    title: 'Liability',
    summary: 'Protection against damages or injuries caused by your pet to others, offering you peace of mind.',
    cost: '10',
    color: 'text-orange-400',
  },
  {
    icon: Gift,
    title: 'Rewards Program',
    summary: 'Earn crypto rewards for daily walks, health check-ins, and responsible pet ownership.',
    cost: '5',
    color: 'text-primary',
  },
];

export default function CoveragePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <DashboardHeader />
      <main className="flex-1 flex flex-col items-center justify-center p-4 sm:p-6 md:p-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h1 className="font-headline text-3xl sm:text-4xl md:text-5xl font-bold mb-3">Choose Your Perfect Plan</h1>
          <p className="text-lg text-muted-foreground">Slide to explore our flexible coverage options tailored for your pup.</p>
        </div>

        <Carousel
          opts={{
            align: 'start',
          }}
          className="w-full max-w-sm md:max-w-3xl lg:max-w-5xl"
        >
          <CarouselContent>
            {coveragePlans.map((plan, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="flex flex-col h-full overflow-hidden border-2 border-transparent hover:border-primary transition-colors duration-300 group">
                    <CardHeader className="items-center text-center">
                      <div className="p-4 bg-muted rounded-full mb-4">
                        <plan.icon className={cn('h-10 w-10 transition-transform duration-300 group-hover:scale-110', plan.color)} />
                      </div>
                      <CardTitle className="font-headline text-2xl">{plan.title}</CardTitle>
                      <CardDescription className="text-4xl font-bold font-headline text-foreground mt-2">
                        ${plan.cost}<span className="text-base font-normal text-muted-foreground">/mo</span>
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <p className="text-muted-foreground text-center">{plan.summary}</p>
                    </CardContent>
                    <CardFooter>
                      <Button asChild className="w-full font-bold group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300" variant="outline">
                        <Link href="/dashboard">
                          Select Plan <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </CardFooter>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </main>
    </div>
  );
}

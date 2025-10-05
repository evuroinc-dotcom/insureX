'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { PawPrint } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Logo } from './components/logo';
import { Header } from './components/header';
import { Footer } from './components/footer';

export default function OnboardingPage() {
  const [dogName, setDogName] = useState('');
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (dogName.trim()) {
      localStorage.setItem('dogName', dogName);
      router.push('/coverage');
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="relative flex flex-1 w-full flex-col items-center justify-center overflow-hidden bg-background p-4">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/80 to-primary/10" />
        <PawPrint className="absolute -top-10 -left-10 w-48 h-48 text-primary/10 opacity-50 -rotate-12" />
        <PawPrint className="absolute -bottom-20 -right-10 w-64 h-64 text-primary/10 opacity-50 rotate-12" />

        <Card className="relative z-10 w-full max-w-md shadow-2xl backdrop-blur-sm bg-card/80">
          <CardHeader className="text-center">
            <div className="mx-auto p-3 bg-primary rounded-full mb-4 inline-block">
              <Logo className="w-8 h-8 text-primary-foreground" />
            </div>
            <CardTitle className="font-headline text-3xl">Welcome to InsureChime Pets</CardTitle>
            <CardDescription className="text-lg text-muted-foreground">
              Protect their joy. Reward your care.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="dogName" className="text-base">Let's start with your pet's name</Label>
                <Input
                  id="dogName"
                  type="text"
                  placeholder="e.g. Sparky"
                  value={dogName}
                  onChange={(e) => setDogName(e.target.value)}
                  className="h-12 text-lg"
                  required
                />
              </div>
              <Button type="submit" size="lg" className="w-full text-lg py-7 font-bold">
                Begin Coverage
              </Button>
            </form>
            <div className="mt-6 text-center">
               <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  I already have an account
                </Link>
            </div>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
}

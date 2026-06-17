
'use client';

import { useUser, useFirestore, useDoc, useCollection, useMemoFirebase } from '@/firebase';
import { doc, collection } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Dog, Cat, Bird, Rabbit, PawPrint, Mail, Phone, Calendar, ArrowRight, UserCircle, ScanLine, Activity, Droplets } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Link from 'next/link';

const petTypeEmojis: Record<string, string> = {
  dog: '🐶',
  cat: '🐱',
  bird: '🐦',
  rabbit: '🐰',
  other: '🐾',
};

const petBadgeColors: Record<string, string> = {
  dog: 'bg-green-100 text-green-700 border-green-200',
  cat: 'bg-orange-100 text-orange-700 border-orange-200',
  bird: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  rabbit: 'bg-pink-100 text-pink-700 border-pink-200',
  other: 'bg-blue-100 text-blue-700 border-blue-200',
};

export function OverviewTab() {
  const { user } = useUser();
  const db = useFirestore();

  const profileRef = useMemoFirebase(() => {
    if (!db || !user) return null;
    return doc(db, 'users', user.uid);
  }, [db, user]);

  const petsQuery = useMemoFirebase(() => {
    if (!db || !user) return null;
    return collection(db, 'users', user.uid, 'pets');
  }, [db, user]);

  const { data: profile, isLoading: isProfileLoading } = useDoc(profileRef);
  const { data: pets, isLoading: isPetsLoading } = useCollection(petsQuery);

  if (isProfileLoading || isPetsLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-[200px] w-full rounded-xl" />
        <Skeleton className="h-[400px] w-full rounded-xl" />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold font-headline text-foreground tracking-tight">Welcome back! 👋</h2>
          <p className="text-muted-foreground font-medium">Manage your pet's wellness and policy in one place.</p>
        </div>
        <Button variant="outline" className="hidden sm:flex rounded-full border-primary/20 hover:bg-primary/5">
          Register Another Pet <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile & Biomarkers Column */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="shadow-xl border-primary/10 overflow-hidden bg-card/50 backdrop-blur-sm">
            <div className="h-2 bg-gradient-to-r from-primary to-orange-500" />
            <CardHeader className="flex flex-row items-center gap-4 space-y-0">
              <div className="w-14 h-14 bg-gradient-to-br from-primary to-orange-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg shrink-0 border-2 border-white">
                {profile?.email?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || '?'}
              </div>
              <div className="min-w-0">
                <CardTitle className="text-xl font-headline truncate">My Profile</CardTitle>
                <CardDescription className="text-xs font-medium">
                  Active Member
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 bg-muted/40 rounded-xl flex items-center gap-3 border border-border/50">
                <div className="p-2 bg-background rounded-lg shadow-sm">
                   <Mail className="text-primary w-4 h-4 shrink-0" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Email</p>
                  <p className="font-semibold text-xs break-all truncate text-foreground/80">{profile?.email || user?.email}</p>
                </div>
              </div>
              <div className="p-3 bg-muted/40 rounded-xl flex items-center gap-3 border border-border/50">
                <div className="p-2 bg-background rounded-lg shadow-sm">
                   <Phone className="text-primary w-4 h-4 shrink-0" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Phone</p>
                  <p className="font-semibold text-xs text-foreground/80">{profile?.phone || 'Not provided'}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Biomarkers Card */}
          <Card className="shadow-lg border-blue-100 bg-blue-50/30">
            <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-headline flex items-center gap-2">
                        <Activity className="w-5 h-5 text-blue-500" /> Biomarkers
                    </CardTitle>
                    <Badge variant="outline" className="bg-white border-blue-200 text-blue-600 font-bold">
                        ScooperInsight™
                    </Badge>
                </div>
                <CardDescription>Live health markers from your ScooperLeash.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pt-2">
                {profile?.scannerConnected ? (
                    <div className="grid grid-cols-2 gap-3">
                         <div className="bg-white p-3 rounded-xl border border-blue-100 flex flex-col items-center text-center">
                            <Droplets className="w-6 h-6 text-blue-500 mb-1" />
                            <p className="text-[10px] font-bold uppercase text-muted-foreground">Hydration</p>
                            <p className="text-xl font-bold text-blue-700">{pets?.[0]?.metrics?.hydration || '0.00'}</p>
                        </div>
                        <div className="bg-white p-3 rounded-xl border border-blue-100 flex flex-col items-center text-center">
                            <ScanLine className="w-6 h-6 text-green-500 mb-1" />
                            <p className="text-[10px] font-bold uppercase text-muted-foreground">Scanner</p>
                            <p className="text-xs font-bold text-green-700">Online</p>
                        </div>
                    </div>
                ) : (
                    <div className="text-center py-4 px-2">
                        <ScanLine className="w-10 h-10 text-muted-foreground/30 mx-auto mb-2" />
                        <p className="text-xs text-muted-foreground mb-3 font-medium">No scanner connected. Unlock biometric discounts today.</p>
                        <Button variant="outline" size="sm" className="w-full text-xs font-bold h-8" asChild>
                            <Link href="/symptom-checker/connect-scooperleash">Link Hardware</Link>
                        </Button>
                    </div>
                )}
            </CardContent>
          </Card>
          
          <Card className="bg-primary text-primary-foreground shadow-lg shadow-primary/20 border-none">
            <CardHeader>
              <CardTitle className="text-lg font-headline flex items-center gap-2">
                <UserCircle className="w-5 h-5" /> Policy Active
              </CardTitle>
              <CardDescription className="text-primary-foreground/70">Reimbursements sent to your wallet.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="secondary" className="w-full font-bold h-11 shadow-sm">View Digital ID Card</Button>
            </CardContent>
          </Card>
        </div>

        {/* Pets Section */}
        <div className="lg:col-span-2 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold font-headline text-foreground flex items-center gap-2">
              Registered Pets
            </h3>
            <Badge variant="outline" className="px-3 py-1 font-bold text-primary border-primary/20 bg-primary/5 rounded-full">
              {pets?.length || 0} Total
            </Badge>
          </div>

          {!pets || pets.length === 0 ? (
            <Card className="bg-muted/30 border-dashed border-2 py-20 text-center rounded-2xl">
              <CardContent className="space-y-4">
                <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto">
                    <PawPrint className="w-10 h-10 text-muted-foreground/30" />
                </div>
                <div>
                  <p className="text-foreground font-bold text-xl">Start Your Journey</p>
                  <p className="text-muted-foreground max-w-xs mx-auto mt-2">Protect your first pet and unlock personalized health insights.</p>
                </div>
                <Button size="lg" className="rounded-full shadow-lg" asChild>
                    <Link href="/signup">Register Your First Pet</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 gap-5">
              {pets.map((pet) => {
                const emoji = petTypeEmojis[pet.type] || '🐾';
                return (
                  <Card key={pet.id} className="hover:shadow-xl transition-all group overflow-hidden border-primary/5 bg-card/60 backdrop-blur-sm">
                    <div className="flex flex-col sm:flex-row items-center gap-6 p-6">
                      <div className="w-24 h-24 bg-gradient-to-br from-primary/10 to-orange-500/5 rounded-[2rem] flex items-center justify-center text-5xl group-hover:scale-105 transition-all shadow-inner border border-primary/10 shrink-0">
                        {emoji}
                      </div>
                      <div className="flex-1 text-center sm:text-left">
                        <div className="flex items-center justify-center sm:justify-start gap-3 mb-1">
                            <h4 className="text-2xl font-extrabold font-headline text-foreground group-hover:text-primary transition-colors">{pet.name}</h4>
                             <Badge variant="outline" className={cn("capitalize px-3 py-0.5 font-bold shadow-sm rounded-full", petBadgeColors[pet.type] || petBadgeColors.other)}>
                              {pet.type}
                            </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground font-semibold tracking-tight">
                          {pet.breed || 'Mixed Breed'}
                        </p>
                        <div className="flex flex-wrap gap-2 mt-3 justify-center sm:justify-start">
                             {pet.age && (
                                <div className="text-[10px] text-muted-foreground flex items-center gap-1.5 font-bold bg-muted/50 w-fit px-3 py-1 rounded-full border">
                                    <Calendar className="w-3 h-3 text-primary" /> {pet.age} YEARS OLD
                                </div>
                             )}
                             {pet.metrics?.hydration && (
                                <div className="text-[10px] text-blue-700 flex items-center gap-1.5 font-bold bg-blue-100/50 w-fit px-3 py-1 rounded-full border border-blue-200">
                                    <Droplets className="w-3 h-3" /> {pet.metrics.hydration} HYDRATION
                                </div>
                             )}
                        </div>
                      </div>
                      <div className="flex flex-col items-center sm:items-end gap-3 shrink-0">
                        <Button variant="ghost" size="sm" className="group/btn text-muted-foreground hover:text-primary transition-colors font-bold rounded-full pr-2">
                          View Story Vault <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                        </Button>
                        <Button variant="outline" size="sm" className="rounded-full border-primary/20 text-primary font-bold h-9">
                            File Claim
                        </Button>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


'use client';

import { useUser, useFirestore, useDoc, useCollection, useMemoFirebase } from '@/firebase';
import { doc, collection } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Dog, Cat, Bird, Rabbit, PawPrint, Mail, Phone, Calendar, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const petTypeIcons: Record<string, any> = {
  dog: Dog,
  cat: Cat,
  bird: Bird,
  rabbit: Rabbit,
  other: PawPrint,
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
            <h2 className="text-3xl font-bold font-headline text-foreground">Welcome back! 👋</h2>
            <p className="text-muted-foreground">Here's what's happening with your pets today.</p>
        </div>
        <Button variant="outline" size="sm" className="hidden sm:flex">
            Add Another Pet <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Account Summary */}
          <div className="lg:col-span-1 space-y-6">
              <Card className="shadow-lg border-primary/10 overflow-hidden">
                <div className="h-2 bg-primary" />
                <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary to-orange-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg shrink-0">
                    {profile?.email?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || '?'}
                  </div>
                  <div className="min-w-0">
                    <CardTitle className="text-xl font-headline truncate">Your Profile</CardTitle>
                    <CardDescription className="text-xs">
                      Member since {profile?.createdAt?.toDate
                        ? new Date(profile.createdAt.toDate()).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
                        : 'Recently'}
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-3 bg-muted/50 rounded-lg flex items-center gap-3">
                    <Mail className="text-primary w-4 h-4 shrink-0" />
                    <div className="min-w-0">
                        <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Email</p>
                        <p className="font-medium text-xs break-all truncate">{profile?.email || user?.email}</p>
                    </div>
                  </div>
                  <div className="p-3 bg-muted/50 rounded-lg flex items-center gap-3">
                    <Phone className="text-primary w-4 h-4 shrink-0" />
                    <div>
                        <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Phone</p>
                        <p className="font-medium text-xs">{profile?.phone || '—'}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-primary text-primary-foreground">
                  <CardHeader>
                      <CardTitle className="text-lg font-headline">Policy Active</CardTitle>
                      <CardDescription className="text-primary-foreground/70">Your coverage is up to date.</CardDescription>
                  </CardHeader>
                  <CardContent>
                      <Button variant="secondary" className="w-full font-bold">View Policy Documents</Button>
                  </CardContent>
              </Card>
          </div>

          {/* Right Column: Your Pets */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
               <h3 className="text-2xl font-bold font-headline text-foreground flex items-center gap-2">
                   Your Family
               </h3>
               <Badge variant="outline" className="px-3 py-1 font-bold text-primary border-primary/20">
                  {pets?.length || 0} Registered
               </Badge>
            </div>

            {pets?.length === 0 ? (
              <Card className="bg-muted/30 border-dashed py-16 text-center">
                <CardContent>
                   <PawPrint className="w-16 h-16 text-muted-foreground/20 mx-auto mb-4" />
                   <p className="text-muted-foreground text-lg mb-4">No pets added yet.</p>
                   <Button>Register your first pet</Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {pets?.map((pet) => {
                  const Icon = petTypeIcons[pet.type] || PawPrint;
                  return (
                    <Card key={pet.id} className="hover:shadow-lg transition-all group overflow-hidden border-primary/5">
                      <div className="flex flex-col sm:flex-row items-center gap-6 p-6">
                        <div className="w-20 h-20 bg-primary/5 rounded-3xl flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary/10 transition-all shadow-inner shrink-0">
                          <Icon className="w-12 h-12" />
                        </div>
                        <div className="flex-1 text-center sm:text-left">
                          <h4 className="text-2xl font-bold font-headline text-foreground group-hover:text-primary transition-colors">{pet.name}</h4>
                          <p className="text-sm text-muted-foreground capitalize font-medium flex items-center justify-center sm:justify-start gap-1">
                            {pet.breed || pet.type}
                          </p>
                          {pet.age && (
                            <p className="text-xs text-muted-foreground mt-2 flex items-center justify-center sm:justify-start gap-1">
                               <Calendar className="w-3.5 h-3.5" /> {pet.age} year{pet.age !== '1' ? 's' : ''} old
                            </p>
                          )}
                        </div>
                        <div className="flex flex-col items-center sm:items-end gap-3 shrink-0">
                            <Badge variant="outline" className={`capitalize px-4 py-1.5 font-bold shadow-sm ${petBadgeColors[pet.type] || petBadgeColors.other}`}>
                                {pet.type}
                            </Badge>
                            <Button variant="ghost" size="sm" className="group/btn text-muted-foreground hover:text-primary transition-colors">
                                View Vault <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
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

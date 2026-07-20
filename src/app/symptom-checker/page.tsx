'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/app/components/header';
import { Footer } from '@/app/components/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Lightbulb, TriangleAlert, CheckCircle2, ScanLine, Droplets } from 'lucide-react';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

export default function SymptomCheckerPage() {
  const router = useRouter();
  const { user } = useUser();
  const db = useFirestore();

  const [formData, setFormData] = useState({
    species: '',
    age: '',
    symptoms: '',
  });
  const [error, setError] = useState<string | null>(null);

  // Fetch pet and profile data to auto-detect ScooperLeash
  const profileRef = useMemoFirebase(() => {
    if (!db || !user) return null;
    return doc(db, 'users', user.uid);
  }, [db, user]);

  const petRef = useMemoFirebase(() => {
    if (!db || !user) return null;
    return doc(db, 'users', user.uid, 'pets', 'pet_1');
  }, [db, user]);

  const { data: profile } = useDoc(profileRef);
  const { data: pet } = useDoc(petRef);

  const isScannerConnected = profile?.scannerConnected === true;
  const latestHydration = pet?.metrics?.hydration;

  useEffect(() => {
    if (pet) {
      setFormData(prev => ({
        ...prev,
        species: pet.type || '',
        age: pet.age ? `${pet.age} years` : '',
      }));
    }
  }, [pet]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.species || !formData.age || !formData.symptoms) {
      setError('Please fill out all fields.');
      return;
    }
    setError(null);
    
    // Store data in session for the report page
    sessionStorage.setItem('symptomCheck', JSON.stringify({
        ...formData,
        wasteAnalysisData: latestHydration ? JSON.stringify({ hydration: latestHydration }) : undefined
    }));
    
    router.push('/symptom-checker/report');
  };

  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      <Header />
      <main className="flex-1 py-12 md:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="shadow-lg">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl md:text-4xl font-headline text-primary">AI Symptom Checker</CardTitle>
              <CardDescription className="text-base md:text-lg">
                Get a preliminary analysis of your pet's symptoms. Connect your Scooperleash for a more accurate report.
              </CardDescription>
            </CardHeader>
            <CardContent>
                <Alert className="mb-6 bg-primary/5 border-primary/20">
                  <Lightbulb className="h-4 w-4 text-primary" />
                  <AlertTitle className="font-bold text-primary">Proactive Care Discount</AlertTitle>
                  <AlertDescription className="text-primary/80">
                    "At InsureChime, we reward responsible pet parents. Using ScooperInsight™ data for your symptom checks unlocks a 5% safety credit on your next premium." — Maximus Seneca, CEO
                  </AlertDescription>
                </Alert>
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Scooperleash Section */}
                <Card className={cn("transition-colors", isScannerConnected ? "bg-green-50 border-green-200" : "bg-muted/50")}>
                    <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <ScanLine className={cn("w-6 h-6", isScannerConnected ? "text-green-600" : "text-primary")} />
                                <CardTitle className={cn(isScannerConnected && "text-green-800")}>ScooperInsight™ Scanner</CardTitle>
                            </div>
                            {isScannerConnected && (
                                <Badge variant="outline" className="bg-white border-green-200 text-green-700 font-bold">
                                    LIVE LINK
                                </Badge>
                            )}
                        </div>
                    </CardHeader>
                    <CardContent>
                        {isScannerConnected ? (
                            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-white rounded-lg shadow-sm border border-green-100">
                                        <Droplets className="w-5 h-5 text-blue-500" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-green-700 uppercase tracking-tight">Latest Biomarker</p>
                                        <p className="text-sm font-semibold text-green-900">Hydration Index: {latestHydration || 'Pending'}</p>
                                    </div>
                                </div>
                                <div className="text-xs text-green-600 font-medium flex items-center gap-1">
                                    <CheckCircle2 className="w-3 h-3" /> Data ready for analysis
                                </div>
                            </div>
                        ) : (
                             <Button asChild variant="secondary" className="w-full">
                                <Link href="/symptom-checker/connect-scooperleash">
                                    Connect ScooperLeash Hardware
                                </Link>
                            </Button>
                        )}
                    </CardContent>
                </Card>

                {/* Manual Input Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Select 
                    onValueChange={(value) => setFormData({ ...formData, species: value })}
                    value={formData.species}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select Pet Species" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dog">Dog</SelectItem>
                      <SelectItem value="cat">Cat</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input
                    name="age"
                    placeholder="Pet's Age (e.g., 5 years)"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                  />
                </div>
                <Textarea
                  name="symptoms"
                  placeholder="Describe your pet's symptoms and behavior... (e.g., 'My dog has been coughing for two days and seems very tired.')"
                  rows={5}
                  value={formData.symptoms}
                  onChange={(e) => setFormData({ ...formData, symptoms: e.target.value })}
                />
                <Button type="submit" className="w-full" size="lg">
                  Analyze with AI Assistant
                </Button>
              </form>

              {error && (
                <Alert variant="destructive" className="mt-6">
                  <TriangleAlert className="h-4 w-4" />
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}

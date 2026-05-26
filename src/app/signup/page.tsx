
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth, useFirestore } from '@/firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Header } from '@/app/components/header';
import { Footer } from '@/app/components/footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { setDocumentNonBlocking } from '@/firebase';

export default function SignupPage() {
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const auth = useAuth();
  const db = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const [form, setForm] = useState({
    email: '',
    phone: '',
    password: '',
    petName: '',
    petType: '',
    petBreed: '',
    petAge: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePetTypeChange = (value: string) => {
      setForm({ ...form, petType: value });
  }

  const handleAccountNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email || !form.phone || !form.password) {
      toast({
        variant: 'destructive',
        title: 'Missing Fields',
        description: 'Please fill in all account fields.',
      });
      return;
    }
    if (form.password.length < 6) {
        toast({
            variant: 'destructive',
            title: 'Password Too Short',
            description: 'Your password must be at least 6 characters long.',
        });
        return;
    }
    setStep(2);
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // 1. Create Firebase Auth user
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        form.email,
        form.password
      );
      const user = userCredential.user;

      // 2. Save user profile to Firestore (using non-blocking for better UX)
      setDocumentNonBlocking(doc(db, 'users', user.uid), {
        uid: user.uid,
        email: form.email,
        phone: form.phone,
        createdAt: serverTimestamp(),
      }, { merge: true });

      // 3. Save pet details as a subcollection
      setDocumentNonBlocking(doc(db, 'users', user.uid, 'pets', 'pet_1'), {
        name: form.petName,
        type: form.petType,
        breed: form.petBreed,
        age: form.petAge,
        addedAt: serverTimestamp(),
      }, { merge: true });

      toast({
        title: 'Account Created!',
        description: `Welcome to InsureChime, ${form.petName}'s parent!`,
      });
      
      router.push('/dashboard');
    } catch (error: any) {
      let description = 'An unexpected error occurred.';
      if (error.code === 'auth/email-already-in-use') {
        description = 'This email address is already in use.';
      }
      toast({
        variant: 'destructive',
        title: 'Signup Failed',
        description: description,
      });
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      <Header />
      <main className="flex-1 flex items-center justify-center py-12 md:py-20 px-4">
        <Card className="w-full max-w-md shadow-2xl border-primary/10 bg-card">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-6">
                <div className="flex items-center gap-2">
                    <div className={cn("w-3 h-3 rounded-full transition-all duration-300", step >= 1 ? "bg-primary scale-110" : "bg-muted")} />
                    <div className={cn("w-12 h-1 transition-all duration-300", step >= 2 ? "bg-primary" : "bg-muted")} />
                    <div className={cn("w-3 h-3 rounded-full transition-all duration-300", step >= 2 ? "bg-primary scale-110" : "bg-muted")} />
                </div>
            </div>
            <CardTitle className="text-3xl font-headline text-primary">
                {step === 1 ? 'Join InsureChime' : 'Tell us about your pet'}
            </CardTitle>
            <CardDescription>
                {step === 1 ? 'Create your secure account to protect your furry family.' : 'We need a few details to personalize your dashboard.'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {step === 1 ? (
              <form onSubmit={handleAccountNext} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={form.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="••••••••"
                    value={form.password}
                    onChange={handleChange}
                    required
                  />
                </div>
                <Button type="submit" className="w-full group py-6 text-lg font-bold">
                  Next: Your Pet <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </form>
            ) : (
              <form onSubmit={handleSignup} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="petName">Pet Name</Label>
                  <Input
                    id="petName"
                    name="petName"
                    placeholder="e.g. Biscuit"
                    value={form.petName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="petType">Pet Type</Label>
                  <Select onValueChange={handlePetTypeChange} value={form.petType} required>
                    <SelectTrigger>
                        <SelectValue placeholder="Select type..." />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="dog">Dog</SelectItem>
                        <SelectItem value="cat">Cat</SelectItem>
                        <SelectItem value="bird">Bird</SelectItem>
                        <SelectItem value="rabbit">Rabbit</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                    <Label htmlFor="petBreed">Breed</Label>
                    <Input
                        id="petBreed"
                        name="petBreed"
                        placeholder="e.g. Golden"
                        value={form.petBreed}
                        onChange={handleChange}
                    />
                    </div>
                    <div className="space-y-2">
                    <Label htmlFor="petAge">Age (years)</Label>
                    <Input
                        id="petAge"
                        name="petAge"
                        type="number"
                        placeholder="e.g. 3"
                        min="0"
                        max="30"
                        value={form.petAge}
                        onChange={handleChange}
                    />
                    </div>
                </div>
                <div className="flex gap-3 pt-2">
                    <Button type="button" variant="outline" className="flex-1 py-6" onClick={() => setStep(1)}>
                        <ArrowLeft className="mr-2 w-4 h-4" /> Back
                    </Button>
                    <Button type="submit" className="flex-[2] py-6 text-lg font-bold" disabled={isLoading}>
                        {isLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <CheckCircle2 className="mr-2 h-5 w-5" />}
                        {isLoading ? 'Creating...' : 'Create Account'}
                    </Button>
                </div>
              </form>
            )}
            <div className="mt-8 text-center text-sm border-t pt-6">
              <p className="text-muted-foreground">
                Already have an account?{' '}
                <Link href="/login" className="font-bold text-primary hover:underline">
                  Sign In
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
}

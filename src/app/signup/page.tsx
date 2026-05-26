'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth, useFirestore, setDocumentNonBlocking } from '@/firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, serverTimestamp } from 'firebase/firestore';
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
import { Logo } from '@/app/components/logo';
import { sendApplicationReceivedEmail } from '@/lib/email';

export default function SignupPage() {
  const [step, setStep] = useState(1); // 1 = Account, 2 = Pet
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
  };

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

      // 2. Save user profile to Firestore
      setDocumentNonBlocking(doc(db, 'users', user.uid), {
        uid: user.uid,
        email: form.email,
        phone: form.phone,
        createdAt: serverTimestamp(),
      }, { merge: true });

      // 3. Save pet details as a subcollection (pet_1 as requested)
      setDocumentNonBlocking(doc(db, 'users', user.uid, 'pets', 'pet_1'), {
        name: form.petName,
        type: form.petType,
        breed: form.petBreed,
        age: form.petAge,
        addedAt: serverTimestamp(),
      }, { merge: true });

      // 4. Send "Application Received" email via Server Action
      // We use the email utility from src/lib/email.ts
      await sendApplicationReceivedEmail({ 
        to: form.email, 
        petName: form.petName 
      });

      toast({
        title: 'Account Created!',
        description: `Welcome to InsureChime, ${form.petName}'s parent!`,
      });
      
      router.push('/dashboard');
    } catch (error: any) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Signup Failed',
        description: error.message || 'An unexpected error occurred.',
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
              <Logo variant="circular" width={60} height={60} />
            </div>
            <div className="flex justify-center mb-6">
              <div className="flex items-center gap-2">
                <div className={cn("w-3 h-3 rounded-full transition-all duration-300", step >= 1 ? "bg-primary scale-110 shadow-[0_0_8px_rgba(var(--primary),0.5)]" : "bg-muted")} />
                <div className={cn("w-12 h-1 transition-all duration-300 rounded-full", step >= 2 ? "bg-primary" : "bg-muted")} />
                <div className={cn("w-3 h-3 rounded-full transition-all duration-300", step >= 2 ? "bg-primary scale-110 shadow-[0_0_8px_rgba(var(--primary),0.5)]" : "bg-muted")} />
              </div>
            </div>
            <CardTitle className="text-3xl font-headline text-primary">
              {step === 1 ? 'Your Account' : 'Your Pet'}
            </CardTitle>
            <CardDescription className="text-sm">
              {step === 1 ? 'Join the pack and protect your pet today.' : 'Tell us a bit about your furry family member.'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {step === 1 ? (
              <form onSubmit={handleAccountNext} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="email" className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    className="h-12 bg-muted/30 focus:bg-background transition-colors"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">Phone Number</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={form.phone}
                    onChange={handleChange}
                    className="h-12 bg-muted/30 focus:bg-background transition-colors"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password" className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">Password</Label>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Min 6 characters"
                    value={form.password}
                    onChange={handleChange}
                    className="h-12 bg-muted/30 focus:bg-background transition-colors"
                    required
                  />
                </div>
                <Button type="submit" className="w-full group h-14 text-lg font-bold shadow-lg shadow-primary/20">
                  Next Step <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </form>
            ) : (
              <form onSubmit={handleSignup} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="petName" className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">Pet Name</Label>
                  <Input
                    id="petName"
                    name="petName"
                    placeholder="e.g. Biscuit"
                    value={form.petName}
                    onChange={handleChange}
                    className="h-12 bg-muted/30 focus:bg-background transition-colors"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="petType" className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">Pet Type</Label>
                  <Select onValueChange={handlePetTypeChange} value={form.petType} required>
                    <SelectTrigger className="h-12 bg-muted/30 focus:bg-background transition-colors">
                      <SelectValue placeholder="Select type..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dog">Dog 🐶</SelectItem>
                      <SelectItem value="cat">Cat 🐱</SelectItem>
                      <SelectItem value="bird">Bird 🐦</SelectItem>
                      <SelectItem value="rabbit">Rabbit 🐰</SelectItem>
                      <SelectItem value="other">Other 🐾</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="petBreed" className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">Breed</Label>
                    <Input
                      id="petBreed"
                      name="petBreed"
                      placeholder="e.g. Golden"
                      value={form.petBreed}
                      onChange={handleChange}
                      className="h-12 bg-muted/30 focus:bg-background transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="petAge" className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">Age (years)</Label>
                    <Input
                      id="petAge"
                      name="petAge"
                      type="number"
                      placeholder="e.g. 3"
                      min="0"
                      max="30"
                      value={form.petAge}
                      onChange={handleChange}
                      className="h-12 bg-muted/30 focus:bg-background transition-colors"
                    />
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <Button type="button" variant="outline" className="flex-1 h-14" onClick={() => setStep(1)}>
                    <ArrowLeft className="mr-2 w-4 h-4" /> Back
                  </Button>
                  <Button type="submit" className="flex-[2] h-14 text-lg font-bold shadow-lg shadow-primary/20" disabled={isLoading}>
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

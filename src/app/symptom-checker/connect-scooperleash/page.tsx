
'use client';
import { useState } from 'react';
import { Header } from '@/app/components/header';
import { Footer } from '@/app/components/footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase';
import { Loader2 } from 'lucide-react';

export default function ConnectScooperleashPage() {
    const { toast } = useToast();
    const { user } = useUser();
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!user) {
            toast({ variant: 'destructive', title: 'Login Required', description: 'Please sign in to register a device.' });
            return;
        }

        setIsLoading(true);
        const formData = new FormData(e.currentTarget);
        const deviceId = formData.get('deviceId') as string;
        const model = formData.get('model') as string;

        try {
            const response = await fetch('/api/device/register', {
                method: 'POST',
                body: JSON.stringify({
                    deviceId,
                    uid: user.uid,
                    model,
                    firmwareVersion: '1.2.4'
                }),
                headers: { 'Content-Type': 'application/json' }
            });

            if (response.ok) {
                toast({
                    title: 'Hardware Connected!',
                    description: `Your ${model} is now reporting biomarkers to InsureChime.`,
                });
                router.push('/dashboard');
            } else {
                throw new Error('Registration failed');
            }
        } catch (error) {
            toast({ variant: 'destructive', title: 'Connection Error', description: 'Could not link your hardware at this time.' });
        } finally {
            setIsLoading(false);
        }
    }

  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      <Header />
      <main className="flex-1 py-12 md:py-20 flex items-center justify-center">
        <div className="max-w-xl w-full mx-auto px-4 sm:px-6 lg:px-8">
            <Card className="shadow-lg">
                <CardHeader className="text-center">
                    <CardTitle className="text-3xl font-headline text-primary">Link Your Hardware</CardTitle>
                    <CardDescription>Enter your device serial number to enable ScooperInsight™ biomarkers.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="deviceId">Device Serial Number (S/N)</Label>
                            <Input id="deviceId" name="deviceId" placeholder="e.g. SL-9900-X1" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="model">Scooperleash Model</Label>
                            <Select name="model" required defaultValue="pro">
                                <SelectTrigger id="model">
                                    <SelectValue placeholder="Select a model" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="ScooperLeash Pro">ScooperLeash Pro</SelectItem>
                                    <SelectItem value="ScooperLeash Max">ScooperLeash Pro Max</SelectItem>
                                    <SelectItem value="ScooperLeash Lite">ScooperLeash Lite</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        
                         <div className="space-y-2">
                            <Label>Environment</Label>
                            <RadioGroup defaultValue="pet-parent" name="userType" className="flex gap-4">
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="pet-parent" id="pet-parent" />
                                    <Label htmlFor="pet-parent">Home (Pet Parent)</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="dog-walker" id="dog-walker" />
                                    <Label htmlFor="dog-walker">Professional / Walker</Label>
                                </div>
                            </RadioGroup>
                        </div>
                        <Button type="submit" className="w-full font-bold h-12" size="lg" disabled={isLoading}>
                            {isLoading ? <Loader2 className="animate-spin mr-2" /> : null}
                            Connect to Dashboard
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}

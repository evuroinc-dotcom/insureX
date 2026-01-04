
'use client';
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

export default function ConnectScooperleashPage() {
    const { toast } = useToast();
    const router = useRouter();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        toast({
            title: 'Registration Submitted',
            description: 'Your Scooperleash information has been saved.',
        });
        router.push('/symptom-checker');
    }

  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      <Header />
      <main className="flex-1 py-12 md:py-20 flex items-center justify-center">
        <div className="max-w-xl w-full mx-auto px-4 sm:px-6 lg:px-8">
            <Card className="shadow-lg">
                <CardHeader className="text-center">
                    <CardTitle className="text-3xl font-headline text-primary">Register Your Scooperleash</CardTitle>
                    <CardDescription>Provide some details about your device to connect it to your account.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="model">Scooperleash Model</Label>
                            <Select name="model" required>
                                <SelectTrigger id="model">
                                    <SelectValue placeholder="Select a model" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="pro">Scooperleash Pro</SelectItem>
                                    <SelectItem value="pro-max">Scooperleash Pro Max</SelectItem>
                                    <SelectItem value="lite">Scooperleash Lite</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="year">Year Purchased</Label>
                            <Input id="year" name="year" type="number" placeholder="e.g., 2024" min="2020" max={new Date().getFullYear()} required />
                        </div>
                         <div className="space-y-2">
                            <Label>I am a...</Label>
                            <RadioGroup defaultValue="pet-parent" name="userType" className="flex gap-4">
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="pet-parent" id="pet-parent" />
                                    <Label htmlFor="pet-parent">Pet Parent</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="dog-walker" id="dog-walker" />
                                    <Label htmlFor="dog-walker">Professional Dog Walker</Label>
                                </div>
                            </RadioGroup>
                        </div>
                        <Button type="submit" className="w-full" size="lg">
                            Register Device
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


'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/app/components/header';
import { Footer } from '@/app/components/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Lightbulb, TriangleAlert, CheckCircle2, ScanLine } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function SymptomCheckerPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    species: '',
    age: '',
    symptoms: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [isScannerConnected, setIsScannerConnected] = useState(false);


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.species || !formData.age || !formData.symptoms) {
      setError('Please fill out all fields.');
      return;
    }
    setError(null);
    // Redirect to the report page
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
                  <AlertTitle className="font-bold text-primary">A Message from Our CEO</AlertTitle>
                  <AlertDescription className="text-primary/80">
                    "At InsureChime, we believe in proactive pet care. That's why customers who use our Scooperleash scanner to monitor their pet's health get a special discount on their coverage. It's our way of rewarding responsible pet parents."
                  </AlertDescription>
                </Alert>
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Scooperleash Section */}
                <Card className="bg-muted/50">
                    <CardHeader>
                        <div className="flex items-center gap-3">
                            <ScanLine className="w-6 h-6 text-primary" />
                            <CardTitle>Scooperleash Scanner</CardTitle>
                        </div>
                        <CardDescription>
                            Connect your Scooperleash to include waste analysis data from its NIR BLE scanner for a more accurate result.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {isScannerConnected ? (
                            <Alert variant="default" className="bg-green-50 border-green-200">
                                <CheckCircle2 className="h-4 w-4 text-green-600" />
                                <AlertTitle className="text-green-800">Scooperleash Connected</AlertTitle>
                                <AlertDescription className="text-green-700">
                                    Waste analysis data has been imported.
                                </AlertDescription>
                            </Alert>
                        ) : (
                             <Button asChild variant="secondary" className="w-full">
                                <Link href="/symptom-checker/connect-scooperleash">
                                    Connect to Scooperleash
                                </Link>
                            </Button>
                        )}
                    </CardContent>
                </Card>

                {/* Manual Input Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Select onValueChange={(value) => setFormData({ ...formData, species: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Pet Species" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Dog">Dog</SelectItem>
                      <SelectItem value="Cat">Cat</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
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
                  Check Symptoms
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

function Separator() {
    return <div className="border-t border-border my-4" />;
}


'use client';

import { useState } from 'react';
import { Header } from '@/app/components/header';
import { Footer } from '@/app/components/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Download, TriangleAlert, Star } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function ReportPage() {
  // This state simulates whether the user has a subscription to the mobile app.
  // In a real application, this would be determined by checking the user's auth state or a database record.
  const [isSubscribed, setIsSubscribed] = useState(false);
  const { toast } = useToast();

  const handleImportClick = () => {
    if (isSubscribed) {
      // In a real application, this would trigger the report import process.
      toast({
        title: 'Import Started',
        description: 'Your pet\'s health report is being imported.',
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Subscription Required',
        description: 'Please subscribe to the Evurodogwalker app to import reports.',
      });
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      <Header />
      <main className="flex-1 py-12 md:py-20 flex items-center justify-center">
        <div className="max-w-xl w-full mx-auto px-4 sm:px-6 lg:px-8">
            <Card className="shadow-lg">
                <CardHeader className="text-center">
                    <CardTitle className="text-3xl font-headline text-primary">Import Health Report</CardTitle>
                    <CardDescription>Finalize your pet's symptom analysis by importing the full report.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <Button onClick={handleImportClick} className="w-full" size="lg">
                        <Download className="mr-2 h-5 w-5" />
                        Import Report
                    </Button>

                    {!isSubscribed && (
                        <Alert variant="destructive">
                            <TriangleAlert className="h-4 w-4" />
                            <AlertTitle>Subscription Required</AlertTitle>
                            <AlertDescription>
                                Report imports are only available for subscribers of the <strong>Evurodogwalker mobile app</strong>. Please subscribe to unlock this feature.
                            </AlertDescription>
                        </Alert>
                    )}
                    
                    {isSubscribed && (
                         <Alert className="bg-green-50 border-green-200">
                            <Star className="h-4 w-4 text-green-600" />
                            <AlertTitle className="text-green-800">Subscription Active</AlertTitle>
                            <AlertDescription className="text-green-700">
                                Thank you for being a subscriber! You can import your report.
                            </AlertDescription>
                        </Alert>
                    )}

                    {/* This button is for demonstration purposes to simulate a user subscribing */}
                    <div className="pt-4 border-t text-center">
                        <p className="text-sm text-muted-foreground mb-2">For demonstration purposes:</p>
                        <Button 
                            variant="secondary" 
                            onClick={() => setIsSubscribed(!isSubscribed)}
                        >
                           {isSubscribed ? 'Simulate Unsubscribe' : 'Simulate Subscription'}
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}

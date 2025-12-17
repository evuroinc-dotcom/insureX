
'use client';

import { useState } from 'react';
import { Header } from '@/app/components/header';
import { Footer } from '@/app/components/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { BookOpenCheck, BrainCircuit, Loader2, TriangleAlert } from 'lucide-react';
import { performResearch, type ResearchOutput } from '@/ai/flows/research-flow';
import { Skeleton } from '@/components/ui/skeleton';

export default function ResearchPage() {
  const [topic, setTopic] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ResearchOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic) {
      setError('Please enter a topic to research.');
      return;
    }
    setError(null);
    setIsLoading(true);
    setResult(null);

    try {
      const response = await performResearch({ topic });
      setResult(response);
    } catch (e) {
      console.error(e);
      setError('An error occurred while performing research. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const LoadingSkeleton = () => (
    <div className="mt-8 space-y-6">
      <Separator />
      <div className="text-center">
        <h3 className="text-2xl font-bold font-headline text-primary">Researching...</h3>
      </div>
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-1/4" />
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-1/3" />
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
           <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      <Header />
      <main className="flex-1 py-12 md:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="shadow-lg">
            <CardHeader className="text-center">
              <div className="flex justify-center items-center mb-4">
                <BrainCircuit className="w-12 h-12 text-primary" />
              </div>
              <CardTitle className="text-3xl md:text-4xl font-headline text-primary">AI Veterinary Researcher</CardTitle>
              <CardDescription className="text-base md:text-lg">
                Enter a pet health topic to get a detailed summary from scientific journals and veterinary publications.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <Textarea
                  name="topic"
                  placeholder="e.g., 'Canine cognitive dysfunction syndrome treatments' or 'Feline chronic kidney disease management'"
                  rows={3}
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                />
                <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Researching Topic...
                    </>
                  ) : (
                    'Start Research'
                  )}
                </Button>
              </form>

              {error && (
                <Alert variant="destructive" className="mt-6">
                  <TriangleAlert className="h-4 w-4" />
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              
              {isLoading && <LoadingSkeleton />}

              {result && (
                <div className="mt-8 space-y-6">
                  <Separator />
                  <div className="text-center">
                     <h3 className="text-2xl font-bold font-headline text-primary">Research Summary</h3>
                  </div>
                  <Card className="bg-background">
                    <CardHeader>
                       <div className="flex items-center gap-3">
                           <BookOpenCheck className="w-6 h-6 text-primary" />
                           <CardTitle>Summary for: "{topic}"</CardTitle>
                       </div>
                    </CardHeader>
                    <CardContent>
                        <div className="prose prose-sm max-w-none text-muted-foreground whitespace-pre-wrap">
                            {result.summary}
                        </div>
                    </CardContent>
                  </Card>
                </div>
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

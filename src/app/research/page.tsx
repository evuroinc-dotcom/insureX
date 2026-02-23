'use client';

import { useState, useMemo } from 'react';
import { Header } from '@/app/components/header';
import { Footer } from '@/app/components/footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { BrainCircuit, Search } from 'lucide-react';
import BreedProfile from '@/app/components/BreedProfile.js';
import { useDogBreed } from '@/hooks/useDogBreed';

// A simple debounce function
function debounce<F extends (...args: any[]) => any>(func: F, waitFor: number) {
  let timeout: NodeJS.Timeout;

  return (...args: Parameters<F>): void => {
    if (timeout) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(() => func(...args), waitFor);
  };
}

export default function ResearchPage() {
  const [breedSearch, setBreedSearch] = useState('');
  const [selectedBreedId, setSelectedBreedId] = useState('');

  const { data: breedData, loading: breedLoading, error: breedError } = useDogBreed(selectedBreedId);

  const debouncedSearch = useMemo(
    () =>
      debounce((searchTerm: string) => {
        const termAsId = searchTerm.trim().toLowerCase().replace(/ /g, '_');
        setSelectedBreedId(termAsId);
      }, 500),
    []
  );

  const handleBreedSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newSearchTerm = e.target.value;
    setBreedSearch(newSearchTerm);
    debouncedSearch(newSearchTerm);
  };

  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      <Header />
      <main className="flex-1 py-12 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8 items-start">
          
          {/* Left Column: AI Researcher (Placeholder) */}
          <Card className="shadow-lg">
            <CardHeader className="text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 mb-4">
                <BrainCircuit className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="text-3xl md:text-4xl font-headline text-primary">AI Veterinary Researcher</CardTitle>
              <CardDescription className="text-base">
                Enter a pet health topic to get a detailed summary from scientific journals and veterinary publications.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        type="text"
                        placeholder="e.g., 'Canine cognitive dysfunction treatments'"
                        className="pl-10"
                        disabled // Placeholder for now
                    />
                </div>
                 <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        type="text"
                        placeholder="Optional: Type a breed for context (e.g. Labrador)"
                        className="pl-10"
                        disabled // Placeholder for now
                    />
                </div>
                <p className="text-xs text-muted-foreground text-center">AI researcher functionality coming soon.</p>
            </CardContent>
          </Card>

          {/* Right Column: Breed Knowledge Base */}
          <div className="space-y-8">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle>Breed Knowledge Base</CardTitle>
                <CardDescription>
                  Type a breed in the search box to view its profile from our database.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search for a dog breed..."
                    value={breedSearch}
                    onChange={handleBreedSearchChange}
                    className="pl-10"
                  />
                </div>
              </CardContent>
            </Card>
            <BreedProfile breed={breedData} loading={breedLoading} />
             {breedError && <p className="text-red-500 text-sm">Error loading breed data.</p>}
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
}

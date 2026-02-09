'use client';

import { useState, useMemo, useEffect } from 'react';
import { Header } from '@/app/components/header';
import { Footer } from '@/app/components/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { BrainCircuit, Loader2, TriangleAlert, Dog, Search, Sparkles, User, Bot } from 'lucide-react';
import { conversationalResearch } from '@/ai/flows/conversational-research-flow';
import { Skeleton } from '@/components/ui/skeleton';
import BreedProfile from '@/app/components/BreedProfile.js';
import { useDogBreed } from '@/hooks/useDogBreed.js';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

// A simple debounce function
function debounce<F extends (...args: any[]) => any>(func: F, waitFor: number) {
  let timeout: NodeJS.Timeout;

  return (...args: Parameters<F>): Promise<ReturnType<F>> =>
    new Promise(resolve => {
      if (timeout) {
        clearTimeout(timeout);
      }

      timeout = setTimeout(() => resolve(func(...args)), waitFor);
    });
}

type Message = {
  role: 'user' | 'bot';
  content: string | React.ReactNode;
};

export default function ResearchPage() {
  const [breedSearch, setBreedSearch] = useState('');
  const [selectedBreedId, setSelectedBreedId] = useState('');
  const [conversation, setConversation] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { data: breedData, loading: breedLoading, error: breedError } = useDogBreed(selectedBreedId);

  const debouncedSearch = useMemo(
    () =>
      debounce((searchTerm: string) => {
        const termAsId = searchTerm.trim().toLowerCase().replace(/ /g, '_');
        setSelectedBreedId(termAsId);
      }, 300),
    []
  );
  
  const handleBreedSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newSearchTerm = e.target.value;
    setBreedSearch(newSearchTerm);
    debouncedSearch(newSearchTerm);
  };

  // When breed data loads or search term changes, update the conversation
  useEffect(() => {
    // Set a default welcome message
    const welcomeMessage: Message = {
        role: 'bot',
        content: "Hi! I'm the InsureChime AI Assistant. I can answer questions about our insurance plans. You can also search for a dog breed to load its health profile, and I can answer questions about that, too!"
    };

    if (breedData) {
      setConversation([
        welcomeMessage,
        {
          role: 'bot',
          content: <BreedProfile breed={breedData} loading={false} />
        }
      ]);
    } else if (breedSearch.trim() === '') {
       setConversation([welcomeMessage]);
    }
  }, [breedData, breedSearch]);


  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input) return;

    setError(null);
    const userMessage: Message = { role: 'user', content: input };
    const currentConversation = [...conversation, userMessage];
    setConversation(currentConversation);
    setInput('');
    setIsLoading(true);

    try {
      const stream = await conversationalResearch({
        breedContext: breedData ? JSON.stringify(breedData) : undefined,
        question: input,
        history: currentConversation.map(msg => ({
            role: msg.role,
            content: typeof msg.content === 'string' ? msg.content : `Breed Profile for ${breedData?.name} was displayed.`
        }))
      });

      let botMessageContent = '';
      // Add a placeholder for the bot's message
      setConversation(prev => [...prev, { role: 'bot', content: '' }]);

      const reader = stream.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        botMessageContent += decoder.decode(value, { stream: true });
        // Update the last message (the bot's) in the conversation
        setConversation(prev => {
          const newConversation = [...prev];
          const lastMessage = newConversation[newConversation.length - 1];
          if(lastMessage.role === 'bot') {
            lastMessage.content = botMessageContent;
          }
          return newConversation;
        });
      }
    } catch (err) {
      console.error(err);
      setError('Sorry, the AI assistant encountered an error. Please try again.');
       setConversation(prev => prev.slice(0, -1)); // Remove bot placeholder on error
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      <Header />
      <main className="flex-1 py-12 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8">
            {/* Left Column: Search */}
            <div className="space-y-8">
              <Card className="shadow-lg sticky top-24">
                <CardHeader className="text-center">
                  <div className="flex justify-center items-center mb-4">
                    <BrainCircuit className="w-12 h-12 text-primary" />
                  </div>
                  <CardTitle className="text-3xl md:text-4xl font-headline text-primary">InsureChime AI Assistant</CardTitle>
                  <CardDescription className="text-base md:text-lg">
                    Ask about our insurance plans, or search a dog breed to ask specific health questions.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                            type="text"
                            placeholder="Optional: Type a breed to load its profile"
                            value={breedSearch}
                            onChange={handleBreedSearchChange}
                            className="pl-10"
                        />
                    </div>
                </CardContent>
              </Card>
            </div>
            
            {/* Right Column: Chat Interface */}
            <div className="space-y-8">
                <Card className="shadow-lg h-[70vh] flex flex-col">
                    <CardHeader>
                        <div className="flex items-center gap-3">
                            <Sparkles className="w-6 h-6 text-primary" />
                            <CardTitle>AI Assistant</CardTitle>
                        </div>
                        <CardDescription>Your expert on pet health and insurance.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col gap-4 overflow-hidden">
                       <ScrollArea className="flex-1 pr-4">
                           <div className="space-y-4">
                            {conversation.map((msg, index) => (
                                <div key={index} className={cn("flex items-start gap-3", msg.role === 'user' ? 'justify-end' : '')}>
                                    {msg.role === 'bot' && (
                                        <Avatar className="w-8 h-8 bg-primary/20 text-primary">
                                            <AvatarFallback><Bot size={20} /></AvatarFallback>
                                        </Avatar>
                                    )}
                                     <div className={cn("rounded-lg p-3 max-w-[85%]", msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted')}>
                                        {typeof msg.content === 'string' ? (
                                             <div className="prose prose-sm max-w-none whitespace-pre-wrap">{msg.content}</div>
                                        ) : (
                                            msg.content
                                        )}
                                    </div>
                                    {msg.role === 'user' && (
                                        <Avatar className="w-8 h-8">
                                            <AvatarFallback><User size={20} /></AvatarFallback>
                                        </Avatar>
                                    )}
                                </div>
                            ))}
                             {isLoading && (
                                <div className="flex items-start gap-3">
                                    <Avatar className="w-8 h-8 bg-primary/20 text-primary">
                                        <AvatarFallback><Bot size={20} /></AvatarFallback>
                                    </Avatar>
                                    <div className="rounded-lg p-3 max-w-[85%] bg-muted">
                                        <Loader2 className="h-5 w-5 animate-spin" />
                                    </div>
                                </div>
                            )}
                            {breedLoading && <BreedProfile loading={true} />}
                           </div>
                       </ScrollArea>
                       <form onSubmit={handleChatSubmit} className="flex items-center gap-2 pt-4 border-t">
                            <Input 
                                placeholder="Ask a question..."
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                disabled={isLoading}
                            />
                            <Button type="submit" disabled={!input || isLoading}>
                                {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Ask"}
                            </Button>
                       </form>
                       {error && <Alert variant="destructive" className="mt-4">{error}</Alert>}
                       {breedError && <Alert variant="destructive" className="mt-4">Error loading breed data.</Alert>}
                    </CardContent>
                </Card>
            </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

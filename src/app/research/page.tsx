'use client';

import { useState, useMemo, useEffect, useRef } from 'react';
import { Header } from '@/app/components/header';
import { Footer } from '@/app/components/footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { BrainCircuit, Search, Send, Bot, User, Loader2, Sparkles } from 'lucide-react';
import BreedProfile from '@/app/components/BreedProfile.js';
import { useDogBreed } from '@/hooks/useDogBreed';
import { conversationalResearch } from '@/ai/flows/conversational-research-flow';
import { ScrollArea } from '@/components/ui/scroll-area';

type Message = {
  role: 'user' | 'bot';
  content: string;
};

// A simple debounce function
function debounce<F extends (...args: any[]) => any>(func: F, waitFor: number) {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<F>): void => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), waitFor);
  };
}

export default function ResearchPage() {
  const [breedSearch, setBreedSearch] = useState('');
  const [selectedBreedId, setSelectedBreedId] = useState('');
  const [chatInput, setChatInput] = useState('');
  const [conversation, setConversation] = useState<Message[]>([
    { role: 'bot', content: "Hello! I'm the InsureChime AI Assistant. I can help you with questions about our insurance plans or provide medical research insights. How can I help you today?" }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const { data: breedData, loading: breedLoading, error: breedError } = useDogBreed(selectedBreedId);

  const debouncedSearch = useMemo(
    () => debounce((searchTerm: string) => {
      const termAsId = searchTerm.trim().toLowerCase().replace(/ /g, '_');
      setSelectedBreedId(termAsId);
    }, 500),
    []
  );

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [conversation]);

  const handleBreedSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newSearchTerm = e.target.value;
    setBreedSearch(newSearchTerm);
    debouncedSearch(newSearchTerm);
  };

  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isTyping) return;

    const userMessage: Message = { role: 'user', content: chatInput };
    const currentConversation = [...conversation, userMessage];
    setConversation(currentConversation);
    setChatInput('');
    setIsTyping(true);

    try {
      const stream = await conversationalResearch({
        question: userMessage.content,
        breedContext: breedData ? JSON.stringify(breedData) : undefined,
        history: currentConversation.map(m => ({
            role: m.role,
            content: m.content
        }))
      });

      setConversation(prev => [...prev, { role: 'bot', content: '' }]);
      
      const reader = stream.getReader();
      let botResponse = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        botResponse += value;
        setConversation(prev => {
          const updated = [...prev];
          updated[updated.length - 1] = { role: 'bot', content: botResponse };
          return updated;
        });
      }
    } catch (err) {
      console.error(err);
      setConversation(prev => [...prev, { role: 'bot', content: "I'm sorry, I encountered an error. Please try again." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      <Header />
      <main className="flex-1 py-12 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8 items-start">
          
          {/* Left Column: AI Assistant Chat */}
          <Card className="shadow-lg h-[700px] flex flex-col border-primary/20">
            <CardHeader className="border-b bg-primary/5">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary rounded-lg">
                  <BrainCircuit className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-xl font-headline text-primary">InsureChime AI Assistant</CardTitle>
                  <CardDescription className="text-xs">Policy Expert & Veterinary Researcher</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col p-0 overflow-hidden">
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {conversation.map((msg, i) => (
                    <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[85%] p-3 rounded-lg text-sm ${
                        msg.role === 'user' 
                          ? 'bg-primary text-primary-foreground rounded-tr-none' 
                          : 'bg-muted border rounded-tl-none'
                      }`}>
                        <div className="flex items-center gap-2 mb-1 opacity-70 text-[10px] uppercase font-bold tracking-wider">
                          {msg.role === 'user' ? <User size={12} /> : <Bot size={12} />}
                          {msg.role === 'user' ? 'You' : 'Assistant'}
                        </div>
                        <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                      </div>
                    </div>
                  ))}
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="bg-muted p-3 rounded-lg rounded-tl-none border animate-pulse flex items-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin text-primary" />
                        <span className="text-xs text-muted-foreground">AI is thinking...</span>
                      </div>
                    </div>
                  )}
                  <div ref={scrollRef} />
                </div>
              </ScrollArea>
              
              <div className="p-4 border-t bg-background">
                <form onSubmit={handleChatSubmit} className="flex gap-2">
                  <Input
                    placeholder="Ask about coverage, prices, or health topics..."
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    disabled={isTyping}
                    className="flex-1"
                  />
                  <Button type="submit" disabled={isTyping || !chatInput.trim()}>
                    {isTyping ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  </Button>
                </form>
                <div className="mt-2 flex justify-center">
                   <p className="text-[10px] text-muted-foreground flex items-center gap-1">
                     <Sparkles size={10} className="text-accent" />
                     Powered by Genkit for deterministic AI insurance logic
                   </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Right Column: Breed Knowledge Base */}
          <div className="space-y-8">
            <Card className="shadow-lg border-accent/20">
              <CardHeader className="bg-accent/5 border-b">
                <div className="flex items-center gap-2">
                  <Search className="text-accent w-5 h-5" />
                  <CardTitle className="text-lg">Breed Knowledge Base</CardTitle>
                </div>
                <CardDescription>
                  Search our database to provide context for the AI Assistant.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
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
             {breedError && <p className="text-red-500 text-xs mt-2 px-2">Unable to load breed specific data.</p>}
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
}

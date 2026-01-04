
'use client';

import { useState } from 'react';
import { Header } from '@/app/components/header';
import { Footer } from '@/app/components/footer';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Bot, Send, User } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

type Message = {
  role: 'user' | 'bot';
  content: string;
  avatar?: string;
};

export default function ContactPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'bot',
      content: 'Welcome to InsureChime support! How can I help you today?',
      avatar: 'https://picsum.photos/seed/support/40/40'
    },
    {
      role: 'user',
      content: 'I have a question about my policy.',
    },
    {
      role: 'bot',
      content: 'I can certainly help with that. What is your policy number?',
      avatar: 'https://picsum.photos/seed/support/40/40'
    },
  ]);
  const [input, setInput] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = {
      role: 'user',
      content: input,
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
  };

  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      <Header />
      <main className="flex-1 py-12 md:py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
            <Card className="shadow-lg h-[70vh] flex flex-col">
              <CardHeader className="text-center">
                <CardTitle className="text-3xl font-headline text-primary">Customer Service</CardTitle>
                <CardDescription>We're here to help. Chat with a support agent.</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col gap-4 overflow-hidden">
                <ScrollArea className="flex-1 pr-4">
                  <div className="space-y-6">
                    {messages.map((msg, index) => (
                      <div key={index} className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
                        {msg.role === 'bot' && (
                          <Avatar className="w-8 h-8 border">
                            <AvatarImage src={msg.avatar} alt="Support Agent" />
                            <AvatarFallback><Bot size={20} /></AvatarFallback>
                          </Avatar>
                        )}
                        <div className={`rounded-lg p-3 max-w-[85%] ${msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                          <p className="text-sm">{msg.content}</p>
                        </div>
                        {msg.role === 'user' && (
                          <Avatar className="w-8 h-8">
                            <AvatarFallback><User size={20} /></AvatarFallback>
                          </Avatar>
                        )}
                      </div>
                    ))}
                  </div>
                </ScrollArea>
                <form onSubmit={handleSendMessage} className="flex items-center gap-2 pt-4 border-t">
                  <Input
                    placeholder="Type your message..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                  />
                  <Button type="submit" size="icon">
                    <Send className="h-4 w-4" />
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

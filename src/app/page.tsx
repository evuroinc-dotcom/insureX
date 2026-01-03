
'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Logo } from './components/logo';
import { Header } from './components/header';
import { Footer } from './components/footer';
import { useToast } from '@/hooks/use-toast';

export default function Home() {
  const [email, setEmail] = useState('');
  const { toast } = useToast();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Subscribing with email:', email);
    // Here you would typically call an API to handle the subscription
    toast({
      title: 'Subscribed!',
      description: 'Thanks for joining our newsletter.',
    });
    setEmail('');
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-gradient-to-br from-yellow-50 to-orange-100 text-gray-800">
        <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-20 text-center space-y-8">
          {/* Logo & Hero */}
          <div className="flex justify-center">
            <div className="w-24 h-24 sm:w-32 sm:h-32 p-4 bg-white/50 rounded-full shadow-lg">
                 <Logo className="text-primary" />
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Welcome to InsureChime</h1>
          <p className="text-md sm:text-lg text-gray-600">
            Empowering pet parents with cinematic care, modular claims, and wallet-first reimbursements. A consumer product from Evuro Inc.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-6">
            <Button asChild size="lg" className="text-white font-semibold transition">
              <Link href="/claims/file">
                File a Claim
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-white border-primary text-primary font-semibold hover:bg-orange-50 transition">
              <Link href="/dashboard#claims">
                Track My Claims
              </Link>
            </Button>
          </div>
          
           {/* Newsletter */}
          <div className="pt-8">
            <div className="max-w-md mx-auto text-center">
                <h4 className="font-semibold mb-2 text-gray-700">Stay Updated</h4>
                <p className="text-sm text-gray-500 mb-4">Get pet care tips and exclusive offers delivered to your inbox.</p>
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                <Input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-2 rounded-lg bg-white border-gray-300 text-gray-800 placeholder-gray-500 focus:outline-none focus:border-primary"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <Button type="submit" className="px-6 py-2 bg-gradient-to-r from-orange-500 to-yellow-500 text-white rounded-lg hover:shadow-lg transition font-medium">
                    Subscribe
                </Button>
                </form>
            </div>
          </div>


          {/* Inline Info Squares */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-12">
            <div className="bg-white rounded-xl shadow-md p-6 text-left">
              <h3 className="font-bold text-lg">🧾 Fast Filing</h3>
              <p className="text-sm text-gray-600 mt-2">Submit vet visit claims in minutes with modular forms and smart uploads.</p>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6 text-left">
              <h3 className="font-bold text-lg">💸 Wallet-First</h3>
              <p className="text-sm text-gray-600 mt-2">Get reimbursed directly to your wallet—no paperwork, no delays.</p>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6 text-left">
              <h3 className="font-bold text-lg">🔐 Compliance-Ready</h3>
              <p className="text-sm text-gray-600 mt-2">Built with consent flows, audit trails, and credit reporting logic.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

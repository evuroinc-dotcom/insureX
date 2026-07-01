
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Logo } from './components/logo';
import { Header } from './components/header';
import { Footer } from './components/footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-gradient-to-br from-yellow-50 to-orange-100 text-gray-800">
        <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center space-y-12">
          {/* Logo & Hero Container */}
          <div className="flex justify-center">
            <div className="p-10 sm:p-16 bg-white rounded-[2.5rem] shadow-2xl shadow-orange-200/50 backdrop-blur-sm border border-white/40 transform hover:scale-[1.02] transition-all duration-700 ease-out">
                 <Logo width={320} height={120} />
                 <div className="mt-6 flex flex-col items-center">
                    <div className="h-1 w-12 bg-primary/20 rounded-full mb-4"></div>
                    <p className="text-[10px] tracking-[0.3em] font-bold text-muted-foreground/50 uppercase">Pet health care by EVURO inc</p>
                 </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight font-headline text-gray-900 leading-tight">
              Welcome to <span className="text-primary">InsureChime</span>
            </h1>
            <div className="space-y-6">
              <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed font-medium">
                Empowering pet parents with comprehensive pet health care, modular claims, and wallet-first reimbursements.
              </p>
              
              <div className="py-4 px-6 bg-white/40 backdrop-blur-sm rounded-3xl border border-white/60 inline-block">
                <h2 className="text-xl sm:text-2xl font-bold font-headline text-gray-800">Web3 payment integration with Fiat</h2>
                <p className="text-sm text-muted-foreground mt-1 max-w-lg mx-auto">The ultimate bridge between modern digital assets and traditional currency for your pet's wellness.</p>
              </div>
              
              <p className="text-muted-foreground text-base">A consumer product from Evuro Inc.</p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-5 pt-4">
            <Button asChild size="lg" className="h-16 px-10 text-lg font-bold shadow-2xl shadow-primary/30 hover:shadow-primary/50 transition-all rounded-2xl transform active:scale-95">
              <Link href="/claims/file">
                File a Claim
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-16 px-10 text-lg font-bold bg-white/40 border-primary/20 text-primary hover:bg-orange-50 transition-all rounded-2xl backdrop-blur-sm transform active:scale-95">
              <Link href="/claims/track">
                Track My Claims
              </Link>
            </Button>
          </div>
          
          {/* Inline Info Squares */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-20">
            <Link href="/dashboard?tab=claims" className="bg-white/90 backdrop-blur-md rounded-[2rem] shadow-xl p-10 text-left border border-white hover:border-primary/30 transition-all duration-300 group">
              <div className="w-14 h-14 bg-orange-100/50 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-primary/10 transition-all">
                <span className="text-3xl">🧾</span>
              </div>
              <h3 className="font-bold text-xl font-headline mb-3 text-gray-900">Fast Filling</h3>
              <p className="text-sm text-gray-600 leading-relaxed font-medium">
                Submit vet visit claims in minutes with modular forms and smart uploads.
              </p>
            </Link>
            
            <Link href="/dashboard?tab=wallet" className="bg-white/90 backdrop-blur-md rounded-[2rem] shadow-xl p-10 text-left border border-white hover:border-primary/30 transition-all duration-300 group">
              <div className="w-14 h-14 bg-orange-100/50 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-primary/10 transition-all">
                <span className="text-3xl">💸</span>
              </div>
              <h3 className="font-bold text-xl font-headline mb-3 text-gray-900">Wallet-First</h3>
              <p className="text-sm text-gray-600 leading-relaxed font-medium">
                Get reimbursed directly to your wallet—no paperwork, no delays.
              </p>
            </Link>
            
            <Link href="/law-library" className="bg-white/90 backdrop-blur-md rounded-[2rem] shadow-xl p-10 text-left border border-white hover:border-primary/30 transition-all duration-300 group">
              <div className="w-14 h-14 bg-orange-100/50 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-primary/10 transition-all">
                <span className="text-3xl">🔐</span>
              </div>
              <h3 className="font-bold text-xl font-headline mb-3 text-gray-900">Compliance-Ready</h3>
              <p className="text-sm text-gray-600 leading-relaxed font-medium">
                Built with consent flows, audit trails, and credit reporting logic.
              </p>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

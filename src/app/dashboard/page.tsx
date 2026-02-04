'use client';
import { useState, useEffect } from 'react';
import DashboardHeader from '@/app/components/dashboard-header';
import { ClaimsTab } from '@/app/components/dashboard/claims-tab';
import { RewardsTab } from '@/app/components/dashboard/rewards-tab';
import { WalletTab } from '@/app/components/dashboard/wallet-tab';
import { PetProfileTab } from '@/app/components/dashboard/pet-profile-tab';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CreditCard, Award, ShieldCheck, Loader2, Dog } from 'lucide-react';
import { Footer } from '@/app/components/footer';

export default function DashboardPage() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);


  return (
    <div className="flex flex-col min-h-screen">
      <DashboardHeader />
      <main className="flex-1 p-2 sm:p-4 md:p-8">
        {!isClient ? (
           <div className="flex items-center justify-center h-64">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
                <p className="ml-4 text-muted-foreground">Loading Dashboard...</p>
           </div>
        ) : (
        <Tabs defaultValue="profile" className="w-full max-w-6xl mx-auto">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto">
            <TabsTrigger value="profile" className="flex-col sm:flex-row h-auto gap-1 sm:gap-2 py-2 sm:py-3 text-xs sm:text-base">
              <Dog className="w-4 h-4 sm:w-5 sm:h-5" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="rewards" className="flex-col sm:flex-row h-auto gap-1 sm:gap-2 py-2 sm:py-3 text-xs sm:text-base">
              <Award className="w-4 h-4 sm:w-5 sm:h-5" />
              Rewards
            </TabsTrigger>
            <TabsTrigger value="claims" className="flex-col sm:flex-row h-auto gap-1 sm:gap-2 py-2 sm:py-3 text-xs sm:text-base">
              <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
              Claims
            </TabsTrigger>
            <TabsTrigger value="wallet" className="flex-col sm:flex-row h-auto gap-1 sm:gap-2 py-2 sm:py-3 text-xs sm:text-base">
              <CreditCard className="w-4 h-4 sm:w-5 sm:h-5" />
              Wallet
            </TabsTrigger>
          </TabsList>
          <TabsContent value="profile" className="mt-6">
            <PetProfileTab />
          </TabsContent>
          <TabsContent value="rewards" className="mt-6">
            <RewardsTab />
          </TabsContent>
          <TabsContent value="claims" className="mt-6">
            <ClaimsTab />
          </TabsContent>
          <TabsContent value="wallet" className="mt-6">
            <WalletTab />
          </TabsContent>
        </Tabs>
        )}
      </main>
      <Footer />
    </div>
  );
}

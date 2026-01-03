
'use client';
import { useState, useEffect } from 'react';
import DashboardHeader from '@/app/components/dashboard-header';
import { ClaimsTab } from '@/app/components/dashboard/claims-tab';
import { RewardsTab } from '@/app/components/dashboard/rewards-tab';
import { WalletTab } from '@/app/components/dashboard/wallet-tab';
import { PetProfileTab } from '@/app/components/dashboard/pet-profile-tab';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CreditCard, Award, ShieldCheck, User as ProfileIcon, Loader2 } from 'lucide-react';
import { Footer } from '@/app/components/footer';

export default function DashboardPage() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <DashboardHeader />
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        {!isClient ? (
           <div className="flex items-center justify-center h-64">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
                <p className="ml-4 text-muted-foreground">Loading Dashboard...</p>
           </div>
        ) : (
        <Tabs defaultValue="profile" className="w-full max-w-6xl mx-auto">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto">
            <TabsTrigger value="profile" className="py-2 sm:py-3 text-sm sm:text-base">
              <ProfileIcon className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="rewards" className="py-2 sm:py-3 text-sm sm:text-base">
              <Award className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
              Rewards
            </TabsTrigger>
            <TabsTrigger value="claims" className="py-2 sm:py-3 text-sm sm:text-base">
              <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
              Claims
            </TabsTrigger>
            <TabsTrigger value="wallet" className="py-2 sm:py-3 text-sm sm:text-base">
              <CreditCard className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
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

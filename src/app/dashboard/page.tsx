'use client';
import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import DashboardHeader from '@/app/components/dashboard-header';
import { OverviewTab } from '@/app/components/dashboard/overview-tab';
import { ClaimsTab } from '@/app/components/dashboard/claims-tab';
import { RewardsTab } from '@/app/components/dashboard/rewards-tab';
import { WalletTab } from '@/app/components/dashboard/wallet-tab';
import { PetProfileTab } from '@/app/components/dashboard/pet-profile-tab';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CreditCard, Award, ShieldCheck, Loader2, Dog, LayoutDashboard } from 'lucide-react';
import { Footer } from '@/app/components/footer';

function DashboardContent() {
  const [activeTab, setActiveTab] = useState('overview');
  const searchParams = useSearchParams();

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab && ['overview', 'profile', 'rewards', 'claims', 'wallet'].includes(tab)) {
      setActiveTab(tab);
    }
  }, [searchParams]);

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full max-w-6xl mx-auto">
      <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 h-auto bg-background/50 border">
        <TabsTrigger value="overview" className="flex-col sm:flex-row h-auto gap-1 sm:gap-2 py-2 sm:py-3 text-xs sm:text-base data-[state=active]:bg-primary data-[state=active]:text-white">
          <LayoutDashboard className="w-4 h-4 sm:w-5 sm:h-5" />
          Overview
        </TabsTrigger>
        <TabsTrigger value="profile" className="flex-col sm:flex-row h-auto gap-1 sm:gap-2 py-2 sm:py-3 text-xs sm:text-base data-[state=active]:bg-primary data-[state=active]:text-white">
          <Dog className="w-4 h-4 sm:w-5 sm:h-5" />
          Story Vault
        </TabsTrigger>
        <TabsTrigger value="rewards" className="flex-col sm:flex-row h-auto gap-1 sm:gap-2 py-2 sm:py-3 text-xs sm:text-base data-[state=active]:bg-primary data-[state=active]:text-white">
          <Award className="w-4 h-4 sm:w-5 sm:h-5" />
          Rewards
        </TabsTrigger>
        <TabsTrigger value="claims" className="flex-col sm:flex-row h-auto gap-1 sm:gap-2 py-2 sm:py-3 text-xs sm:text-base data-[state=active]:bg-primary data-[state=active]:text-white">
          <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
          Claims
        </TabsTrigger>
        <TabsTrigger value="wallet" className="flex-col sm:flex-row h-auto gap-1 sm:gap-2 py-2 sm:py-3 text-xs sm:text-base data-[state=active]:bg-primary data-[state=active]:text-white">
          <CreditCard className="w-4 h-4 sm:w-5 sm:h-5" />
          Wallet
        </TabsTrigger>
      </TabsList>
      
      <TabsContent value="overview" className="mt-6">
        <OverviewTab />
      </TabsContent>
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
  );
}

export default function DashboardPage() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <DashboardHeader />
      <main className="flex-1 p-2 sm:p-4 md:p-8 bg-muted/20">
        {!isClient ? (
           <div className="flex items-center justify-center h-64">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
                <p className="ml-4 text-muted-foreground">Loading Dashboard...</p>
           </div>
        ) : (
          <Suspense fallback={
            <div className="flex items-center justify-center h-64">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
                <p className="ml-4 text-muted-foreground">Loading Dashboard...</p>
           </div>
          }>
            <DashboardContent />
          </Suspense>
        )}
      </main>
      <Footer />
    </div>
  );
}

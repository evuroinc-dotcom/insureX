import DashboardHeader from '@/components/dashboard-header';
import { ClaimsTab } from '@/components/dashboard/claims-tab';
import { RewardsTab } from '@/components/dashboard/rewards-tab';
import { WalletTab } from '@/components/dashboard/wallet-tab';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CreditCard, Award, ShieldCheck } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <DashboardHeader />
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        <Tabs defaultValue="rewards" className="w-full max-w-6xl mx-auto">
          <TabsList className="grid w-full grid-cols-3 h-auto">
            <TabsTrigger value="wallet" className="py-3 text-base">
              <CreditCard className="w-5 h-5 mr-2" />
              Wallet
            </TabsTrigger>
            <TabsTrigger value="claims" className="py-3 text-base">
              <ShieldCheck className="w-5 h-5 mr-2" />
              Claims
            </TabsTrigger>
            <TabsTrigger value="rewards" className="py-3 text-base">
              <Award className="w-5 h-5 mr-2" />
              Rewards
            </TabsTrigger>
          </TabsList>
          <TabsContent value="wallet" className="mt-6">
            <WalletTab />
          </TabsContent>
          <TabsContent value="claims" className="mt-6">
            <ClaimsTab />
          </TabsContent>
          <TabsContent value="rewards" className="mt-6">
            <RewardsTab />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

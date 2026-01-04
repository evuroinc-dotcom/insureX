
'use client';
import { useState } from 'react';
import { Header } from '@/app/components/header';
import { Footer } from '@/app/components/footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CheckCircle, Loader, FileClock, XCircle, Hourglass } from 'lucide-react';
import { cn } from '@/lib/utils';

type Status = 'Submitted' | 'Accessed' | 'Processing' | 'Approved' | 'Rejected';

const statusDetails: Record<Status, { icon: React.ElementType; color: string; description: string }> = {
  'Submitted': { icon: FileClock, color: 'text-blue-500', description: 'Your claim has been received.' },
  'Accessed': { icon: Hourglass, color: 'text-yellow-500', description: 'An agent has started reviewing your claim.' },
  'Processing': { icon: Loader, color: 'text-yellow-500', description: 'Your claim is being processed.' },
  'Approved': { icon: CheckCircle, color: 'text-green-500', description: 'Your claim has been approved.' },
  'Rejected': { icon: XCircle, color: 'text-red-500', description: 'Your claim has been rejected.' },
};

const claimTimeline: { status: Status; date: string }[] = [
    { status: 'Submitted', date: '2024-10-26' },
    { status: 'Accessed', date: '2024-10-27' },
    { status: 'Processing', date: '2024-10-28' },
    { status: 'Approved', date: '2024-10-29' },
];


export default function TrackClaimPage() {
  const [claimId, setClaimId] = useState('');
  const [trackedClaimId, setTrackedClaimId] = useState<string | null>(null);

  const handleTrackClaim = (e: React.FormEvent) => {
    e.preventDefault();
    if (claimId) {
      setTrackedClaimId(claimId);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-gradient-to-br from-[#fdf6ee] to-[#f5e9d8] p-4 sm:p-6 md:p-8">
        <div className="max-w-2xl mx-auto">
          <Card className="p-6 sm:p-8 bg-white rounded-xl shadow-lg">
            <CardHeader className="text-center p-0 mb-6">
              <CardTitle className="text-2xl sm:text-3xl font-bold">Track Your Claim</CardTitle>
              <CardDescription>Enter your claim ID to see real-time updates.</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <form onSubmit={handleTrackClaim} className="flex flex-col sm:flex-row gap-2 mb-8">
                <Input
                  type="text"
                  placeholder="Enter Claim ID (e.g., CLM-002)"
                  value={claimId}
                  onChange={(e) => setClaimId(e.target.value)}
                  className="h-12 text-base"
                />
                <Button type="submit" className="h-12 text-base" disabled={!claimId}>
                  Track
                </Button>
              </form>

              {trackedClaimId && (
                <div>
                  <h3 className="text-lg font-semibold mb-4">Status for Claim: <span className="font-mono text-primary">{trackedClaimId}</span></h3>
                  <div className="relative pl-6">
                    {/* Vertical line */}
                    <div className="absolute left-[36px] top-0 bottom-0 w-0.5 bg-border -translate-x-1/2"></div>
                    
                    {claimTimeline.map((item, index) => {
                      const Icon = statusDetails[item.status].icon;
                      const color = statusDetails[item.status].color;
                      const isLast = index === claimTimeline.length - 1;

                      return (
                        <div key={index} className="flex items-start gap-4 mb-8">
                          <div className={cn("flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center bg-background border-2 z-10", isLast ? 'border-primary' : 'border-border')}>
                            <Icon className={cn("w-5 h-5", isLast ? color : 'text-muted-foreground')} />
                          </div>
                          <div className="pt-2">
                            <p className={cn("font-semibold", isLast && 'text-primary')}>{item.status}</p>
                            <p className="text-sm text-muted-foreground">{statusDetails[item.status].description}</p>
                            <p className="text-xs text-muted-foreground mt-1">{item.date}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}

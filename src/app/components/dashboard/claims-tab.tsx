import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileUp, ShieldCheck } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { ClaimStatus } from '@/app/components/claim-status';

const claims: {id: string; date: string; amount: string; description: string; status: 'paid' | 'pending' | 'denied'}[] = [
  {
    id: 'CLM-001',
    date: '2023-10-26',
    amount: '$350.00',
    description: 'Emergency Vet Visit',
    status: 'paid',
  },
  {
    id: 'CLM-002',
    date: '2023-11-04',
    amount: '$120.00',
    description: 'Annual Vaccination',
    status: 'pending',
  },
  {
    id: 'CLM-003',
    date: '2023-12-12',
    amount: '$75.00',
    description: 'Grooming & Nail Trim',
    status: 'denied',
  },
  {
    id: 'CLM-004',
    date: '2024-01-08',
    amount: '$200.00',
    description: 'Travel Coverage – Flight Delay',
    status: 'paid',
  },
  {
    id: 'CLM-005',
    date: '2024-02-14',
    amount: '$500.00',
    description: 'Surgery Co-pay',
    status: 'pending',
  },
  {
    id: 'CLM-006',
    date: '2024-03-21',
    amount: '$60.00',
    description: 'Behavioral Training Session',
    status: 'paid',
  },
  {
    id: 'CLM-007',
    date: '2024-04-10',
    amount: '$90.00',
    description: 'Grief Support Activation',
    status: 'paid',
  },
];

export function ClaimsTab() {
  return (
    <div className="grid gap-8 md:grid-cols-3">
      <div className="md:col-span-1">
        <Card className="h-full">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">New Claim</CardTitle>
            <CardDescription>Submit a new claim for review.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-muted-foreground/30 p-8 text-center h-48">
                <FileUp className="w-10 h-10 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Drag & drop your vet invoice here, or click to upload.</p>
                <Button variant="secondary">Upload Invoice</Button>
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="md:col-span-2">
        <Card>
          <CardHeader>
             <div className="flex items-center gap-4">
              <ShieldCheck className="w-8 h-8 text-accent" />
              <div>
                <CardTitle className="font-headline text-2xl">Claim History</CardTitle>
                <CardDescription>Track the status of all your submitted claims.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {claims.map((claim, index) => (
                <div key={claim.id}>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center py-4">
                    <div className="md:col-span-1">
                      <p className="font-semibold">{claim.description}</p>
                      <p className="text-sm text-muted-foreground">{claim.id} &middot; {claim.date}</p>
                    </div>
                    <div className="md:col-span-2 flex justify-between items-center">
                        <p className="font-mono text-lg font-semibold">{claim.amount}</p>
                        <ClaimStatus status={claim.status} />
                    </div>
                  </div>
                  {index < claims.length - 1 && <Separator />}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

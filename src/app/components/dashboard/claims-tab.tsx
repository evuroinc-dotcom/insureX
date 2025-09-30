import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileUp, ShieldCheck } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { ClaimStatus } from '@/app/components/claim-status';

const claims: {id: string; date: string; amount: string; description: string; status: 'paid' | 'verified' | 'processing' | 'denied'}[] = [
  { id: 'CLM-001', date: '2023-10-26', amount: '$350.00', description: 'Emergency Vet Visit', status: 'paid' },
  { id: 'CLM-002', date: '2023-11-15', amount: '$85.50', description: 'Annual Check-up', status: 'verified' },
  { id: 'CLM-003', date: '2023-11-28', amount: '$120.00', description: 'Medication Refill', status: 'processing' },
  { id: 'CLM-004', date: '2023-09-10', amount: '$500.00', description: 'Allergy Testing', status: 'denied' },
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


'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileUp, ShieldCheck, PlusCircle, Trash2, HeartPulse } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { ClaimStatus } from '@/app/components/claim-status';
import { ClaimForm } from './claim-form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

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
];

export function ClaimsTab() {
  const [conditions, setConditions] = useState<string[]>(['Allergies', 'Arthritis']);
  const [newCondition, setNewCondition] = useState('');
  const { toast } = useToast();

  const handleAddCondition = () => {
    if (newCondition.trim() === '') return;
    setConditions(prev => [...prev, newCondition.trim()]);
    setNewCondition('');
    toast({
        title: "Medical Condition Added",
        description: `${newCondition.trim()} has been added to the medical history.`,
    });
  };
  
  const handleRemoveCondition = (index: number) => {
    const conditionToRemove = conditions[index];
    setConditions(prev => prev.filter((_, i) => i !== index));
     toast({
        title: "Medical Condition Removed",
        description: `${conditionToRemove} has been removed from the medical history.`,
    });
  };

  return (
    <div className="grid gap-8 md:grid-cols-2">
      {/* Left Column */}
      <div className="space-y-8">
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
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center py-4">
                    <div className="sm:col-span-2">
                      <p className="font-semibold">{claim.description}</p>
                      <p className="text-sm text-muted-foreground">{claim.id} &middot; {claim.date}</p>
                    </div>
                    <div className="sm:col-span-1 flex justify-between sm:justify-end items-center gap-4">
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

      {/* Right Column */}
      <div className="space-y-8">
        <Card>
            <CardHeader>
                <div className="flex items-center gap-4">
                    <HeartPulse className="w-8 h-8 text-destructive" />
                    <div>
                        <CardTitle className="font-headline text-2xl">Medical History</CardTitle>
                        <CardDescription>Keep a record of your pet's conditions.</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex gap-2">
                    <Input 
                        placeholder="Add a new condition..."
                        value={newCondition}
                        onChange={(e) => setNewCondition(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAddCondition()}
                    />
                    <Button onClick={handleAddCondition}>
                        <PlusCircle className="mr-2 h-4 w-4" /> Add
                    </Button>
                </div>
                <div className="space-y-2">
                    {conditions.length > 0 ? (
                        conditions.map((condition, index) => (
                            <div key={index} className="flex items-center justify-between p-2 bg-muted/50 rounded-md">
                                <span className="text-sm">{condition}</span>
                                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleRemoveCondition(index)}>
                                    <Trash2 className="h-4 w-4 text-destructive" />
                                </Button>
                            </div>
                        ))
                    ) : (
                        <p className="text-sm text-muted-foreground text-center py-4">No medical conditions listed.</p>
                    )}
                </div>
            </CardContent>
        </Card>
        <Card className="h-full">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">New Claim</CardTitle>
            <CardDescription>Submit a new claim for review and reimbursement.</CardDescription>
          </CardHeader>
          <CardContent>
            <ClaimForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

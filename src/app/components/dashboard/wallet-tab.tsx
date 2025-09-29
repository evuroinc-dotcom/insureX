'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Wallet } from 'lucide-react';

export function WalletTab() {
  const [autoDebit, setAutoDebit] = useState(true);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-4">
          <Wallet className="w-8 h-8 text-primary" />
          <div>
            <CardTitle className="font-headline text-2xl">My Wallet</CardTitle>
            <CardDescription>Manage your balance and payment settings.</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6 pt-2">
        <div className="p-6 rounded-lg bg-muted flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Current Balance</p>
            <p className="text-4xl font-bold font-headline text-foreground">$150.00</p>
          </div>
          <p className="text-sm text-muted-foreground">USDC</p>
        </div>
        <div className="flex items-center justify-between rounded-lg border p-4">
          <div className="space-y-0.5">
            <Label htmlFor="auto-debit" className="text-base">Auto-Debit Enabled</Label>
            <p className="text-sm text-muted-foreground">
              Premiums deducted monthly. Rewards deposited instantly.
            </p>
          </div>
          <Switch
            id="auto-debit"
            checked={autoDebit}
            onCheckedChange={setAutoDebit}
            aria-label="Toggle auto-debit"
          />
        </div>
      </CardContent>
    </Card>
  );
}

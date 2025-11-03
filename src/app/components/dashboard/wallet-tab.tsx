'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Wallet, Link as LinkIcon, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function WalletTab() {
  const [autoDebit, setAutoDebit] = useState(true);
  const [linkedWallet, setLinkedWallet] = useState<string | null>('0x1234...AbCd');

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-4">
          <Wallet className="w-8 h-8 text-primary" />
          <div>
            <CardTitle className="font-headline text-2xl">My Wallet</CardTitle>
            <CardDescription>Manage your balance, payments, and linked crypto accounts.</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6 pt-2">
        <div className="p-6 rounded-lg bg-muted flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Current Balance</p>
            <p className="text-4xl font-bold font-headline text-foreground">$150.00</p>
          </div>
          <p className="text-sm font-semibold text-muted-foreground bg-background/50 px-3 py-1 rounded-full">USDC</p>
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
        
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Linked Crypto Account</CardTitle>
            <CardDescription>Connect your wallet to pay premiums and receive claim reimbursements directly.</CardDescription>
          </CardHeader>
          <CardContent>
            {linkedWallet ? (
               <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <p className="font-mono text-sm text-green-800">{linkedWallet}</p>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => setLinkedWallet(null)}>Unlink</Button>
              </div>
            ) : (
                <div className="flex flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-muted-foreground/30 p-8 text-center">
                    <p className="text-muted-foreground">No wallet linked.</p>
                    <Button onClick={() => setLinkedWallet('0x1234...AbCd')}>
                        <LinkIcon className="mr-2 h-4 w-4" />
                        Link Crypto Wallet
                    </Button>
                </div>
            )}
          </CardContent>
        </Card>

      </CardContent>
    </Card>
  );
}

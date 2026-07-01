
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Wallet, Link as LinkIcon, CheckCircle, CreditCard, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { getWeb3Provider } from '@/lib/web3';
import Script from 'next/script';

declare global {
  interface Window {
    paypal: any;
  }
}

export function WalletTab() {
  const [autoDebit, setAutoDebit] = useState(true);
  const [linkedWallet, setLinkedWallet] = useState<string | null>(null);
  const [isWeb3Loading, setIsWeb3Loading] = useState(false);
  const [isStripeLoading, setIsStripeLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const savedAddress = localStorage.getItem('linked_wallet_address');
    if (savedAddress) {
      setLinkedWallet(savedAddress);
    }
  }, []);

  const handleConnectWallet = async () => {
    setIsWeb3Loading(true);
    try {
      const ethereum = getWeb3Provider();
      const addresses = await ethereum.request({ method: 'eth_requestAccounts' }) as string[];
      
      if (addresses && addresses.length > 0) {
        const address = addresses[0];
        setLinkedWallet(address);
        localStorage.setItem('linked_wallet_address', address);
        toast({
          title: 'Wallet Connected!',
          description: `Linked to ${address.substring(0, 6)}...${address.substring(address.length - 4)}`,
        });
      }
    } catch (error: any) {
      console.error('Wallet connection error:', error);
      toast({
        variant: 'destructive',
        title: 'Connection Failed',
        description: error.message || 'Could not connect to Coinbase Wallet.',
      });
    } finally {
      setIsWeb3Loading(false);
    }
  };

  const handleUnlinkWallet = () => {
    setLinkedWallet(null);
    localStorage.removeItem('linked_wallet_address');
    toast({
      title: 'Wallet Unlinked',
      description: 'Your Web3 wallet has been disconnected.',
    });
  };

  const handleStripeCheckout = async () => {
    setIsStripeLoading(true);
    try {
        const response = await fetch('/api/stripe/checkout', {
            method: 'POST',
        });
        const { url } = await response.json();
        if(!response.ok || !url) throw new Error('Payment initialization failed.');
        window.location.href = url;
    } catch (error: any) {
        toast({ variant: 'destructive', title: 'Payment Error', description: error.message });
        setIsStripeLoading(false);
    }
  };

  const initPayPal = () => {
    if (window.paypal) {
      window.paypal.Buttons({
        createOrder: async () => {
          try {
            const response = await fetch("/api/paypal/create-order", { method: "POST" });
            const orderData = await response.json();
            return orderData.id;
          } catch (error) {
            console.error(error);
            toast({ variant: "destructive", title: "PayPal Error", description: "Could not create order." });
          }
        },
        onApprove: async (data: any) => {
          try {
            const response = await fetch("/api/paypal/capture-order", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ orderID: data.orderID }),
            });
            const orderData = await response.json();
            if (orderData.status === "COMPLETED") {
              toast({ title: "Payment Successful!", description: "Your wallet has been funded via PayPal." });
            }
          } catch (error) {
            console.error(error);
            toast({ variant: "destructive", title: "Capture Error", description: "Payment was not captured." });
          }
        },
      }).render("#paypal-button-container");
    }
  };

  return (
    <Card>
      <Script 
        src={`https://www.paypal.com/sdk/js?client-id=${process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || 'test'}&currency=USD`} 
        onLoad={initPayPal}
      />
      <CardHeader>
        <div className="flex items-center gap-4">
          <Wallet className="w-8 h-8 text-primary" />
          <div>
            <CardTitle className="font-headline text-2xl">My Wallet</CardTitle>
            <CardDescription>Manage your balance, payments, and funding methods.</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6 pt-2">
        <div className="p-6 rounded-lg bg-muted flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Current Balance</p>
            <p className="text-4xl font-bold font-headline text-foreground">$150.00</p>
          </div>
          <p className="text-sm font-semibold text-muted-foreground bg-background/50 px-3 py-1 rounded-full">USDC / USD</p>
        </div>
        
        <div className="flex items-center justify-between rounded-lg border p-4">
          <div className="space-y-0.5">
            <Label htmlFor="auto-debit" className="text-base">Auto-Debit Enabled</Label>
            <p className="text-sm text-muted-foreground">Premiums deducted monthly. Rewards deposited instantly.</p>
          </div>
          <Switch id="auto-debit" checked={autoDebit} onCheckedChange={setAutoDebit} />
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Funding Methods</CardTitle>
            <CardDescription>Fund your policy with crypto or traditional currency.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6">
             <div className="p-4 bg-muted/50 rounded-lg">
                 <h4 className="font-semibold mb-2">Fund with Crypto (Web3 Gateway)</h4>
                 <p className="text-sm text-muted-foreground mb-4">Use the secure InsureChime gateway for on-chain reimbursements.</p>
                {linkedWallet ? (
                   <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <p className="font-mono text-xs text-green-800 truncate">{linkedWallet}</p>
                      </div>
                      <Button variant="ghost" size="sm" onClick={handleUnlinkWallet}>Unlink</Button>
                  </div>
                ) : (
                    <Button onClick={handleConnectWallet} disabled={isWeb3Loading} className="w-full sm:w-auto">
                        {isWeb3Loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <LinkIcon className="mr-2 h-4 w-4" />}
                        Connect Coinbase Wallet
                    </Button>
                )}
             </div>
             
             <div className="grid gap-4 sm:grid-cols-2">
                <div className="p-4 bg-muted/50 rounded-lg flex flex-col justify-between">
                    <div>
                        <h4 className="font-semibold mb-1">Fund with Card</h4>
                        <p className="text-xs text-muted-foreground mb-4">Secure credit/debit payments via Stripe.</p>
                    </div>
                    <Button variant="secondary" onClick={handleStripeCheckout} disabled={isStripeLoading} className="w-full">
                        {isStripeLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <CreditCard className="mr-2 h-4 w-4" />}
                        Stripe Checkout
                    </Button>
                </div>
                
                <div className="p-4 bg-muted/50 rounded-lg">
                    <h4 className="font-semibold mb-1">Fund with PayPal</h4>
                    <p className="text-xs text-muted-foreground mb-3">Pay via PayPal or Pay Later options.</p>
                    <div id="paypal-button-container" className="min-h-[40px]"></div>
                </div>
             </div>
          </CardContent>
        </Card>
      </CardContent>
    </Card>
  );
}

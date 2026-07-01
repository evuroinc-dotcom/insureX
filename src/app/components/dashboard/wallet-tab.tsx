
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Wallet, Link as LinkIcon, CheckCircle, CreditCard, Loader2, Sparkles } from 'lucide-react';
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

  const PAYPAL_CLIENT_ID = "AQ9wBzuzodTcNID_aMhG2Ztib0Xfu5WjpiwoW90bScZqAZ2xk0WewO5Hu72ZaHfk0wgfLttVZF6YvHWF";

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
        const data = await response.json();
        if(!response.ok || !data.url) throw new Error(data.error?.message || 'Payment initialization failed.');
        window.location.href = data.url;
    } catch (error: any) {
        toast({ variant: 'destructive', title: 'Payment Error', description: error.message });
        setIsStripeLoading(false);
    }
  };

  const initPayPal = () => {
    if (window.paypal) {
      // Clear existing buttons to avoid duplicate renders
      const container = document.getElementById('paypal-button-container');
      const plContainer = document.getElementById('paypal-paylater-container');
      if (container) container.innerHTML = '';
      if (plContainer) plContainer.innerHTML = '';

      // Main Checkout Button
      window.paypal.Buttons({
        style: {
          layout: 'vertical',
          color: 'gold',
          shape: 'rect',
          label: 'checkout'
        },
        createOrder: async function () {
          try {
            const response = await fetch("/api/paypal/create-order", { 
              method: "POST",
              headers: { "Content-Type": "application/json" }
            });
            const orderData = await response.json();
            if (orderData.id) {
              return orderData.id;
            } else {
              const errorDetail = orderData?.details?.[0];
              const errorMessage = errorDetail
                ? `${errorDetail.issue} ${errorDetail.description}`
                : 'Order creation failed';
              throw new Error(errorMessage);
            }
          } catch (error: any) {
            console.error(error);
            toast({ variant: "destructive", title: "PayPal Error", description: error.message || "Could not create order." });
            throw error;
          }
        },
        onApprove: async function (data: any, actions: any) {
          try {
            const response = await fetch("/api/paypal/capture-order", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ orderID: data.orderID }),
            });
            const orderData = await response.json();
            
            const errorDetail = orderData?.details?.[0];

            if (errorDetail?.issue === 'INSTRUMENT_DECLINED') {
              return actions.restart(); // Allow buyer to pick another method
            } else if (errorDetail) {
              throw new Error(errorDetail.description);
            } else if (!orderData.purchase_units) {
              throw new Error(JSON.stringify(orderData));
            } else {
              toast({ title: "Payment Successful!", description: "Your financial vault has been funded." });
              console.log('PayPal Transaction completed:', orderData.purchase_units[0].payments.captures[0]);
            }
          } catch (error: any) {
            console.error(error);
            toast({ variant: "destructive", title: "Capture Error", description: error.message || "Payment was not captured." });
          }
        },
        onError: (err: any) => {
            console.error('PayPal Checkout Error:', err);
            toast({ variant: 'destructive', title: 'Payment Failed', description: 'PayPal checkout encountered a runtime error.' });
        }
      }).render("#paypal-button-container");

      // Pay Later Button
      window.paypal.Buttons({
        fundingSource: window.paypal.FUNDING.PAYLATER,
        style: {
          layout: 'vertical',
          color: 'blue',
          shape: 'rect',
          label: 'paylater'
        },
        createOrder: async () => {
          const response = await fetch("/api/paypal/create-order", { method: "POST" });
          const orderData = await response.json();
          return orderData.id;
        },
        onApprove: async (data: any) => {
          const response = await fetch("/api/paypal/capture-order", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ orderID: data.orderID }),
          });
          const orderData = await response.json();
          if (orderData.status === "COMPLETED") {
            toast({ title: "Pay Later Approved!", description: "Vault funding complete." });
          }
        },
        onError: (err: any) => {
          console.error('PayPal Pay Later Error:', err);
        }
      }).render("#paypal-paylater-container");
    }
  };

  return (
    <Card className="border-none shadow-none bg-transparent">
      <Script 
        src={`https://www.paypal.com/sdk/js?client-id=${PAYPAL_CLIENT_ID}&currency=USD&enable-funding=paylater`} 
        onLoad={initPayPal}
      />
      <CardHeader className="px-0">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-primary/10 rounded-2xl">
            <Wallet className="w-8 h-8 text-primary" />
          </div>
          <div>
            <CardTitle className="font-headline text-3xl font-bold tracking-tight">Financial Vault</CardTitle>
            <CardDescription className="text-base font-medium">Manage your premiums, reimbursements, and funding sources.</CardDescription>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-8 px-0 pt-4">
        {/* Balance Display */}
        <div className="p-8 rounded-[2.5rem] bg-white border shadow-xl shadow-primary/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <Wallet className="w-32 h-32 rotate-12" />
          </div>
          <div className="z-10">
            <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-1">Available Balance</p>
            <div className="flex items-baseline gap-2">
                <p className="text-5xl font-bold font-headline text-foreground">$150.00</p>
                <span className="text-xl font-medium text-muted-foreground">USD</span>
            </div>
          </div>
          <div className="flex flex-col gap-2 z-10 w-full sm:w-auto">
             <div className="flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full border border-green-100 text-xs font-bold">
                <CheckCircle className="w-3 h-3" /> Fully Funded
             </div>
             <p className="text-[10px] font-bold text-muted-foreground uppercase text-center sm:text-right px-2 tracking-tighter">Settles in USDC/USD</p>
          </div>
        </div>
        
        {/* Auto Debit Settings */}
        <div className="flex items-center justify-between rounded-[2rem] border bg-white p-6 shadow-sm">
          <div className="space-y-1">
            <Label htmlFor="auto-debit" className="text-lg font-bold font-headline">Auto-Debit Intelligence</Label>
            <p className="text-sm text-muted-foreground font-medium italic">"Set and forget. Premiums are handled, rewards are instant."</p>
          </div>
          <Switch id="auto-debit" checked={autoDebit} onCheckedChange={setAutoDebit} className="data-[state=checked]:bg-primary" />
        </div>
        
        {/* Funding Methods */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Crypto Section */}
            <Card className="rounded-[2rem] border-primary/10 shadow-lg overflow-hidden flex flex-col">
              <CardHeader className="bg-primary/5 border-b">
                <CardTitle className="text-xl font-bold font-headline flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-primary" /> Web3 Gateway
                </CardTitle>
                <CardDescription>On-chain reimbursements via Coinbase.</CardDescription>
              </CardHeader>
              <CardContent className="p-6 flex-1 flex flex-col justify-center">
                 <p className="text-sm text-muted-foreground mb-6 font-medium">Link your wallet for instant, gas-optimized claims processing on the EVURO network.</p>
                {linkedWallet ? (
                   <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-2xl">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-green-500 rounded-full">
                           <CheckCircle className="w-4 h-4 text-white" />
                        </div>
                        <p className="font-mono text-xs font-bold text-green-800 truncate">{linkedWallet}</p>
                      </div>
                      <Button variant="ghost" size="sm" onClick={handleUnlinkWallet} className="text-green-700 hover:text-green-800 hover:bg-green-100 font-bold">Unlink</Button>
                  </div>
                ) : (
                    <Button onClick={handleConnectWallet} disabled={isWeb3Loading} className="w-full h-14 rounded-2xl text-lg font-bold shadow-lg shadow-primary/20">
                        {isWeb3Loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <LinkIcon className="mr-2 h-5 w-5" />}
                        Connect Coinbase Wallet
                    </Button>
                )}
              </CardContent>
            </Card>

            {/* Fiat Section */}
            <Card className="rounded-[2rem] border-accent/20 shadow-lg overflow-hidden flex flex-col">
              <CardHeader className="bg-accent/5 border-b">
                <CardTitle className="text-xl font-bold font-headline flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-accent" /> Fiat Funding
                </CardTitle>
                <CardDescription>Standard payment processing.</CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="space-y-4">
                    <Button variant="outline" onClick={handleStripeCheckout} disabled={isStripeLoading} className="w-full h-12 rounded-xl border-2 hover:bg-muted/50 font-bold transition-all">
                        {isStripeLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <CreditCard className="mr-2 h-4 w-4" />}
                        Fund with Card (Stripe)
                    </Button>
                    
                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t" />
                        </div>
                        <div className="relative flex justify-center text-[10px] uppercase font-bold">
                            <span className="bg-card px-2 text-muted-foreground tracking-widest">Premium Checkout</span>
                        </div>
                    </div>

                    <div className="space-y-3">
                         <div id="paypal-button-container" className="min-h-[45px]"></div>
                         <div id="paypal-paylater-container" className="min-h-[45px]"></div>
                    </div>
                </div>
              </CardContent>
            </Card>
        </div>
      </CardContent>
    </Card>
  );
}

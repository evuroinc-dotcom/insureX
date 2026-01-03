
'use client';

import { useState } from 'react';
import { Header } from '@/app/components/header';
import { Footer } from '@/app/components/footer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { BrainCircuit, Loader2, Sparkles } from 'lucide-react';
import { marketAnalyst, type MarketAnalystOutput } from '@/ai/flows/market-analyst-flow';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';


const comparisonData = [
    { feature: 'Monthly Cost', basic: 'From $25', standard: 'From $45', premium: 'From $75' },
    { feature: 'Annual Limit', basic: '$5,000', standard: '$10,000', premium: '$20,000' },
    { feature: 'Reimbursement', basic: '70%', standard: '80%', premium: '90%' },
    { feature: 'Annual Deductible', basic: '$500', standard: '$250', premium: '$100' },
    { feature: 'Accidents', basic: '✅', standard: '✅', premium: '✅' },
    { feature: 'Illnesses', basic: '✅', standard: '✅', premium: '✅' },
    { feature: 'Hereditary Conditions', basic: '✅', standard: '✅', premium: '✅' },
    { feature: 'Chronic Conditions', basic: '✅', standard: '✅', premium: '✅' },
    { feature: 'Cancer Treatment', basic: '✅', standard: '✅', premium: '✅' },
    { feature: 'Emergency Care', basic: '✅', standard: '✅', premium: '✅' },
    { feature: 'Specialty Care', basic: '❌', standard: '✅', premium: '✅' },
    { feature: 'Alternative Therapy', basic: '❌', standard: '❌', premium: '✅' },
    { feature: 'Behavioral Therapy', basic: '❌', standard: '❌', premium: '✅' },
    { feature: 'Dental Illness', basic: '❌', standard: '✅', premium: '✅' },
    { feature: 'Wellness Add-On', basic: 'Optional +$15', standard: 'Optional +$25', premium: 'Optional +$40' },
];

export default function ComparePlansPage() {
    const [marketData, setMarketData] = useState<MarketAnalystOutput | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleMarketAnalysis = async () => {
        setIsLoading(true);
        setError(null);
        setMarketData(null);
        try {
            const data = await marketAnalyst({
                topic: "Compare our pet insurance plans (Basic, Standard, Premium) against typical market averages for similar tiers of coverage.",
            });
            setMarketData(data);
        } catch (err) {
            console.error(err);
            setError("Sorry, the market analysis could not be completed at this time.");
        }
        setIsLoading(false);
    };

  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      <Header />
      <main className="flex-1">
        <div className="py-16 md:py-24">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h1 className="text-4xl md:text-6xl font-extrabold font-headline text-yellow-900 mb-4">
                    Compare Our Plans
                </h1>
                <p className="text-lg md:text-xl text-yellow-700 max-w-3xl mx-auto">
                    Find the perfect balance of coverage and cost. Choose the plan that best fits your pet's needs and your budget.
                </p>
                <Button size="lg" className="mt-8 text-lg">Find your perfect plan →</Button>
            </div>
        </div>
        
        <div className="pb-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <Card className="shadow-lg">
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[250px] font-bold text-lg">Feature</TableHead>
                                    <TableHead className="text-center font-bold text-lg">Basic Plan</TableHead>
                                    <TableHead className="text-center bg-yellow-50 rounded-t-lg font-bold text-lg text-primary">Standard Plan</TableHead>
                                    <TableHead className="text-center font-bold text-lg">Premium Plan</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {comparisonData.map((row, index) => (
                                    <TableRow key={index} className="text-base">
                                        <TableCell className="font-semibold">{row.feature}</TableCell>
                                        <TableCell className="text-center">{row.basic}</TableCell>
                                        <TableCell className="text-center font-medium bg-yellow-50">{row.standard}</TableCell>
                                        <TableCell className="text-center">{row.premium}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </div>

        <div className="pb-16">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <Card className="text-center p-6 md:p-8 bg-gradient-to-br from-primary/10 to-yellow-100/20 shadow-lg">
                    <BrainCircuit className="mx-auto h-12 w-12 text-primary mb-4" />
                    <h2 className="text-2xl md:text-3xl font-bold font-headline mb-3">See How We Compare</h2>
                    <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                        Click the button below and our AI will analyze current market data to show you how our plans stack up against industry averages for cost and coverage.
                    </p>
                    <Button onClick={handleMarketAnalysis} disabled={isLoading} size="lg">
                        {isLoading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Analyzing Market Data...
                            </>
                        ) : (
                             <>
                                <Sparkles className="mr-2 h-4 w-4" />
                                Run AI Market Analysis
                             </>
                        )}
                    </Button>
                </Card>

                {error && <Alert variant="destructive" className="mt-6">{error}</Alert>}

                {marketData && (
                    <Card className="mt-8 shadow-lg">
                        <CardContent className="p-6">
                            <h3 className="text-xl font-bold font-headline text-center mb-4">AI Market Analysis Results</h3>
                            <Alert>
                                <AlertTitle className="font-bold flex items-center gap-2">
                                    <Sparkles className="h-4 w-4" />
                                    AI-Generated Summary
                                </AlertTitle>
                                <AlertDescription className="mt-2">
                                    {marketData.overallSummary}
                                </AlertDescription>
                            </Alert>
                             <Table className="mt-4">
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Plan</TableHead>
                                        <TableHead>InsureChime Average</TableHead>
                                        <TableHead>Market Average</TableHead>
                                        <TableHead>Key Difference</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {marketData.planComparisons.map((plan, index) => (
                                        <TableRow key={index}>
                                            <TableCell className="font-semibold">{plan.planName}</TableCell>
                                            <TableCell>{plan.ourPrice}</TableCell>
                                            <TableCell>{plan.marketAveragePrice}</TableCell>
                                            <TableCell>{plan.difference}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

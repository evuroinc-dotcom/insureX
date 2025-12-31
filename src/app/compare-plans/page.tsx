
import { Header } from '@/app/components/header';
import { Footer } from '@/app/components/footer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default function ComparePlansPage() {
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
                                    <TableHead className="w-[250px]">Feature</TableHead>
                                    <TableHead className="text-center">Basic Plan</TableHead>
                                    <TableHead className="text-center bg-yellow-50 rounded-t-lg">Standard Plan</TableHead>
                                    <TableHead className="text-center">Premium Plan</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {comparisonData.map((row, index) => (
                                    <TableRow key={index}>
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
      </main>
      <Footer />
    </div>
  );
}

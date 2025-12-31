
import { Header } from '@/app/components/header';
import { Footer } from '@/app/components/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default function MultiPetInsurancePage() {
  const benefits = [
    { title: '10% Discount', description: 'on each additional pet after the first' },
    { title: 'One Account', description: 'to manage all your pets' },
    { title: 'Consolidated Billing', description: 'for easy payment tracking' },
    { title: 'Family Dashboard', description: 'to view all pets at once' },
    { title: 'Loyalty Rewards', description: 'for long-term customers' },
  ];

  const savings = [
    { pets: '1 Pet', cost: '$45/month', discount: '-', annual: '-' },
    { pets: '2 Pets', cost: '$85/month', discount: '$5/month', annual: '$60/year' },
    { pets: '3 Pets', cost: '$122/month', discount: '$14/month', annual: '$168/year' },
    { pets: '4 Pets', cost: '$155/month', discount: '$25/month', annual: '$300/year' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      <Header />
      <main className="flex-1">
        <div className="bg-gradient-to-b from-yellow-100 to-white py-16 md:py-24">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h1 className="text-4xl md:text-6xl font-extrabold font-headline text-yellow-900 mb-4">
                    More Pets, More Savings
                </h1>
                <p className="text-lg md:text-xl text-yellow-700 max-w-3xl mx-auto">
                    Covering multiple furry family members? Get up to 10% off when you insure 2 or more pets under one household. Simple management, comprehensive coverage, maximum savings.
                </p>
                <Button size="lg" className="mt-8 text-lg">Calculate your multi-pet savings →</Button>
            </div>
        </div>
        
        <div className="py-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold font-headline text-center mb-12">Multi-Pet Benefits</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {benefits.map((item, index) => (
                        <Card key={index} className="text-center shadow-lg">
                           <CardHeader>
                               <CardTitle className="font-headline text-xl text-primary">{item.title}</CardTitle>
                           </CardHeader>
                           <CardContent>
                               <p className="text-muted-foreground">{item.description}</p>
                           </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </div>

        <div className="bg-white py-16">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold font-headline text-center mb-8">Example Savings</h2>
                <Card>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Number of Pets</TableHead>
                                <TableHead>Monthly Cost</TableHead>
                                <TableHead>Discount Savings</TableHead>
                                <TableHead>Annual Savings</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {savings.map((row) => (
                                <TableRow key={row.pets}>
                                    <TableCell className="font-medium">{row.pets}</TableCell>
                                    <TableCell>{row.cost}</TableCell>
                                    <TableCell>{row.discount}</TableCell>
                                    <TableCell className="font-semibold text-green-600">{row.annual}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </Card>
                <p className="text-center text-sm text-muted-foreground mt-4">*Based on average premium costs. Actual costs vary by pet age, breed, and location.</p>
            </div>
        </div>

      </main>
      <Footer />
    </div>
  );
}

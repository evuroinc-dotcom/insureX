
import { Header } from '@/app/components/header';
import { Footer } from '@/app/components/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function WellnessCoveragePage() {
  const tiers = [
    {
      name: 'Basic Wellness',
      price: '$15/month',
      benefit: 'Up to $150 annual benefit',
      features: ['Annual exam (1x per year)', 'Core vaccinations', 'Fecal exam'],
    },
    {
      name: 'Essential Wellness',
      price: '$25/month',
      benefit: 'Up to $350 annual benefit',
      features: [
        'Annual exam (1x per year)',
        'All vaccinations (core & non-core)',
        'Heartworm prevention (12 months)',
        'Flea/tick prevention (12 months)',
        'Annual bloodwork',
        'Dental cleaning (1x per year)',
      ],
    },
    {
      name: 'Complete Wellness',
      price: '$40/month',
      benefit: 'Up to $600 annual benefit',
      features: [
        'Bi-annual exams (2x per year)',
        'All vaccinations',
        'Year-round parasite prevention',
        'Comprehensive bloodwork',
        'Dental cleaning (1x per year)',
        'Microchipping',
        'Spay/neuter coverage',
      ],
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      <Header />
      <main className="flex-1">
        <div className="bg-gradient-to-b from-yellow-100 to-white py-16 md:py-24">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h1 className="text-4xl md:text-6xl font-extrabold font-headline text-yellow-900 mb-4">
                    Preventive Care That Pays for Itself
                </h1>
                <p className="text-lg md:text-xl text-yellow-700 max-w-3xl mx-auto">
                    Go beyond accidents and illnesses. Add wellness coverage to your plan and get reimbursed for routine care that keeps your pet healthy year-round.
                </p>
                <Button size="lg" className="mt-8 text-lg">Add wellness to your plan →</Button>
            </div>
        </div>

        <div className="py-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold font-headline text-center mb-12">Wellness Plan Tiers</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                    {tiers.map((tier) => (
                        <Card key={tier.name} className={`shadow-lg ${tier.name === 'Essential Wellness' ? 'border-primary border-2' : ''}`}>
                            <CardHeader className="text-center">
                                <CardTitle className="font-headline text-2xl">{tier.name}</CardTitle>
                                <p className="text-3xl font-bold text-primary">{tier.price}</p>
                                <p className="text-sm text-muted-foreground">{tier.benefit}</p>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-3">
                                    {tier.features.map((feature, index) => (
                                        <li key={index} className="flex items-start">
                                             <span className="text-green-500 mr-2">✅</span>
                                             <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}


import { Header } from '@/app/components/header';
import { Footer } from '@/app/components/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function SeniorPetInsurancePage() {
  const dogConditions = [
    'Arthritis and joint disease',
    'Cancer (lymphoma, mast cell tumors)',
    'Diabetes mellitus',
    'Heart disease',
    'Cushing\'s disease',
    'Kidney disease',
    'Cognitive dysfunction',
    'Dental disease',
  ];

  const catConditions = [
    'Chronic kidney disease',
    'Hyperthyroidism',
    'Diabetes',
    'Cancer (lymphoma)',
    'Hypertension',
    'Inflammatory bowel disease',
    'Dental disease',
    'Arthritis',
  ];

  const costs = [
    { type: 'Dog', age7_9: '$55-95', age10_12: '$75-125', age13plus: '$95-165' },
    { type: 'Cat', age7_9: '$35-65', age10_12: '$45-85', age13plus: '$60-110' },
  ];

  const dentalImage = PlaceHolderImages.find(p => p.id === 'senior-pet-dental');

  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      <Header />
      <main className="flex-1">
        <div className="bg-gradient-to-b from-yellow-100 to-white py-16 md:py-24">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h1 className="text-4xl md:text-6xl font-extrabold font-headline text-yellow-900 mb-4">
                    Because Every Stage of Life Matters
                </h1>
                <p className="text-lg md:text-xl text-yellow-700 max-w-3xl mx-auto">
                    Don't let age be a barrier to coverage. We insure dogs and cats of all ages, with plans designed specifically for senior pets' unique health needs.
                </p>
                <Button size="lg" className="mt-8 text-lg">Get a senior pet quote →</Button>
            </div>
        </div>

        <div className="py-16">
          {dentalImage && (
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
                <Card className="overflow-hidden">
                    <div className="relative aspect-video">
                        <Image src={dentalImage.imageUrl} alt={dentalImage.description} layout="fill" objectFit="cover" data-ai-hint={dentalImage.imageHint} />
                    </div>
                    <CardHeader>
                        <CardTitle className="font-headline text-center">Coverage for Common Senior Issues</CardTitle>
                        <CardContent className="text-center text-muted-foreground pt-2">
                          Dental disease is one of the most common problems in senior pets. Our plans can help cover the cost of cleanings, extractions, and treatments for periodontal disease.
                        </CardContent>
                    </CardHeader>
                </Card>
            </div>
          )}
        </div>

        <div className="bg-white py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="font-headline text-2xl text-primary">Common Senior Dog Conditions</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {dogConditions.map((feature, index) => <li key={index}>- {feature}</li>)}
                </ul>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="font-headline text-2xl text-primary">Common Senior Cat Conditions</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {catConditions.map((feature, index) => <li key={index}>- {feature}</li>)}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="py-16">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold font-headline text-center mb-8">Average Monthly Costs</h2>
                <Card>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Pet Type</TableHead>
                                <TableHead>Age 7-9</TableHead>
                                <TableHead>Age 10-12</TableHead>
                                <TableHead>Age 13+</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {costs.map((row) => (
                                <TableRow key={row.type}>
                                    <TableCell className="font-medium">{row.type}</TableCell>
                                    <TableCell>{row.age7_9}</TableCell>
                                    <TableCell>{row.age10_12}</TableCell>
                                    <TableCell>{row.age13plus}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </Card>
                 <p className="text-center text-sm text-muted-foreground mt-4">*Actual costs vary by breed, location, and coverage level selected.</p>
            </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}


import { Header } from '@/app/components/header';
import { Footer } from '@/app/components/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function CatInsurancePage() {
  const keyFeatures = [
    'Accident & Illness Coverage - Falls, poisoning, infections, injuries',
    'Chronic Conditions - Kidney disease, hyperthyroidism, diabetes',
    'Hereditary Issues - Polycystic kidney disease, HCM, breed-specific conditions',
    'Emergency Care - Urinary blockages, toxin ingestion, trauma',
    'Cancer Treatment - Lymphoma, mast cell tumors, specialized care',
    'Diagnostic Testing - Bloodwork, urinalysis, imaging, biopsies',
    'Prescription Medications - Insulin, thyroid meds, antibiotics',
    'Dental Disease - Tooth extractions, periodontal treatment',
  ];

  const popularBreeds = 'Domestic Shorthair • Domestic Longhair • Maine Coon • Persian • Ragdoll • Siamese • Bengal • British Shorthair • Sphynx • Scottish Fold • Abyssinian • American Shorthair • Russian Blue • Birman • Devon Rex • Norwegian Forest Cat • Oriental • Himalayan • Burmese • Exotic Shorthair';

  const whyChoose = [
    { title: 'Coverage starts as low as $15/month' },
    { title: 'No limits on prescriptions or treatments' },
    { title: 'Coverage for indoor and outdoor cats' },
    { title: 'Quick claim reimbursement' },
    { title: 'Easy online policy management' },
    { title: 'Plans designed for feline-specific needs' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      <Header />
      <main className="flex-1">
        <div className="bg-gradient-to-b from-yellow-100 to-white py-16 md:py-24">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h1 className="text-4xl md:text-6xl font-extrabold font-headline text-yellow-900 mb-4">
                    Keep Your Feline Friend Healthy and Happy
                </h1>
                <p className="text-lg md:text-xl text-yellow-700 max-w-3xl mx-auto">
                    Cats are masters at hiding illness. Don't let unexpected vet bills catch you off guard. InsureChime cat insurance covers accidents, illnesses, and chronic conditions so you can focus on what matters—your cat's wellbeing.
                </p>
                <Button size="lg" className="mt-8 text-lg">Protect your cat today →</Button>
            </div>
        </div>

        <div className="py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="font-headline text-2xl text-primary">Key Features</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {keyFeatures.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-green-500 mr-2">✅</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="font-headline text-2xl text-primary">Optional Wellness Add-On</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                    <li>Annual wellness exams</li>
                    <li>Core and non-core vaccinations</li>
                    <li>Flea and tick prevention</li>
                    <li>Dental cleanings</li>
                    <li>Microchipping</li>
                    <li>Spay/neuter procedures</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="bg-white py-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold font-headline text-center mb-8">Popular Cat Breeds We Cover</h2>
                <p className="text-center text-muted-foreground leading-relaxed">
                    {popularBreeds}
                </p>
            </div>
        </div>

        <div className="py-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold font-headline text-center mb-12">Why Cat Owners Choose InsureChime</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                    {whyChoose.map((item, index) => (
                        <div key={index} className="text-center p-4 rounded-lg bg-card border">
                           <p className="font-semibold text-lg">{item.title}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

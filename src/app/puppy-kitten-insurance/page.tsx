
import { Header } from '@/app/components/header';
import { Footer } from '@/app/components/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function PuppyKittenInsurancePage() {
  const puppyConditions = [
    'Parvovirus and distemper',
    'Foreign body ingestion',
    'Hip and elbow dysplasia',
    'Broken bones from falls',
    'Gastric issues and diarrhea',
    'Ear infections',
    'Skin allergies',
    'Growth plate injuries',
  ];

  const kittenConditions = [
    'Upper respiratory infections',
    'Parasites and worms',
    'Feline leukemia (FeLV)',
    'Urinary tract issues',
    'Digestive problems',
    'Eye infections',
    'Congenital heart conditions',
    'Toxin ingestion',
  ];

  const specialBenefits = [
    'No waiting period for accidents (coverage starts immediately)',
    '30-day illness waiting period (vs. 30 days)',
    'Behavioral training consultation included',
    'New pet parent resources and guides',
    'Free microchip registration assistance',
  ];
  
  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      <Header />
      <main className="flex-1">
        <div className="bg-gradient-to-b from-yellow-100 to-white py-16 md:py-24">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h1 className="text-4xl md:text-6xl font-extrabold font-headline text-yellow-900 mb-4">
                    Start Protecting Them from Day One
                </h1>
                <p className="text-lg md:text-xl text-yellow-700 max-w-3xl mx-auto">
                    New puppy or kitten? Lock in the lowest rates and ensure hereditary conditions are covered before symptoms appear. The earlier you start, the more you save.
                </p>
                <Button size="lg" className="mt-8 text-lg">Protect your new family member →</Button>
            </div>
        </div>

        <div className="py-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold font-headline text-center mb-12">Special Puppy/Kitten Benefits</h2>
                <ul className="space-y-4 max-w-2xl mx-auto">
                  {specialBenefits.map((benefit, index) => (
                    <li key={index} className="flex items-start text-lg">
                      <span className="text-green-500 mr-3 mt-1">✅</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
            </div>
        </div>

        <div className="bg-white py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="font-headline text-2xl text-primary">Common Puppy Conditions</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {puppyConditions.map((feature, index) => (
                    <li key={index}>- {feature}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="font-headline text-2xl text-primary">Common Kitten Conditions</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                    {kittenConditions.map((feature, index) => (
                        <li key={index}>- {feature}</li>
                    ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

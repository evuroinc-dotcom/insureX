
import { Header } from '@/app/components/header';
import { Footer } from '@/app/components/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function DogInsurancePage() {
  const keyFeatures = [
    'Accident & Illness Coverage - Emergency care, surgeries, hospitalizations',
    'Hereditary Conditions - Hip dysplasia, heart disease, breed-specific issues',
    'Chronic Condition Management - Diabetes, arthritis, allergies',
    'Emergency Care - 24/7 emergency vet visits and urgent care',
    'Cancer Treatment - Chemotherapy, radiation, specialized oncology care',
    'Diagnostic Testing - X-rays, MRIs, CT scans, bloodwork',
    'Prescription Medications - Long-term and short-term prescriptions',
    'Specialist Care - Orthopedic, cardiology, dermatology, and more',
  ];

  const popularBreeds = 'German Shepherd • Golden Retriever • Labrador Retriever • French Bulldog • Bulldog • Poodle • Beagle • Rottweiler • Yorkshire Terrier • Boxer • Dachshund • Siberian Husky • Great Dane • Doberman • Shih Tzu • Boston Terrier • Cavalier King Charles Spaniel • Chihuahua • Pomeranian • Cocker Spaniel';

  const whyChoose = [
    { title: '90% reimbursement rates available' },
    { title: 'Annual coverage up to $20,000' },
    { title: 'Fast claim processing (5-7 days average)' },
    { title: 'No network restrictions - use any licensed vet' },
    { title: 'Easy mobile app for claims and tracking' },
    { title: 'Multi-pet discounts up to 10%' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      <Header />
      <main className="flex-1">
        <div className="bg-gradient-to-b from-yellow-100 to-white py-16 md:py-24">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h1 className="text-4xl md:text-6xl font-extrabold font-headline text-yellow-900 mb-4">
                    Comprehensive Dog Insurance
                </h1>
                <p className="text-lg md:text-xl text-yellow-700 max-w-3xl mx-auto">
                    Protect your dog from unexpected accidents, illnesses, and hereditary conditions with InsureChime's flexible coverage plans. From playful puppies to senior companions, we've got your furry family member covered.
                </p>
                <Button size="lg" className="mt-8 text-lg">Get a free quote in 2 minutes →</Button>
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
                    <li>Annual exams and checkups</li>
                    <li>Vaccinations and boosters</li>
                    <li>Flea, tick, and heartworm prevention</li>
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
                <h2 className="text-3xl font-bold font-headline text-center mb-8">Popular Dog Breeds We Cover</h2>
                <p className="text-center text-muted-foreground leading-relaxed">
                    {popularBreeds}
                </p>
            </div>
        </div>

        <div className="py-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold font-headline text-center mb-12">Why Dog Owners Choose InsureChime</h2>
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

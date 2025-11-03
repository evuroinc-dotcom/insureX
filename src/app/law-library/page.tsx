import { Header } from '@/app/components/header';
import { Footer } from '@/app/components/footer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const states = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware', 'Florida', 'Georgia',
  'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland',
  'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey',
  'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina',
  'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming'
];

export default function LawLibraryPage() {
  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      <Header />
      <main className="flex-1">
        <div className="bg-gradient-to-b from-purple-100 to-white py-16 md:py-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-6xl font-extrabold font-headline text-purple-900 mb-4">
              Pet Insurance Law Library
            </h1>
            <p className="text-lg md:text-xl text-purple-700 max-w-3xl mx-auto">
              Your resource for understanding pet insurance regulations. Navigate federal and state-specific laws to make informed decisions about your coverage.
            </p>
          </div>
        </div>

        <div className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Card className="shadow-lg mb-12">
              <CardHeader>
                <CardTitle className="font-headline text-2xl text-primary">Federal Mandates & Guidelines</CardTitle>
                <CardDescription>Key regulations that apply nationwide.</CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>Model Pet Insurance Act (NAIC)</AccordionTrigger>
                    <AccordionContent>
                      The National Association of Insurance Commissioners (NAIC) has adopted a model law that sets standards for pet insurance policies. Key provisions include requirements for clear policy language, consistent definitions, and transparent disclosure of exclusions, waiting periods, and pre-existing condition limitations. While not a federal law, many states adopt this model as a baseline.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                    <AccordionTrigger>Wellness Programs Disclosure</AccordionTrigger>
                    <AccordionContent>
                      Federal guidelines require a clear distinction between insurance products and non-insurance wellness programs. If a wellness plan is sold alongside an insurance policy, the terms, conditions, and benefits of each must be specified separately to avoid consumer confusion.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>

            <h2 className="text-3xl font-bold font-headline text-center mb-8">State-Specific Regulations</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 text-center">
              {states.map((state) => (
                <div key={state} className="p-3 bg-card rounded-md border hover:bg-muted transition cursor-pointer">
                  <p className="font-medium text-foreground">{state}</p>
                </div>
              ))}
            </div>
             <p className="text-center text-sm text-muted-foreground mt-6">Select a state to view detailed information on its pet insurance laws. (Note: This is a placeholder; individual state pages are not yet implemented).</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

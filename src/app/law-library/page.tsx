
import { Header } from '@/app/components/header';
import { Footer } from '@/app/components/footer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const insuranceTerms = [
  {
    term: 'Deductible',
    definition: 'The amount you pay out of pocket for eligible vet bills before your insurance plan starts to reimburse you. You can usually choose your deductible amount when you sign up.'
  },
  {
    term: 'Reimbursement',
    definition: 'The percentage of the covered vet bill that we pay back to you after your deductible has been met. Common reimbursement levels are 70%, 80%, or 90%.'
  },
  {
    term: 'Premium',
    definition: 'The fixed amount you pay (usually monthly or annually) to keep your pet’s insurance policy active.'
  },
  {
    term: 'Annual Limit',
    definition: 'The maximum amount of money your insurance plan will reimburse you for covered costs within a policy year. Some plans offer unlimited annual limits.'
  },
  {
    term: 'Pre-existing Condition',
    definition: 'Any illness or injury that your pet had, or showed signs of, before your coverage started or during a waiting period. These are typically not covered by any pet insurance provider.'
  },
  {
    term: 'Waiting Period',
    definition: 'A short period of time after your policy starts before coverage becomes active for certain conditions. There are often different waiting periods for accidents, illnesses, and specific issues like orthopedic conditions.'
  },
  {
    term: 'Wellness Coverage',
    definition: 'An optional add-on that helps pay for routine preventive care, such as annual check-ups, vaccinations, flea/tick prevention, and dental cleanings. This is separate from accident and illness insurance.'
  },
  {
    term: 'Hereditary Condition',
    definition: 'A medical condition that is passed down from a pet’s parents, common to a specific breed (e.g., hip dysplasia in German Shepherds). Most plans cover these as long as they are not pre-existing.'
  }
];

export default function LawLibraryPage() {
  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      <Header />
      <main className="flex-1">
        <div className="bg-gradient-to-b from-yellow-100 to-white py-16 md:py-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-6xl font-extrabold font-headline text-yellow-900 mb-4">
              Understanding Your Coverage
            </h1>
            <p className="text-lg md:text-xl text-yellow-700 max-w-3xl mx-auto">
              Pet insurance can seem complicated. Here’s a simple guide to the most common terms and buzzwords so you can feel confident in your plan.
            </p>
          </div>
        </div>

        <div className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="font-headline text-2xl text-primary">Key Insurance Terms</CardTitle>
                <CardDescription>A glossary of buzzwords to help you understand your policy.</CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {insuranceTerms.map((item, index) => (
                    <AccordionItem value={`item-${index + 1}`} key={index}>
                      <AccordionTrigger>{item.term}</AccordionTrigger>
                      <AccordionContent>
                        {item.definition}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

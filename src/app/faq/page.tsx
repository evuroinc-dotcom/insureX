
import { Header } from '@/app/components/header';
import { Footer } from '@/app/components/footer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqItems = [
  {
    question: 'What is pet insurance?',
    answer: 'Pet insurance is a health care policy for your pet that pays for a portion of veterinary costs. It helps you afford the best care for your pet without having to worry about the full cost, especially in emergencies.'
  },
  {
    question: 'Why do I need pet insurance?',
    answer: 'Veterinary care, especially for emergencies, surgeries, and chronic conditions, can be very expensive. Pet insurance provides a financial safety net, allowing you to make medical decisions for your pet based on their needs, not your budget.'
  },
  {
    question: 'How does reimbursement work?',
    answer: 'With our plans, you pay your veterinarian directly at the time of service. You then submit a claim to us with the vet\'s invoice. After we process the claim, we reimburse you for the covered amount directly, based on your plan\'s reimbursement percentage and deductible.'
  },
  {
    question: 'Can I use any licensed vet?',
    answer: 'Yes! EvuroPet has no network restrictions. You can visit any licensed veterinarian, specialist, or emergency clinic in the country. This gives you the freedom to choose the best care for your pet.'
  },
  {
    question: 'Are pre-existing conditions covered?',
    answer: 'Like most pet insurance providers, we do not cover pre-existing conditions. A pre-existing condition is any illness or injury that your pet showed signs of before your policy started or during the waiting period. That\'s why it\'s best to insure your pet when they are young and healthy.'
  },
  {
    question: 'What is a waiting period?',
    answer: 'A waiting period is the time between when your policy starts and when coverage becomes active. This helps prevent fraud. Our plans have different waiting periods for accidents, illnesses, and specific conditions like orthopedic issues.'
  },
  {
    question: 'What\'s the difference between accident/illness coverage and wellness coverage?',
    answer: 'Accident and illness plans cover unexpected events like injuries, sickness, and emergencies. Wellness coverage is an optional add-on that helps pay for routine, preventive care like annual exams, vaccinations, and dental cleanings. It\'s designed to keep your pet healthy year-round.'
  },
   {
    question: 'How do I file a claim?',
    answer: 'You can easily file a claim through your online dashboard or our mobile app. You\'ll need to upload a copy of the itemized invoice from your vet. Our smart upload feature can often extract the necessary information automatically to speed up the process.'
  }
];

export default function FAQPage() {
  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      <Header />
      <main className="flex-1">
        <div className="bg-gradient-to-b from-yellow-100 to-white py-16 md:py-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-6xl font-extrabold font-headline text-yellow-900 mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-lg md:text-xl text-yellow-700 max-w-3xl mx-auto">
              Have questions? We’ve got answers. Find information about our plans, coverage, and how it all works.
            </p>
          </div>
        </div>

        <div className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="font-headline text-2xl text-primary">Common Questions</CardTitle>
                <CardDescription>Find answers to the most common questions about EvuroPet insurance.</CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {faqItems.map((item, index) => (
                    <AccordionItem value={`item-${index + 1}`} key={index}>
                      <AccordionTrigger>{item.question}</AccordionTrigger>
                      <AccordionContent>
                        {item.answer}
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


import { Header } from '@/app/components/header';
import { Footer } from '@/app/components/footer';

export default function PrivacyPolicyPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <h1 className="text-4xl font-bold font-headline text-primary mb-4">Privacy Policy</h1>
            <p className="text-sm text-muted-foreground">
              <strong>Last Updated:</strong> October 26, 2024<br />
              <strong>Applies to:</strong> InsureChime Pet Insurance ("InsureChime")
            </p>

            <hr className="my-8" />

            <h2 id="introduction">1. Introduction & Scope</h2>
            <p>
              InsureChime ("we," "us," "our"), a consumer product of Evuro Inc., is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website, mobile application, and pet insurance services (collectively, the "Services"). By using our Services, you agree to the collection and use of information in accordance with this policy.
            </p>

            <h2 id="information-we-collect">2. Information We Collect</h2>
            <p>We collect information that identifies, relates to, describes, or could reasonably be linked, directly or indirectly, with a particular consumer or household ("Personal Information").</p>
            <h3>A. Information You Provide to Us</h3>
            <ul>
                <li><strong>Account Information:</strong> Name, address, email, phone number, and password when you create an account.</li>
                <li><strong>Pet Information:</strong> Your pet’s name, breed, age, health history, and veterinary records.</li>
                <li><strong>Claim Information:</strong> Veterinary invoices, diagnosis reports, treatment details, and any supporting documents or images you upload.</li>
                <li><strong>Payment Information:</strong> Credit card details or other payment information for processing premiums. For crypto transactions, we may store wallet addresses.</li>
                <li><strong>Communications:</strong> Information you provide when you contact customer support, participate in surveys, or communicate with us.</li>
            </ul>
            <h3>B. Information We Collect Automatically</h3>
             <ul>
                <li><strong>Usage Data:</strong> IP address, browser type, device identifiers, pages visited, time spent on pages, and links clicked.</li>
                <li><strong>Location Data:</strong> We may collect your general geographic location based on your IP address.</li>
                <li><strong>Cookies and Tracking Technologies:</strong> We use cookies, web beacons, and similar technologies to collect information about your interactions with our Services.</li>
            </ul>

            <h2 id="how-we-use-information">3. How We Use Your Information</h2>
            <p>We use the information we collect for various purposes, including:</p>
            <ul>
              <li>To provide, operate, and maintain our Services.</li>
              <li>To process your insurance application, underwrite policies, and manage your account.</li>
              <li>To process claims, including verifying information with your veterinarian (with your consent).</li>
              <li>To process payments and issue reimbursements.</li>
              <li>To communicate with you, including sending policy updates, billing reminders, and marketing materials.</li>
              <li>To improve and personalize our Services.</li>
              <li>For security purposes, including fraud detection and prevention.</li>
              <li>To comply with legal and regulatory obligations.</li>
            </ul>

            <h2 id="how-we-share-information">4. How We Share Your Information</h2>
            <p>We do not sell your Personal Information. We may share your information in the following circumstances:</p>
             <ul>
                <li><strong>With Service Providers:</strong> We share information with third-party vendors who perform services on our behalf, such as payment processing, data analysis, and marketing.</li>
                <li><strong>With Veterinary Providers:</strong> With your explicit consent, we may share information with or request it from your veterinarian to process claims.</li>
                <li><strong>For Legal Reasons:</strong> We may disclose your information if required by law, subpoena, or other legal process.</li>
                <li><strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of all or a portion of our assets, your information may be transferred.</li>
                <li><strong>With Your Consent:</strong> We may share your information with other third parties with your consent.</li>
            </ul>

            <h2 id="data-security">5. Data Security</h2>
            <p>
                We implement administrative, technical, and physical security measures designed to protect your Personal Information. While we have taken reasonable steps to secure the information you provide, please be aware that no security measures are perfect or impenetrable.
            </p>

            <h2 id="your-data-rights">6. Your Data Rights and Choices</h2>
            <p>Depending on your jurisdiction, you may have the following rights:</p>
            <ul>
                <li><strong>Access:</strong> You can request a copy of the Personal Information we hold about you.</li>
                <li><strong>Correction:</strong> You can request that we correct any inaccurate information.</li>
                <li><strong>Deletion:</strong> You can request that we delete your Personal Information, subject to certain legal exceptions.</li>
                <li><strong>Opt-Out of Marketing:</strong> You can opt-out of receiving promotional emails from us by following the unsubscribe link in those emails.</li>
            </ul>
            <p>To exercise these rights, please contact us using the information below.</p>

            <h2 id="childrens-privacy">7. Children's Privacy</h2>
            <p>Our Services are not intended for individuals under the age of 18. We do not knowingly collect Personal Information from children. If we become aware that we have collected information from a child without parental consent, we will take steps to delete it.</p>
            
            <h2 id="changes-to-policy">8. Changes to This Privacy Policy</h2>
            <p>We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last Updated" date. Your continued use of the Services after any modification constitutes your acceptance of the new Privacy Policy.</p>

            <h2 id="contact">9. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us at:
            </p>
            <p>
              <strong>InsureChime by Evuro Inc.</strong><br />
              📧 Email: privacy@insurechimepets.com<br />
              📞 Phone: (410) 800-9258<br />
              📍 Address: 414 Light Street, Suite #104, Baltimore, MD 21230
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

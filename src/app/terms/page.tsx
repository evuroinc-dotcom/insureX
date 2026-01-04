
import { Header } from '@/app/components/header';
import { Footer } from '@/app/components/footer';

export default function TermsOfServicePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <h1 className="text-4xl font-bold font-headline text-primary mb-4">Terms of Service</h1>
            <p className="text-sm text-muted-foreground">
              <strong>Effective Date:</strong> September 21st, 2025<br />
              <strong>Applies to:</strong> InsureChime™ Pet Insurance<br />
              <strong>Parent Company:</strong> Evuro Inc
            </p>

            <hr className="my-8" />

            <h2 id="introduction">1. Introduction</h2>
            <p>
              InsureChime™ Pet Insurance ("InsureChime™," "we," or "us") provides pet insurance products, services, and digital tools that enable pet owners ("Users," "you," or "Policyholders") to protect their pets through comprehensive coverage plans, claims management, wellness programs, and related services ("Services"). These Services may be accessed via our websites, mobile applications, or affiliated platforms ("Sites").
            </p>
            <p>
              By accessing or using our Sites or Services, or by purchasing an insurance policy from InsureChime™, you agree to be bound by these Terms of Service ("Terms"). If you do not agree, you must not use the Services or purchase coverage.
            </p>

            <h2 id="eligibility">2. Eligibility</h2>
            <p>
              You must be at least 18 years old and legally capable of entering into binding agreements. Pet insurance is available only for pets residing within our approved service areas. We reserve the right to refuse coverage or service at our discretion based on underwriting guidelines, pet health status, age, breed, or other factors.
            </p>

            <h2 id="account-registration">3. Account Registration</h2>
            <p>To purchase insurance or access certain features, you must register for an account. You agree to:</p>
            <ul>
              <li>Provide accurate, current, and complete information about yourself and your pet(s)</li>
              <li>Maintain the confidentiality of your login credentials</li>
              <li>Notify us immediately of any unauthorized account access</li>
              <li>Update your information promptly when circumstances change</li>
            </ul>

            <h2 id="services-overview">4. Services Overview</h2>
            <p>InsureChime™ Insurance offers:</p>
            <ul>
              <li><strong>Pet Health Insurance Plans:</strong> Coverage for accidents, illnesses, hereditary conditions, and optional wellness care</li>
              <li><strong>Claims Processing:</strong> Digital claims submission, tracking, and reimbursement management</li>
              <li><strong>Veterinary Network Access:</strong> Directory of approved veterinary providers and specialists</li>
              <li><strong>Customer Portal:</strong> Account management, policy documents, coverage details, and support resources</li>
              <li><strong>Wellness Programs:</strong> Optional preventive care coverage, vaccination tracking, and health monitoring tools</li>
              <li><strong>Multi-Pet Discounts:</strong> Reduced premiums for insuring multiple pets under one household</li>
            </ul>
            <p>Coverage details, exclusions, waiting periods, deductibles, reimbursement rates, and annual limits are specified in your individual Policy Document.</p>

            <h2 id="policy-terms">5. Policy Terms and Coverage</h2>
            <h3>5.1 Policy Issuance</h3>
            <p>Coverage begins only after:</p>
            <ul>
              <li>Application approval and underwriting review</li>
              <li>Payment of the first premium</li>
              <li>Completion of applicable waiting periods</li>
              <li>Receipt of your Policy Document</li>
            </ul>
            <h3>5.2 Pre-Existing Conditions</h3>
            <p>Pre-existing conditions are not covered. A pre-existing condition is any injury, illness, or condition that:</p>
            <ul>
              <li>Occurred or showed symptoms before coverage began</li>
              <li>Occurred during a waiting period</li>
              <li>Is a recurrence or manifestation of a previous condition</li>
            </ul>
            <h3>5.3 Exclusions</h3>
            <p>Coverage does not include:</p>
            <ul>
              <li>Pre-existing conditions</li>
              <li>Breeding, pregnancy, or elective procedures (unless specified)</li>
              <li>Cosmetic procedures</li>
              <li>Experimental or investigative treatments</li>
              <li>Conditions resulting from neglect, abuse, or intentional harm</li>
              <li>Services provided outside approved geographic areas</li>
              <li>Any conditions or treatments explicitly excluded in your Policy Document</li>
            </ul>
            <h3>5.4 Waiting Periods</h3>
            <p>Standard waiting periods apply:</p>
            <ul>
              <li><strong>Accidents:</strong> 14 days from policy effective date</li>
              <li><strong>Illnesses:</strong> 30 days from policy effective date</li>
              <li><strong>Orthopedic conditions:</strong> 6 months from policy effective date</li>
              <li><strong>Breed-specific conditions:</strong> As specified in Policy Document</li>
            </ul>

            <h2 id="premiums-payments">6. Premiums and Payments</h2>
            <h3>6.1 Payment Obligations</h3>
            <p>You agree to pay all premiums by the due date. Payment methods include automatic recurring charges, one-time payments, or approved installment plans.</p>
            <h3>6.2 Premium Adjustments</h3>
            <p>We reserve the right to adjust premiums:</p>
            <ul>
              <li>Annually at policy renewal</li>
              <li>Based on changes in your pet's age, location, or coverage selections</li>
              <li>With 30 days' advance written notice</li>
            </ul>
            <h3>6.3 Late Payments and Cancellation</h3>
            <p>Failure to pay premiums may result in:</p>
            <ul>
              <li>Policy suspension after a grace period (typically 15 days)</li>
              <li>Policy cancellation if payment is not received within 30 days</li>
              <li>Loss of coverage with no reimbursement for claims during the lapse period</li>
            </ul>

            <h2 id="claims-process">7. Claims Process</h2>
            <h3>7.1 Filing Claims</h3>
            <p>To file a claim, you must:</p>
            <ul>
              <li>Submit claims within 90 days of service date</li>
              <li>Provide itemized veterinary invoices and medical records</li>
              <li>Complete all required claim forms accurately</li>
              <li>Cooperate with any additional information requests</li>
            </ul>
            <h3>7.2 Reimbursement</h3>
            <p>Approved claims will be reimbursed according to your policy's:</p>
            <ul>
              <li>Deductible (annual amount you pay before coverage begins)</li>
              <li>Reimbursement rate (percentage of eligible expenses covered)</li>
              <li>Annual maximum benefit limit</li>
            </ul>
            <h3>7.3 Claims Review</h3>
            <p>We reserve the right to:</p>
            <ul>
              <li>Request complete medical records from your veterinarian</li>
              <li>Require independent veterinary review of claims</li>
              <li>Deny claims that do not meet coverage criteria</li>
              <li>Investigate suspected fraud or misrepresentation</li>
            </ul>

            <h2 id="user-responsibilities">8. User Responsibilities</h2>
            <p>You are responsible for:</p>
            <ul>
              <li>Providing accurate and complete information about your pet's health history</li>
              <li>Maintaining regular veterinary care and following recommended treatments</li>
              <li>Notifying us of changes to your contact information, pet ownership, or pet status</li>
              <li>Complying with all local laws and regulations regarding pet ownership</li>
              <li>Ensuring all information provided in claims is truthful and accurate</li>
              <li>Paying all veterinary bills directly to your veterinarian (reimbursement model)</li>
            </ul>

            <h2 id="data-collection">9. Data Collection and Use</h2>
            <p>We collect and use information to:</p>
            <ul>
              <li>Underwrite and administer insurance policies</li>
              <li>Process claims and detect fraud</li>
              <li>Improve our Services and customer experience</li>
              <li>Communicate policy updates, renewal notices, and promotional offers</li>
              <li>Comply with legal and regulatory requirements</li>
            </ul>
            <p>Veterinary records, claims data, and personal information will be handled in accordance with our Privacy Policy and applicable data protection laws. We may share information with:</p>
            <ul>
              <li>Veterinary providers (with your consent)</li>
              <li>Reinsurance partners</li>
              <li>Service providers and business partners</li>
              <li>Regulatory authorities as required by law</li>
            </ul>

            <h2 id="license">10. License and Restrictions</h2>
            <p>We grant you a non-exclusive, non-transferable license to use our Sites and Services for personal, non-commercial purposes.</p>
            <p>You may not:</p>
            <ul>
              <li>Copy, modify, reverse-engineer, or create derivative works from our software</li>
              <li>Use the Services for fraudulent, unlawful, or unauthorized purposes</li>
              <li>Interfere with system security, integrity, or performance</li>
              <li>Share your account credentials with others</li>
              <li>Submit false claims or misrepresent your pet's health status</li>
            </ul>

            <h2 id="renewal-cancellation">11. Policy Renewal and Cancellation</h2>
            <h3>11.1 Renewal</h3>
            <p>Policies renew automatically on the anniversary date unless:</p>
            <ul>
              <li>You cancel before renewal</li>
              <li>We elect not to renew (with notice as required by law)</li>
              <li>Payment method is invalid or declined</li>
            </ul>
            <h3>11.2 Cancellation by You</h3>
            <p>You may cancel your policy at any time by contacting us. Depending on your state and timing:</p>
            <ul>
              <li>You may receive a prorated refund of unused premiums</li>
              <li>Coverage ends on the cancellation effective date</li>
              <li>No refunds are provided for monthly policies canceled mid-month</li>
            </ul>
            <h3>11.3 Cancellation by Us</h3>
            <p>We may cancel your policy for:</p>
            <ul>
              <li>Non-payment of premiums</li>
              <li>Material misrepresentation or fraud</li>
              <li>Abuse of coverage or repeated filing of fraudulent claims</li>
              <li>Changes in underwriting guidelines</li>
            </ul>
            <p>We will provide advance written notice as required by applicable state law (typically 10-30 days).</p>

            <h2 id="intellectual-property">12. Intellectual Property</h2>
            <p>All content, branding, logos, trademarks, software, and technology are the exclusive property of InsureChime™ and Evuro Inc. You may not use our intellectual property without prior written consent.</p>

            <h2 id="third-party">13. Third-Party Services</h2>
            <p>Our Services may integrate with or reference third-party veterinary providers, payment processors, or service partners. We are not responsible for the actions, services, or privacy practices of third parties.</p>

            <h2 id="liability">14. Limitation of Liability</h2>
            <p>TO THE MAXIMUM EXTENT PERMITTED BY LAW:</p>
            <ul>
              <li>WE ARE NOT LIABLE FOR INDIRECT, INCIDENTAL, CONSEQUENTIAL, PUNITIVE, OR SPECIAL DAMAGES</li>
              <li>OUR TOTAL LIABILITY SHALL NOT EXCEED THE TOTAL PREMIUMS YOU PAID IN THE 12 MONTHS PRECEDING ANY CLAIM</li>
              <li>WE ARE NOT LIABLE FOR VETERINARY MALPRACTICE, ERRORS, OR OUTCOMES</li>
              <li>WE ARE NOT LIABLE FOR SYSTEM DOWNTIME, DATA LOSS, OR TECHNICAL FAILURES</li>
            </ul>

            <h2 id="indemnification">15. Indemnification</h2>
            <p>You agree to indemnify, defend, and hold harmless InsureChime™, Evuro Inc, and their affiliates, officers, employees, and agents from any claims, damages, losses, or expenses (including legal fees) arising from:</p>
            <ul>
              <li>Your breach of these Terms</li>
              <li>Fraudulent claims or misrepresentation</li>
              <li>Your violation of applicable laws</li>
              <li>Your use of the Services</li>
            </ul>

            <h2 id="dispute-resolution">16. Dispute Resolution</h2>
            <h3>16.1 Governing Law</h3>
            <p>These Terms and your insurance policy are governed by the laws of the State of Maryland and applicable state insurance regulations where your pet resides.</p>
            <h3>16.2 Arbitration</h3>
            <p>Any disputes arising from these Terms or your policy shall be resolved through binding arbitration in accordance with the rules of the American Arbitration Association, except where prohibited by state law or insurance regulations.</p>
            <h3>16.3 Class Action Waiver</h3>
            <p>You agree to resolve disputes individually and waive the right to participate in class actions, except where prohibited by law.</p>

            <h2 id="compliance">17. Regulatory Compliance</h2>
            <p>InsureChime™ operates in compliance with state insurance laws and regulations. Insurance policies are underwritten by licensed insurance carriers. Licensing information and regulatory disclosures are available upon request and on our website.</p>

            <h2 id="changes">18. Changes to Terms</h2>
            <p>We may update these Terms at any time to reflect:</p>
            <ul>
              <li>Changes in legal or regulatory requirements</li>
              <li>Service enhancements or modifications</li>
              <li>Operational updates</li>
            </ul>
            <p>Material changes will be communicated via email or notice on our Sites. Continued use of the Services after changes take effect constitutes acceptance of the revised Terms. Policy-specific changes will be communicated at renewal.</p>

            <h2 id="severability">19. Severability</h2>
            <p>If any provision of these Terms is found to be invalid or unenforceable, the remaining provisions shall remain in full force and effect.</p>

            <h2 id="contact">20. Contact</h2>
            <p>
              For questions, support, or policy assistance, contact:
            </p>
            <p>
              <strong>InsureChime™ Pet Insurance</strong><br />
              Parent Company: Evuro Inc<br />
              InsureChime Capital
            </p>
            <p>
              📧 Email: support@insurechimepets.com | claims@insurechimepets.com<br />
              🌐 Website: www.insurechimepets.com<br />
              📍 Address: 1234 Lake View, Delray Beach, Florida 33340<br />
              📞 Phone: (410) 800-9258
            </p>
            <p className="font-bold">A product of Evuro Inc. © 2025</p>

            <div className="mt-8 p-4 border-l-4 border-destructive bg-destructive/10 text-destructive-foreground">
                <p className="font-bold">Important Notice</p>
                <p>This Terms of Service document is a legal agreement. Your insurance coverage is governed by your individual Policy Document, which includes specific terms, conditions, exclusions, and limitations. In the event of any conflict between these Terms and your Policy Document, your Policy Document controls. Please review all documents carefully.</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

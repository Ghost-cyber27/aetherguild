export interface TermsSection {
  id: number;
  title: string;
  content: string[];
}

export const termsMetadata = {
  platformName: "Aether Guild",
  documentTitle: "Freelance Marketplace — Terms and Conditions",
  effectiveDate: "10/01/2027",
  lastUpdated: "10/01/2027",
  operator: "Division One",
  registeredAddress: "Nigeria",
  contactEmail: "division0nebiz@gmail.com",
  website: "aetherguild.ng",
};

export const terms: TermsSection[] = [
  {
    id: 1,
    title: "Introduction and Acceptance",
    content: [
      "Welcome to Aether Guild, an online marketplace connecting Clients with independent Freelancers.",
      "These Terms govern account registration, contract listings, projects, payments, communications, reviews, and dispute resolution.",
      "By using the Platform, you agree to these Terms and the policies incorporated into them.",
      "If you do not agree to these Terms, you must not use the Platform.",
    ],
  },
  {
    id: 2,
    title: "Definitions",
    content: [
      "Platform means the Aether Guild website and web application.",
      "Operator means the legal entity responsible for operating the Platform.",
      "Client means a person or business engaging a Freelancer.",
      "Freelancer means an independent service provider offering services through the Platform.",
      "User means a Client, Freelancer, or other authorised account holder.",
      "Project means a service engagement agreed between a Client and Freelancer.",
      "Project Fee means the agreed amount for services, excluding separately disclosed fees and taxes.",
      "Platform Fee means a commission or service charge imposed by the Operator.",
      "Deliverables means work, files, products, or services supplied under a Project.",
    ],
  },
  {
    id: 3,
    title: "Nature of the Platform",
    content: [
      "Aether Guild provides a marketplace through which Clients can discover, engage, and pay Freelancers.",
      "The Operator generally acts as a marketplace intermediary and does not itself perform services offered by independent Freelancers.",
      "The Project contract is between the Client and Freelancer, subject to these Terms and any additional Project agreement.",
      "The Platform may facilitate payments, messaging, project management, reviews, and dispute resolution.",
      "The Operator does not guarantee specific Project outcomes or the performance of independent Users.",
    ],
  },
  {
    id: 4,
    title: "Eligibility and Account Registration",
    content: [
      "Users must generally be at least 18 years old and legally capable of entering binding contracts.",
      "Users must provide accurate, current, and complete registration information.",
      "The Operator may request identity, business, payment, or tax verification where reasonably necessary.",
      "Users must protect their login credentials and report suspected unauthorised access.",
      "False identities, impersonation, and attempts to evade account restrictions are prohibited.",
    ],
  },
  {
    id: 5,
    title: "Freelancer Accounts and Contract Listings",
    content: [
      "Freelancers must accurately describe their services, skills, qualifications, prices, and delivery times.",
      "Freelancers must hold the permissions and licences necessary to provide their advertised services.",
      "Unlawful services and Deliverables that infringe third-party rights are prohibited.",
      "The Operator may restrict or remove listings that violate these Terms or applicable law.",
    ],
  },
  {
    id: 6,
    title: "Client Responsibilities",
    content: [
      "Clients must provide clear, accurate, and lawful Project requirements.",
      "Clients must supply the information, materials, and approvals reasonably required for a Project.",
      "Clients must review Deliverables promptly and pay agreed fees and disclosed charges.",
      "Clients must not request unlawful work, manipulate reviews, make knowingly false reports, or harass Freelancers.",
    ],
  },
  {
    id: 7,
    title: "Freelancer Responsibilities",
    content: [
      "Freelancers must perform Projects with reasonable care, skill, and diligence.",
      "Freelancers must meet agreed milestones or notify Clients of foreseeable delays.",
      "Deliverables must substantially conform to agreed specifications.",
      "Freelancers must respect confidentiality, data protection, and intellectual property obligations.",
      "Freelancers remain responsible for their business expenses and applicable taxes, subject to law.",
    ],
  },
  {
    id: 8,
    title: "Projects, Orders, and Contract Formation",
    content: [
      "Before work begins, parties should agree on scope, Deliverables, fees, milestones, deadlines, revisions, and intellectual property terms.",
      "Projects may be formed through the Platform's order, offer, proposal, or acceptance process.",
      "Material changes to scope, price, or timelines require the parties' agreement.",
      "The Operator may retain relevant transaction records in accordance with its Privacy Policy and applicable law.",
    ],
  },
  {
    id: 9,
    title: "Payments and Payment Processing",
    content: [
      "Payments must use the methods designated by the Platform where required.",
      "Third-party Payment Providers may impose verification requirements, processing times, and restrictions.",
      "Project Fees, Platform Fees, and other known charges must be disclosed before payment confirmation.",
      "The Operator may apply reasonable fraud screening and security reviews.",
      "Payout delays must be handled in accordance with applicable law and relevant payment arrangements.",
      "Fraud, money laundering, and other prohibited financial activity are not permitted.",
    ],
  },
  {
    id: 10,
    title: "Freelancer Commissions and Platform Fees",
    content: [
      "Freelancer commission: [Insert percentage]% of the applicable Project Fee.",
      "Client service fee: [Insert percentage or fixed amount, or state None].",
      "Withdrawal or payout fee: [Insert amount and conditions].",
      "Currency conversion charges: [Insert applicable method or provider charge].",
      "The fee calculation basis and deductions must be disclosed before the transaction is confirmed.",
      "Fee changes apply prospectively with reasonable notice and any consent required by law.",
      "Refunds and commission adjustments are governed by the Refund and Dispute Policy.",
    ],
  },
  {
    id: 11,
    title: "Project Delivery, Review, and Revisions",
    content: [
      "Freelancers must submit Deliverables through the agreed delivery method.",
      "Clients must review Deliverables within [Insert number] calendar days.",
      "Clients should identify material deficiencies and request corrections within the review period.",
      "Additional revisions outside the agreed scope may incur additional charges approved by the Client.",
    ],
  },
  {
    id: 12,
    title: "Cancellations, Refunds, and Disputes",
    content: [
      "Cancellations and refunds are governed by these Terms and the separate Refund and Dispute Policy.",
      "Refund decisions may consider the agreed scope, work completed, breach of contract, cooperation, evidence, and applicable consumer law.",
      "The Platform may facilitate a full refund, partial refund, revised delivery, or another mutually acceptable resolution.",
      "The internal dispute process does not prevent Users from exercising statutory rights or approaching a competent court or regulator.",
    ],
  },
  {
    id: 13,
    title: "Refund and Dispute Policy",
    content: [
      "Refund requests must relate to genuine transactions and may require supporting evidence.",
      "Before work begins, a refund may be approved subject to lawful and transparently disclosed deductions.",
      "After work begins, refunds may reflect completed work, agreed milestones, and the circumstances of cancellation.",
      "Materially defective or incomplete work may qualify for correction or an appropriate refund.",
      "Disputes should be submitted within [Insert number] calendar days, unless a longer period is required by law.",
      "The Operator may request messages, files, timestamps, and payment records to review disputes.",
      "Nothing in this Policy removes mandatory consumer rights under Nigerian law.",
    ],
  },
  {
    id: 14,
    title: "Intellectual Property Rights",
    content: [
      "Each User retains ownership of intellectual property owned before a Project begins.",
      "Ownership of new Deliverables is determined by the written Project agreement and applicable law.",
      "Payment does not automatically transfer every intellectual property right unless the applicable agreement provides otherwise.",
      "Third-party components, open-source software, fonts, and stock assets remain subject to their applicable licence terms.",
      "Users grant the Operator a limited licence to process Project materials as necessary to operate the Platform and resolve disputes.",
    ],
  },
  {
    id: 15,
    title: "Confidentiality",
    content: [
      "Users must use confidential information only for authorised Project-related purposes.",
      "Users must take reasonable steps to prevent unauthorised access, disclosure, or use.",
      "Users should not share passwords or payment credentials through Project messages.",
      "Disclosure required by law is permitted to the extent legally required.",
    ],
  },
  {
    id: 16,
    title: "Privacy and Data Protection",
    content: [
      "The Operator processes personal information for account management, verification, payments, Project administration, support, security, and legal compliance.",
      "Personal information will be processed in accordance with the Nigeria Data Protection Act 2023 and other applicable requirements.",
      "The Operator will provide required privacy information and implement appropriate security and retention measures.",
      "Information may be shared with Payment Providers, technology providers, professional advisers, and authorities where legally permitted.",
      "International transfers will be handled in accordance with applicable legal requirements.",
      "Privacy requests: [Privacy Contact Email].",
      "Privacy Policy: [Privacy Policy URL].",
    ],
  },
  {
    id: 17,
    title: "Reviews, Ratings, and User Content",
    content: [
      "Reviews must reflect genuine experiences and must not be fabricated or manipulated.",
      "Users are responsible for the content they submit and must hold the necessary rights to provide it.",
      "The Operator may moderate content that violates these Terms or applicable law.",
      "Ratings do not guarantee future performance.",
    ],
  },
  {
    id: 18,
    title: "Prohibited Conduct",
    content: [
      "Fraud, identity theft, money laundering, and other unlawful activity are prohibited.",
      "Users must not compromise Platform security, access accounts without authorisation, or upload malware.",
      "Harassment, discrimination, review manipulation, and intellectual property infringement are prohibited.",
      "Users must not evade Platform fees in breach of applicable agreements or misuse personal information.",
    ],
  },
  {
    id: 19,
    title: "Account Suspension and Termination",
    content: [
      "The Operator may suspend or terminate accounts for material breaches, suspected fraud, security risks, unlawful activity, or legal obligations.",
      "Where appropriate and legally permitted, the Operator will communicate the reason and any available review process.",
      "Account closure requests: [Account Closure Method or Support Email].",
      "Account closure does not automatically resolve outstanding payments, active Projects, or legal recordkeeping requirements.",
    ],
  },
  {
    id: 20,
    title: "Platform Availability and Third-Party Services",
    content: [
      "The Operator will take reasonable steps to maintain the Platform but does not guarantee uninterrupted availability.",
      "Third-party payment, hosting, communication, analytics, and verification services may have separate terms and privacy policies.",
      "The Operator remains responsible for obligations imposed on it by applicable law.",
    ],
  },
  {
    id: 21,
    title: "Disclaimers and Limitation of Liability",
    content: [
      "The Operator does not guarantee a particular commercial outcome or the performance of independent Users.",
      "The Operator remains responsible for its own contractual and legal obligations.",
      "Any exclusion or limitation of liability applies only to the extent permitted by applicable law.",
      "Nothing in these Terms excludes liability that cannot lawfully be excluded or limited.",
    ],
  },
  {
    id: 22,
    title: "Indemnity",
    content: [
      "A User may be responsible for losses or reasonable costs directly caused by their unlawful conduct, infringement, fraud, or material breach, to the extent permitted by law.",
      "An indemnity does not remove mandatory statutory rights or transfer liability that cannot lawfully be transferred.",
      "The Operator cannot use an indemnity to avoid its own non-excludable legal obligations.",
    ],
  },
  {
    id: 23,
    title: "Changes to the Platform or These Terms",
    content: [
      "The Operator may update Platform features, procedures, or these Terms for reasonable operational, legal, security, or commercial reasons.",
      "Material changes will be notified in advance where reasonably practicable and as required by law.",
      "Fee changes are governed by the Freelancer Commissions and Platform Fees section.",
      "Separate consent will be obtained where legally required.",
      "Updated Terms will state their effective date.",
    ],
  },
  {
    id: 24,
    title: "Complaints and Dispute Resolution",
    content: [
      "Users should first contact the other party or Platform support to seek resolution in good faith.",
      "Complaints: [Support Email] or [Complaint Submission Method].",
      "Where internal resolution fails, parties may pursue remedies before a competent court or legally authorised body.",
      "Nothing prevents Users from contacting a relevant regulator or exercising mandatory legal rights.",
    ],
  },
  {
    id: 25,
    title: "Governing Law and Jurisdiction",
    content: [
      "These Terms are governed by the laws of the Federal Republic of Nigeria, subject to mandatory legal protections.",
      "Disputes may be submitted to the competent courts of [Insert State or Federal Capital Territory, Nigeria], subject to applicable law.",
      "Nothing prevents a competent regulator or tribunal from exercising powers conferred by law.",
    ],
  },
  {
    id: 26,
    title: "General Provisions",
    content: [
      "Entire agreement: These Terms and the applicable policies, fee disclosures, and Project agreement govern use of the Platform.",
      "Severability: An unenforceable provision will be applied only to the extent legally permitted.",
      "No waiver: Failure to enforce a provision immediately does not necessarily waive future enforcement.",
      "Assignment: Contractual rights may not be transferred except as permitted by these Terms and applicable law.",
      "Notices may be provided through the Platform, registered email, or another lawful method.",
      "Electronic acceptance and records may document agreement where legally valid.",
      "The English version governs unless applicable law requires otherwise.",
    ],
  },
  {
    id: 27,
    title: "Contact Information",
    content: [
      "Platform: Aether Guild",
      "Operator: [Legal business name]",
      "Email: [Support Email]",
      "Privacy contact: [Privacy Contact Email]",
      "Address: [Business Address, Nigeria]",
      "Website: [Website URL]",
    ],
  },
  {
    id: 28,
    title: "Acknowledgement",
    content: [
      "By creating an account or using Aether Guild, you confirm that you have had the opportunity to review these Terms and agree to comply with them, subject to applicable legal requirements.",
    ],
  },
];

// import { terms, termsMetadata } from "./terms";

// export default function TermsAndConditions() {
//   return (
//     <main className="mx-auto max-w-4xl px-6 py-12 text-gray-800">
//       <h1 className="mb-3 text-3xl font-bold">
//         {termsMetadata.platformName}
//       </h1>

//       <p className="mb-2 text-gray-600">
//         {termsMetadata.documentTitle}
//       </p>

//       <p className="mb-8 text-sm text-gray-500">
//         Effective: {termsMetadata.effectiveDate}
//         {" · "}
//         Last updated: {termsMetadata.lastUpdated}
//       </p>

// {terms.map((section) => (
//   <section key={section.id} className="mb-8">
//     <h2 className="mb-3 text-xl font-semibold">
//       {section.id}. {section.title}
//     </h2>

//     <div className="space-y-3 leading-7">
//       {section.content.map((paragraph, index) => (
//         <p key={index}>{paragraph}</p>
//       ))}
//     </div>
//   </section>
// ))}
//     </main>
//   );
// }

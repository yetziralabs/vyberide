import type { Metadata } from "next";
import { EmailValue, Fill, LegalPage, type LegalSection } from "@/components/LegalPage";
import { privacyDetails as d } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy — Vyberide",
  description:
    "How Vyberide collects, uses, stores, shares and protects your information across our website, apps and services.",
};

const sections: LegalSection[] = [
  {
    id: "introduction",
    title: "Introduction",
    blocks: [
      { p: "Welcome to Vyberide." },
      {
        p: "At Vyberide, we value your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, store, share, and protect your information when you access our website, mobile applications, and related services.",
      },
      { p: "By using Vyberide, you acknowledge that you have read and understood this Privacy Policy." },
    ],
  },
  {
    id: "information-we-collect",
    title: "Information We Collect",
    blocks: [
      { p: "We may collect the following categories of information:" },
      { h: "Personal Information" },
      { ul: ["Full name", "Email address", "Phone number", "Profile information", "Account credentials"] },
      { h: "Location Information" },
      {
        ul: [
          "Pickup and drop-off locations",
          "Real-time location during active trips",
          "Trip routes and journey history",
        ],
      },
      { h: "Payment Information" },
      { ul: ["Selected payment method", "Transaction references", "Payment history", "Billing details"] },
      { p: "Card information may be processed securely by third-party payment providers." },
      { h: "Driver Information" },
      { p: "For drivers, we may collect:" },
      {
        ul: [
          "Driving licence information",
          "Vehicle registration details",
          "Identity verification documents",
          "Bank account details for payouts",
          "Vehicle information and inspection records",
        ],
      },
      { h: "Technical Information" },
      {
        ul: [
          "Device type and operating system",
          "IP address",
          "App usage information",
          "Browser information",
          "Log and diagnostic data",
        ],
      },
    ],
  },
  {
    id: "how-we-use",
    title: "How We Use Your Information",
    blocks: [
      { p: "We use your information to:" },
      {
        ul: [
          "Create and manage your account.",
          "Facilitate ride bookings and transportation services.",
          "Connect passengers with available drivers.",
          "Process payments, refunds, and settlements.",
          "Verify driver identities and eligibility.",
          "Provide customer support.",
          "Send booking updates and notifications.",
          "Improve our platform and user experience.",
          "Detect and prevent fraud or unauthorised activities.",
          "Comply with applicable legal obligations.",
        ],
      },
    ],
  },
  {
    id: "how-we-share",
    title: "How We Share Your Information",
    blocks: [
      { p: "We may share relevant information with:" },
      {
        dl: [
          {
            term: "Passengers and Drivers",
            desc: "Information necessary to coordinate and complete a ride, such as names, pickup locations, and trip details.",
          },
          { term: "Payment Providers", desc: "Information required to process payments and refunds." },
          {
            term: "Service Providers",
            desc: "Trusted partners who assist with hosting, analytics, communications, identity verification, and platform operations.",
          },
          {
            term: "Legal Authorities",
            desc: "Where disclosure is required by law or necessary to respond to valid legal requests.",
          },
        ],
      },
      { p: "We do not sell your personal information." },
    ],
  },
  {
    id: "location",
    title: "Location Information",
    blocks: [
      { p: "Vyberide uses location information to:" },
      {
        ul: [
          "Identify nearby available drivers.",
          "Determine pickup and drop-off points.",
          "Support navigation and trip tracking.",
          "Improve ride coordination and safety.",
        ],
      },
      {
        p: "You can manage location permissions through your device settings. However, disabling location access may limit some platform features.",
      },
    ],
  },
  {
    id: "security",
    title: "Data Security",
    blocks: [
      {
        p: "We implement appropriate technical and organisational measures to protect your personal information against unauthorised access, alteration, disclosure, loss, or misuse.",
      },
      { p: "However, no digital platform can guarantee absolute security." },
    ],
  },
  {
    id: "retention",
    title: "Data Retention",
    blocks: [
      {
        p: "We retain personal information only for as long as reasonably necessary to provide our services, fulfil legitimate business purposes, resolve disputes, and meet legal or regulatory obligations.",
      },
      { p: "When information is no longer required, we take appropriate steps to delete or anonymise it." },
    ],
  },
  {
    id: "your-rights",
    title: "Your Privacy Rights",
    blocks: [
      { p: "Subject to applicable laws, you may have the right to:" },
      {
        ul: [
          "Request access to your personal information.",
          "Request correction of inaccurate information.",
          "Request deletion of your personal information.",
          "Object to certain data processing activities.",
          "Request restriction of processing.",
          "Withdraw consent where processing is based on consent.",
          "Request a copy of your personal information where applicable.",
          "Lodge a complaint with the relevant data protection authority.",
        ],
      },
      { p: "To exercise these rights, contact us using the details below." },
    ],
  },
  {
    id: "children",
    title: "Children's Privacy",
    blocks: [
      {
        p: "Vyberide is not intended for individuals who do not meet the applicable minimum age requirements for using our services.",
      },
      { p: "We do not knowingly collect personal information from children in violation of applicable laws." },
    ],
  },
  {
    id: "third-party",
    title: "Third-Party Services",
    blocks: [
      {
        p: "Our platform may contain links or integrations with third-party services. We are not responsible for the privacy practices of external platforms. We encourage users to review their respective privacy policies.",
      },
    ],
  },
  {
    id: "changes",
    title: "Changes to This Policy",
    blocks: [
      {
        p: "We may update this Privacy Policy periodically to reflect changes in our services, legal obligations, or data practices.",
      },
      { p: "Any updates will be published on this page with a revised effective date." },
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      effectiveDate={d.effectiveDate}
      lastUpdated={d.lastUpdated}
      sections={sections}
      contactIntro="For privacy-related questions, requests, or complaints, contact:"
      contact={[
        { label: "Email", value: <EmailValue email={d.email} placeholder="Insert Privacy Email" /> },
        { label: "Website", value: <Fill value={d.website} placeholder="Insert Website URL" /> },
        { label: "Address", value: <Fill value={d.address} placeholder="Insert Registered Business Address" /> },
      ]}
      closing={
        <>
          Your privacy matters. <span className="text-accent-ink">Thank you for trusting Vyberide.</span>
        </>
      }
    />
  );
}

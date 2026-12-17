import type { Metadata } from "next";
import { EmailValue, Fill, LegalPage, type LegalSection } from "@/components/LegalPage";
import { privacyDetails, termsDetails } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms & Conditions — Vyberide",
  description:
    "The terms that govern your use of the Vyberide website, passenger app, driver app and related services.",
};

const sections: LegalSection[] = [
  {
    id: "introduction",
    title: "Introduction",
    blocks: [
      { p: "Welcome to Vyberide." },
      {
        p: "These Terms & Conditions govern your access to and use of the Vyberide website, passenger application, driver application, and related services.",
      },
      {
        p: "By creating an account or using our services, you agree to these Terms & Conditions. If you do not agree, you should discontinue using the platform.",
      },
    ],
  },
  {
    id: "about",
    title: "About Vyberide",
    blocks: [
      {
        p: "Vyberide is an electric mobility and ride-hailing platform designed to connect passengers with drivers operating eligible vehicles.",
      },
      {
        p: "We provide a technology platform that facilitates ride requests, driver-passenger connections, payments, trip management, and related services.",
      },
    ],
  },
  {
    id: "eligibility",
    title: "Eligibility and Account Registration",
    blocks: [
      { p: "To use Vyberide, you must:" },
      {
        ul: [
          "Meet the applicable minimum age requirements.",
          "Provide accurate and complete registration information.",
          "Maintain the confidentiality of your account credentials.",
          "Keep your account information updated.",
          "Use the platform lawfully.",
        ],
      },
      { p: "You are responsible for activities carried out through your account." },
    ],
  },
  {
    id: "passenger-responsibilities",
    title: "Passenger Responsibilities",
    blocks: [
      { p: "As a passenger, you agree to:" },
      {
        ul: [
          "Provide accurate pickup and destination details.",
          "Treat drivers respectfully.",
          "Follow applicable safety instructions.",
          "Pay the displayed or confirmed ride fare.",
          "Avoid fraudulent or abusive activities.",
          "Cancel bookings responsibly and in accordance with applicable cancellation terms.",
        ],
      },
    ],
  },
  {
    id: "driver-responsibilities",
    title: "Driver Responsibilities",
    blocks: [
      { p: "Drivers using Vyberide agree to:" },
      {
        ul: [
          "Provide accurate personal and vehicle information.",
          "Maintain valid driving and vehicle documentation.",
          "Complete required verification procedures.",
          "Operate vehicles in accordance with applicable laws.",
          "Maintain acceptable vehicle safety and operating standards.",
          "Treat passengers professionally and respectfully.",
          "Follow accepted ride requests responsibly.",
          "Report relevant vehicle or safety issues.",
        ],
      },
      { p: "Drivers must not use the platform for unlawful activities." },
    ],
  },
  {
    id: "bookings",
    title: "Ride Bookings",
    blocks: [
      { p: "Passengers can request rides through the Vyberide application." },
      {
        p: "A booking may be subject to driver availability, location coverage, vehicle availability, and other operational conditions.",
      },
      {
        p: "Ride details, including pickup location, destination, estimated fare, and payment method, will be displayed where available.",
      },
      { p: "A ride is confirmed when the platform provides the relevant booking confirmation." },
    ],
  },
  {
    id: "fares",
    title: "Fares and Payments",
    blocks: [
      { p: "Vyberide accepts card payments only. Cash and bank transfer are not accepted." },
      { p: "Passengers agree to pay the applicable fare for completed rides." },
      { p: "Displayed fares may be estimates until the final fare is confirmed." },
      {
        p: "Where applicable, additional charges, cancellation fees, or adjustments may apply and will be communicated through the platform.",
      },
    ],
  },
  {
    id: "cancellations",
    title: "Cancellations and Refunds",
    blocks: [
      { p: "Passengers and drivers may cancel rides in accordance with the platform's cancellation procedures." },
      { p: "Cancellation fees may apply depending on the circumstances and applicable cancellation policy." },
      { p: "Refund requests will be reviewed based on the transaction details and applicable refund guidelines." },
      { p: "Approved refunds will be processed through the relevant payment channel." },
    ],
  },
  {
    id: "safety",
    title: "Safety and Conduct",
    blocks: [
      { p: "Vyberide encourages responsible and respectful conduct throughout every journey." },
      { p: "Users must not:" },
      {
        ul: [
          "Engage in harassment, discrimination, or abusive behaviour.",
          "Provide false identity or vehicle information.",
          "Use the platform for illegal activities.",
          "Interfere with the safety of other users.",
          "Attempt to manipulate bookings or payments.",
        ],
      },
      { p: "Users should report safety concerns through the available support channels." },
    ],
  },
  {
    id: "suspension",
    title: "Account Suspension and Termination",
    blocks: [
      { p: "Vyberide may restrict, suspend, or terminate accounts where:" },
      {
        ul: [
          "These Terms are violated.",
          "Fraudulent activities are detected.",
          "False information is provided.",
          "Safety or security concerns arise.",
          "Continued access is prohibited by law.",
        ],
      },
      { p: "Where appropriate, users may be notified of the reason for the action." },
      {
        p: "Users may also request account deletion through the available account settings or support channels, subject to applicable legal and retention requirements.",
      },
    ],
  },
  {
    id: "availability",
    title: "Platform Availability",
    blocks: [
      {
        p: "We aim to keep Vyberide accessible and reliable. However, we do not guarantee uninterrupted availability.",
      },
      {
        p: "Services may occasionally be affected by maintenance, technical issues, network interruptions, or operational limitations.",
      },
    ],
  },
  {
    id: "liability",
    title: "Limitation of Liability",
    blocks: [
      {
        p: "To the extent permitted by applicable law, Vyberide shall not be liable for indirect or consequential losses arising from the use of the platform.",
      },
      { p: "Nothing in these Terms excludes or limits liability that cannot legally be excluded or limited." },
    ],
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property",
    blocks: [
      {
        p: "All Vyberide branding, logos, website content, application interfaces, designs, and other proprietary materials belong to Vyberide or its respective licensors.",
      },
      {
        p: "Users may not reproduce, distribute, modify, or commercially exploit these materials without prior written permission.",
      },
    ],
  },
  {
    id: "third-party",
    title: "Third-Party Services",
    blocks: [
      {
        p: "Vyberide may integrate with third-party payment processors, mapping providers, communication services, and other external platforms.",
      },
      { p: "Your use of these services may also be subject to their respective terms and policies." },
    ],
  },
  {
    id: "changes",
    title: "Changes to These Terms",
    blocks: [
      { p: "We reserve the right to update these Terms & Conditions when necessary." },
      { p: "Updated versions will be published on our website with a revised effective date." },
      {
        p: "Continued use of the platform after changes take effect constitutes acceptance where permitted by law.",
      },
    ],
  },
  {
    id: "governing-law",
    title: "Governing Law",
    blocks: [
      {
        p: "These Terms & Conditions shall be governed by the laws of the Federal Republic of Nigeria, subject to applicable legal requirements.",
      },
    ],
  },
];

export default function TermsPage() {
  const t = termsDetails;
  const p = privacyDetails;
  return (
    <LegalPage
      title="Terms & Conditions"
      effectiveDate={t.effectiveDate}
      lastUpdated={t.lastUpdated}
      sections={sections}
      contactTitle="Contact Information"
      contactTeam="Vyberide Support Team"
      contactIntro="For questions or concerns regarding these Terms, contact:"
      contact={[
        { label: "Email", value: <EmailValue email={t.supportEmail} placeholder="Insert Support Email" /> },
        { label: "Website", value: <Fill value={p.website} placeholder="Insert Website URL" /> },
        { label: "Address", value: <Fill value={p.address} placeholder="Insert Registered Business Address" /> },
      ]}
      closing={
        <>
          Thank you for choosing Vyberide.{" "}
          <span className="text-accent-ink">Let&apos;s move towards a cleaner tomorrow.</span>
        </>
      }
    />
  );
}

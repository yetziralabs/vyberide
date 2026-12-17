import type { Metadata } from "next";
import { EmailValue, Fill, LegalPage, type LegalSection } from "@/components/LegalPage";
import { cookieDetails, privacyDetails } from "@/content/site";

export const metadata: Metadata = {
  title: "Cookie Policy — Vyberide",
  description: "How Vyberide uses cookies and similar technologies on our website, and how to manage your preferences.",
};

const sections: LegalSection[] = [
  {
    id: "introduction",
    title: "Introduction",
    blocks: [
      { p: "This Cookie Policy explains how Vyberide uses cookies and similar technologies when you visit our website." },
      {
        p: "These technologies help us improve website functionality, understand how visitors interact with our platform, and provide a better browsing experience.",
      },
    ],
  },
  {
    id: "what-are-cookies",
    title: "What Are Cookies?",
    blocks: [
      { p: "Cookies are small text files stored on your device when you visit a website." },
      {
        p: "They help websites remember certain information about your browsing activity, preferences, and interactions.",
      },
    ],
  },
  {
    id: "types",
    title: "Types of Cookies We Use",
    blocks: [
      { h: "Strictly Necessary Cookies" },
      { p: "These cookies are essential for the website to function properly." },
      { p: "They may support:" },
      { ul: ["Website security.", "Session management.", "Navigation.", "Basic website functionality."] },
      { p: "These cookies cannot generally be disabled through our website's cookie controls." },
      { h: "Functional Cookies" },
      { p: "These cookies help remember your preferences and improve your browsing experience." },
      { p: "They may remember:" },
      { ul: ["Language preferences.", "Region settings.", "Previously selected website preferences."] },
      { h: "Analytics Cookies" },
      { p: "These cookies help us understand how visitors interact with our website." },
      { p: "They may collect information such as:" },
      {
        ul: [
          "Pages visited.",
          "Time spent on pages.",
          "Website traffic patterns.",
          "Browser and device information.",
        ],
      },
      { p: "We use this information to improve our website and services." },
      { h: "Marketing Cookies" },
      {
        p: "Where enabled and with the required consent, these cookies may help measure advertising performance and provide relevant promotional content.",
      },
    ],
  },
  {
    id: "how-we-use",
    title: "How We Use Cookies",
    blocks: [
      { p: "Vyberide may use cookies to:" },
      {
        ul: [
          "Improve website performance.",
          "Remember user preferences.",
          "Understand website traffic.",
          "Monitor website functionality.",
          "Improve user experience.",
          "Measure marketing effectiveness where applicable.",
        ],
      },
    ],
  },
  {
    id: "third-party",
    title: "Third-Party Cookies",
    blocks: [
      {
        p: "Some cookies may be placed by third-party services integrated into our website, such as analytics, advertising, or embedded content providers.",
      },
      { p: "These providers may collect information according to their own privacy and cookie policies." },
    ],
  },
  {
    id: "managing",
    title: "Managing Your Cookie Preferences",
    blocks: [
      {
        p: "When you visit our website, you may be presented with a cookie consent banner that allows you to manage your preferences.",
      },
      { p: "Depending on the available options, you may:" },
      { ul: ["Accept all cookies.", "Reject non-essential cookies.", "Customise your cookie preferences."] },
      { p: "You can also manage or delete cookies through your browser settings." },
      { p: "Please note that disabling certain cookies may affect website functionality." },
    ],
  },
  {
    id: "retention",
    title: "Cookie Retention",
    blocks: [
      { p: "Cookies may remain on your device for different periods." },
      {
        p: "Session cookies are deleted when you close your browser, while persistent cookies remain until they expire or are manually deleted.",
      },
      { p: "The retention period depends on the specific cookie and its purpose." },
    ],
  },
  {
    id: "changes",
    title: "Changes to This Cookie Policy",
    blocks: [
      {
        p: "We may update this Cookie Policy periodically to reflect changes in our technology, services, or legal requirements.",
      },
      { p: "Any updates will be published on this page with a revised effective date." },
    ],
  },
];

export default function CookiePolicyPage() {
  const p = privacyDetails;
  return (
    <LegalPage
      title="Cookie Policy"
      effectiveDate={cookieDetails.effectiveDate}
      lastUpdated={cookieDetails.lastUpdated}
      sections={sections}
      contactIntro="If you have questions about our use of cookies, contact:"
      contact={[
        { label: "Email", value: <EmailValue email={p.email} placeholder="Insert Privacy Email" /> },
        { label: "Website", value: <Fill value={p.website} placeholder="Insert Website URL" /> },
      ]}
      closing={<span className="text-accent-ink">Thank you for visiting Vyberide.</span>}
    />
  );
}

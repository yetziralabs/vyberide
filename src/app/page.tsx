import { BackToTop } from "@/components/BackToTop";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { RevealObserver } from "@/components/Reveal";
import { Contact, Drive, Faq, HowItWorks, Pillars, QuietRide, Safety } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-night"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Pillars />
        <HowItWorks />
        <QuietRide />
        <Safety />
        <Drive />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <RevealObserver />
      <BackToTop />
    </>
  );
}

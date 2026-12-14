import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problems from "@/components/Problems";
import Solutions from "@/components/Solutions";
import WhyGoDev from "@/components/WhyGoDev";
import Portfolio from "@/components/Portfolio";
import Process from "@/components/Process";
import BeforeAfter from "@/components/BeforeAfter";
import LeadMagnet from "@/components/LeadMagnet";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function HomePage() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Problems />
      <Solutions />
      <Portfolio />
      <WhyGoDev />
      <Process />
      <BeforeAfter />
      <LeadMagnet />
      <Faq />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}

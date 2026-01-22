import { Header } from '@/app/components/Header';
import { HeroSection } from '@/app/components/HeroSection';
import { ServicesSection } from '@/app/components/ServicesSection';
import { PricingTable } from '@/app/components/PricingTable';
import { GuaranteeSection } from '@/app/components/GuaranteeSection';
import { BeforeAfterSection } from '@/app/components/BeforeAfterSection';
import { BenefitsSection } from '@/app/components/BenefitsSection';
import { ProcessSection } from '@/app/components/ProcessSection';
import { WhatsAppCTA } from '@/app/components/WhatsAppCTA';
import { LocalSEO } from '@/app/components/LocalSEO';
import { FAQSection } from '@/app/components/FAQSection';
import { ReviewsSection } from '@/app/components/ReviewsSection';
import { Footer } from '@/app/components/Footer';
import { FloatingCTA } from '@/app/components/FloatingCTA';

export default function App() {
  return (
    <div className="min-h-screen bg-white font-['Inter',sans-serif]">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <PricingTable />
        <GuaranteeSection />
        <BeforeAfterSection />
        <BenefitsSection />
        <ProcessSection />
        <WhatsAppCTA />
        <LocalSEO />
        <FAQSection />
        <ReviewsSection />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}
import { ContactSection } from '../components/Contact';
import { ProductShowcase } from '../components/Dashboard';
import { FAQ } from '../components/FAQ';
import {
  BenefitsSection, FeatureSection, FinalCTA, Footer, HeroSection, HowItWorks,
  PricingSection, SolutionsSection, Testimonials,
} from '../components/Marketing';
import { MotionProvider } from '../components/Motion';
import { Navbar } from '../components/Navigation';
import { site } from '../config/site';

export default function Home() {
  return (
    <MotionProvider>
      <Navbar login={site.login} signup={site.signup} />
      <main id="main">
        <HeroSection signup={site.signup} />
        <FeatureSection />
        <ProductShowcase />
        <HowItWorks />
        <SolutionsSection />
        <PricingSection />
        <BenefitsSection />
        <Testimonials />
        <FAQ />
        <FinalCTA signup={site.signup} />
        <ContactSection email={site.email} phone={site.phone} address={site.address}
          salesAvailable={Boolean(process.env.SALES_INQUIRY_ENDPOINT)} demoAvailable={Boolean(process.env.DEMO_INQUIRY_ENDPOINT)} />
      </main>
      <Footer site={site} />
    </MotionProvider>
  );
}

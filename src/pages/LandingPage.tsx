import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/sections/Hero';
import InvestmentCategories from '@/sections/InvestmentCategories';
import About from '@/sections/About';
import InvestmentPlans from '@/sections/InvestmentPlans';
import WhyChooseUs from '@/sections/WhyChooseUs';
import Statistics from '@/sections/Statistics';
import Testimonials from '@/sections/Testimonials';
import Blog from '@/sections/Blog';
import CTA from '@/sections/CTA';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#151515]">
      <Header />
      <main>
        <Hero />
        <InvestmentCategories />
        <About />
        <InvestmentPlans />
        <WhyChooseUs />
        <Statistics />
        <Testimonials />
        <Blog />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import CategoriesSection from './components/CategoriesSection';
import CatalogSection from './components/CatalogSection';
import WhyChooseSection from './components/WhyChooseSection';
import WorkflowSection from './components/WorkflowSection';
import LegalitySection from './components/LegalitySection';
import InquirySection from './components/InquirySection';
import Footer from './components/Footer';
import type { ProcurementCategoryOption } from './utils/rfq';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<ProcurementCategoryOption>(
    'Multi-Category Procurement (Combined)'
  );

  const scrollToInquiry = () => {
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCategoryForRfq = (category: ProcurementCategoryOption) => {
    setSelectedCategory(category);
    scrollToInquiry();
  };

  return (
    <div className="min-h-screen bg-white text-[#0B2C4D]">
      <Navbar onRequestRfq={scrollToInquiry} />

      <main>
        <HeroSection onConsultClick={scrollToInquiry} />
        <AboutSection />
        <CategoriesSection onSelectCategoryForRfq={handleSelectCategoryForRfq} />
        <CatalogSection />
        <WhyChooseSection />
        <WorkflowSection />

        <section className="bg-white py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              <LegalitySection />
              <InquirySection
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

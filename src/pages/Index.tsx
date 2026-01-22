import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import BestsellersSection from "@/components/home/BestsellersSection";
import CategoriesSection from "@/components/home/CategoriesSection";
import TechnologiesSection from "@/components/home/TechnologiesSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import MissionSection from "@/components/home/MissionSection";
import LifestyleSection from "@/components/home/LifestyleSection";
import CTASection from "@/components/home/CTASection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <BestsellersSection />
        <CategoriesSection />
        <TechnologiesSection />
        <MissionSection />
        <TestimonialsSection />
        <LifestyleSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;

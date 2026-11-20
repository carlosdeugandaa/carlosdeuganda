import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechCarousel from "@/components/TechCarousel";
import Services from "@/components/Services";
import AboutSection from "@/components/AboutSection";
import Testimonials from "@/components/Testimonials";
import FeaturedWork from "@/components/FeaturedWork";
import FaqSection from "@/components/FaqSection";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <div className="bg-noise" />
      
      <Navbar />
      
      <main>
        {/* 1. The Hook */}
        <Hero />
        <TechCarousel />
        
        {/* 2. The Offer */}
        <Services />
        
        {/* 3. The Trust */}
        <Testimonials />
        
        {/* 4. The Authority */}
        <FeaturedWork />
        <AboutSection />
        
        {/* 5. The Objections Handled */}
        <FaqSection />
        
        {/* 6. The Close */}
        <ContactCTA />
      </main>
      
      <Footer />
    </>
  );
        }

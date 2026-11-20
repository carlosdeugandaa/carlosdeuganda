import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechCarousel from "@/components/TechCarousel";
import AboutSection from "@/components/AboutSection";
import Testimonials from "@/components/Testimonials";
import Services from "@/components/Services";
import FeaturedWork from "@/components/FeaturedWork";
import FaqSection from "@/components/FaqSection";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import QuoteForm from "@/components/QuoteForm";
export default function Home() {
  return (
    <>
      <div className="bg-noise" />
      <Navbar />
      
      <main>
        {/* 1. Hook + Image */}
        <Hero />
        
        {/* 2. My Stack */}
        <TechCarousel />
        
        {/* 3. The Story */}
        <AboutSection />
        
        {/* 4. Social Proof (Carousel) */}
        <Testimonials />
        
        {/* 5. The Offer (Pricing) */}
        <Services />
        <QuoteForm />
        {/* 6. The Work */}
        <FeaturedWork />
        
        {/* 7. Objections */}
        <FaqSection />
        
        {/* 8. The Close */}
        <ContactCTA />
      </main>
      
      <Footer />
    </>
  );
      }

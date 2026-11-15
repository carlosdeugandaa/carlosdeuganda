import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import TechCarousel from "@/components/TechCarousel";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import FeaturedWork from "@/components/FeaturedWork";
import BlogPreview from "@/components/BlogPreview";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* Adds the noise texture overlay to the whole site */}
      <div className="bg-noise" />
      
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <TechCarousel />
        <Services />
        
        {/* New Premium Sections */}
        <Testimonials />
        <FeaturedWork />
        <BlogPreview />
        
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}

'use client';

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechCarousel from "@/components/TechCarousel";
import Testimonials from "@/components/Testimonials";
import Services from "@/components/Services";
import FeaturedWork from "@/components/FeaturedWork";
import FaqSection from "@/components/FaqSection";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <div className="bg-noise"></div>
      <Navbar />
      
      <main>
        <Hero />
        <TechCarousel />
        <Testimonials />
        <Services />
        <FeaturedWork />
        <FaqSection />
        <ContactCTA />
      </main>
      
      <Footer />
    </>
  );
}
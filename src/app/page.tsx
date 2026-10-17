/* ============================================================
   page.tsx  —  HOMEPAGE  (/)
   ------------------------------------------------------------
   Assembles all homepage sections in order, top to bottom.

   NOTE: This is NOT layout.tsx.
     - page.tsx    -> what renders at "/"
     - layout.tsx  -> the wrapper around EVERY page
   ============================================================ */

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import TechCarousel from "@/components/TechCarousel";
import Services from "@/components/Services";
import FeaturedWork from "@/components/FeaturedWork";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Stats />
        <TechCarousel />
        <Services />
        <FeaturedWork />
        <ContactCTA />
      </main>

      <Footer />
    </>
  );
}

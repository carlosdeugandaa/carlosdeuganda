/* ============================================================
   page.tsx  —  HOMEPAGE  (/)
   ------------------------------------------------------------
   In Next.js (App Router), whatever is exported as `default`
   from this file becomes the page rendered at "/".

   This file is INTENTIONALLY minimal — it just stacks
   the section components in the order we want them to appear
   on screen, top to bottom:

       Navbar        -> fixed header with links
       Hero          -> name + role + CTA buttons
       Stats         -> 2+ / 10+ / 90%
       TechCarousel  -> infinite scrolling tech icons
       Services      -> what I do (3 columns)
       FeaturedWork  -> dark section, project cards
       ContactCTA    -> big closing call-to-action
       Footer        -> copyright + socials

   Why split it like this?  Because every section lives in its
   own file under src/components/. That means:
     - Editing one section can't break another
     - We can reuse a section on another page if we want
     - Vercel only re-builds what changed
   ============================================================ */

// --- Imports --------------------------------------------------
// Each import below pulls in a section component.
// The "@/..." shortcut means "start from /src" (see tsconfig.json).
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import TechCarousel from "@/components/TechCarousel";
import Services from "@/components/Services";
import FeaturedWork from "@/components/FeaturedWork";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";

// --- Page -----------------------------------------------------
export default function Home() {
  return (
    // A fragment (<>...</>) wraps everything without adding
    // an extra <div> to the page — cleaner HTML output.
    <>
      {/* Fixed top navigation */}
      <Navbar />

      {/* Everything between navbar and footer goes inside <main>
          so screen readers and search engines know it's the
          primary content of the page. */}
      <main>
        {/* 1. Above-the-fold hero: your name + tagline + CTAs */}
        <Hero />

        {/* 2. Quick numbers: experience, projects, satisfaction */}
        <Stats />

        {/* 3. Infinite-scrolling strip of tech logos */}
        <TechCarousel />

        {/* 4. Three-column grid: Websites / Apps / Digital Graphics */}
        <Services />

        {/* 5. Dark section featuring selected projects */}
        <FeaturedWork />

        {/* 6. Big closing "Have a project in mind?" call-to-action */}
        <ContactCTA />
      </main>

      {/* Site footer with copyright + links */}
      <Footer />

      {/* NOTE: The floating WhatsApp button will be added LATER
          as its own component (File 17.5) and mounted in
          layout.tsx so it appears on EVERY page — not just home. */}
    </>
  );
  }

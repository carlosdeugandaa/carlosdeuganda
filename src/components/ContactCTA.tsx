/* ============================================================
   ContactCTA.tsx  —  CLOSING CALL-TO-ACTION
   ------------------------------------------------------------
   The big, centered, dramatic "let's work together" moment at
   the bottom of the homepage, right before the footer.

   Structure:
     1. Big serif headline   ->  "Have a project in mind?"
     2. Supporting line      ->  "Let's build something worth talking about."
     3. Big button           ->  "Start a project"  (-> /contact)

   Design intent:
     - Lots of whitespace so the message lands cleanly.
     - One clear action (visit the contact page).
     - dropcap on the heading gives it the italic accent letter,
       matching the rest of the site's editorial style.

   Animation:
     - Headline -> tagline -> button, staggered 150ms apart.
   ============================================================ */


/* "use client" because framer-motion uses browser APIs. */
"use client";

import { motion } from "framer-motion";
import Link from "next/link";


export default function ContactCTA() {
  return (
    /* ----------------------------------------------------------
       SECTION WRAPPER
       ----------------------------------------------------------
       px-6   ->  horizontal padding on phones
       py-32  ->  EXTRA vertical space (bigger than other sections)
                  to make this closing moment feel spacious and calm
       text-center -> everything centered inside
       ---------------------------------------------------------- */
    <section className="px-6 py-32 text-center">

      {/* ----------------------------------------------------
         HEADLINE  —  "Have a project in mind?"
         ----------------------------------------------------
         - font-serif          ->  Instrument Serif elegance
         - text-5xl md:text-7xl ->  huge on desktop
         - leading-tight       ->  keeps multi-line headlines
                                   from sprawling
         - dropcap             ->  first letter becomes italic
                                   terracotta (see globals.css)
         ---------------------------------------------------- */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="font-serif text-5xl md:text-7xl leading-tight dropcap"
      >
        Have a project in mind?
      </motion.h2>

      {/* ----------------------------------------------------
         SUPPORTING LINE
         ----------------------------------------------------
         Muted grey, one line. Delayed 150ms after the headline.
         max-w-md mx-auto keeps it from stretching too wide.
         ---------------------------------------------------- */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="mt-6 text-[#6b6b6b] max-w-md mx-auto"
      >
        Let's build something worth talking about.
      </motion.p>

      {/* ----------------------------------------------------
         THE BUTTON
         ----------------------------------------------------
         A big dark pill button that links to /contact.
         Delayed 300ms so it appears after the text settles.

         hover:bg-[#c56a4e]  ->  turns terracotta on hover
         rounded-full        ->  pill shape
         px-10 py-4          ->  BIG — visually the "final"
                                 invitation on the page
         ---------------------------------------------------- */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="mt-10"
      >
        <Link
          href="/contact"
          className="inline-block px-10 py-4 bg-[#1a1a1a] text-[#f7f5f0] rounded-full hover:bg-[#c56a4e] transition"
        >
          Start a project
        </Link>
      </motion.div>

    </section>
  );
}

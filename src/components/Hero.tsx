/* ============================================================
   Hero.tsx  —  HERO SECTION (top of homepage)
   ------------------------------------------------------------
   The first thing a visitor sees. Big, editorial, cinematic.

   Content:
     1. Location line  ->  "Luzira · Kampala · Uganda"
     2. Massive name   ->  "Carlos De Uganda" (C in italic accent)
     3. Tagline        ->  what you do, in one line
     4. Buttons        ->  "View Work" + "Get in Touch"

   Animation (via framer-motion):
     Each block fades + slides up on page load, staggered.
     Order: location -> name -> tagline -> buttons.
   ============================================================ */


/* "use client" because framer-motion uses browser APIs
   (it needs to be a Client Component in Next.js App Router). */
"use client";

import { motion } from "framer-motion";
import Link from "next/link";


export default function Hero() {
  return (
    /* ----------------------------------------------------------
       SECTION WRAPPER
       ----------------------------------------------------------
       min-h-screen ->  at least full viewport height
       flex + items-center -> vertically center the content
       px-6         ->  safe horizontal padding on phones
       pt-24        ->  push down so fixed navbar doesn't overlap
       ---------------------------------------------------------- */
    <section className="min-h-screen flex items-center px-6 pt-24">
      <div className="max-w-6xl mx-auto w-full">

        {/* ----------------------------------------------------
           1) LOCATION LINE
           ----------------------------------------------------
           Small, uppercase, wide letter-spacing.
           Fades in first (delay 0, duration 0.6s).
           initial  -> hidden + 20px lower
           animate  -> visible + in place
           ---------------------------------------------------- */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-sm uppercase tracking-widest text-[#6b6b6b] mb-6"
        >
          Luzira · Kampala · Uganda
        </motion.p>

        {/* ----------------------------------------------------
           2) MASSIVE NAME
           ----------------------------------------------------
           font-serif      ->  the elegant Instrument Serif
           text-[13vw]     ->  scales with viewport on phones
           md:text-[7vw]   ->  switches to 7vw on tablet+
           leading-[0.95]  ->  tight line-height for editorial look
           tracking-tight  ->  slightly tighter letter spacing

           The <span> inside turns just the "C" into:
             - italic
             - terracotta accent color
           That's the "dropcap-style" signature detail.
           ---------------------------------------------------- */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-serif text-[13vw] md:text-[7vw] leading-[0.95] tracking-tight"
        >
          <span className="italic text-[#c56a4e]">C</span>arlos
          <br />
          De Uganda
        </motion.h1>

        {/* ----------------------------------------------------
           3) TAGLINE
           ----------------------------------------------------
           Short one-liner under the name. Max width so it wraps
           nicely on desktop instead of stretching full width.
           Delayed 0.3s so it appears after the name settles.
           ---------------------------------------------------- */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-8 max-w-xl text-lg text-[#6b6b6b] leading-relaxed"
        >
          Full-stack developer building websites, apps, and digital graphics
          that feel effortless — from Kampala to the world.
        </motion.p>

        {/* ----------------------------------------------------
           4) CTA BUTTONS
           ----------------------------------------------------
           Primary:   solid dark pill   ->  "View Work →"
           Secondary: outlined pill      ->  "Get in Touch"

           Both have:
             - rounded-full  (pill shape)
             - hover color shift to terracotta
             - smooth 300ms transition

           flex-wrap keeps them from squishing on tiny screens.
           Delayed 0.5s so they appear last.
           ---------------------------------------------------- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          {/* Primary button — solid dark, links to /work */}
          <Link
            href="/work"
            className="px-7 py-3 bg-[#1a1a1a] text-[#f7f5f0] rounded-full text-sm hover:bg-[#c56a4e] transition"
          >
            View Work →
          </Link>

          {/* Secondary button — outlined, links to /contact */}
          <Link
            href="/contact"
            className="px-7 py-3 border border-[#1a1a1a]/20 rounded-full text-sm hover:border-[#c56a4e] hover:text-[#c56a4e] transition"
          >
            Get in Touch
          </Link>
        </motion.div>

      </div>
    </section>
  );
}

/* ============================================================
   Hero.tsx  —  HERO SECTION (top of homepage)
   ------------------------------------------------------------
   The first thing a visitor sees. Big, editorial, cinematic.

   Content:
     1. Massive name   ->  "Carlos De Uganda" (C in italic accent)
     2. Tagline        ->  what you do, in one line
     3. Buttons        ->  "View Work" + "Get in Touch"

   FIX LOG:
     - Removed the "Luzira · Kampala · Uganda" line (now only in footer)
     - min-h-screen -> min-h-[100svh]
         Why: 100vh on phones is TALLER than the visible area
         (it assumes the browser URL bar is hidden). That pushed
         the "centered" content below the real center.
         100svh = Small Viewport Height = the height when the
         browser chrome IS visible. This is the correct unit for
         full-height sections on mobile.
     - pt-24 -> pt-20 to stop the padding from fighting centering.
   ============================================================ */

"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    /* ----------------------------------------------------------
       SECTION WRAPPER
       ----------------------------------------------------------
       min-h-screen         -> fallback for very old browsers
       min-h-[100svh]       -> modern correct height on phones
       flex items-center    -> vertically center the content
       px-6                 -> horizontal padding on phones
       pt-20                -> room so the fixed navbar doesn't cover
       ---------------------------------------------------------- */
    <section className="min-h-screen min-h-[100svh] flex items-center px-6 pt-20">
      <div className="max-w-6xl mx-auto w-full">

        {/* ----------------------------------------------------
           MASSIVE NAME
           ----------------------------------------------------
           font-serif      ->  the elegant Instrument Serif
           text-[13vw]     ->  scales with viewport on phones
           md:text-[7vw]   ->  switches to 7vw on tablet+
           leading-[0.95]  ->  tight line-height for editorial look
           tracking-tight  ->  slightly tighter letter spacing

           The <span> turns just the "C" italic + terracotta.
           ---------------------------------------------------- */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-serif text-[13vw] md:text-[7vw] leading-[0.95] tracking-tight"
        >
          <span className="italic text-[#c56a4e]">C</span>arlos
          <br />
          De Uganda
        </motion.h1>

        {/* ----------------------------------------------------
           TAGLINE
           ----------------------------------------------------
           Max width so it wraps nicely instead of stretching.
           Delayed 0.2s so it appears after the name settles.
           ---------------------------------------------------- */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-8 max-w-xl text-lg text-[#6b6b6b] leading-relaxed"
        >
          Full-stack developer building websites, apps, and digital graphics
          that feel effortless — from Kampala to the world.
        </motion.p>

        {/* ----------------------------------------------------
           CTA BUTTONS
           ----------------------------------------------------
           Primary:   solid dark pill   ->  "View Work →"
           Secondary: outlined pill      ->  "Get in Touch"
           flex-wrap keeps them from squishing on tiny screens.
           Delayed 0.4s so they appear last.
           ---------------------------------------------------- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <Link
            href="/work"
            className="px-7 py-3 bg-[#1a1a1a] text-[#f7f5f0] rounded-full text-sm hover:bg-[#c56a4e] transition"
          >
            View Work →
          </Link>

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

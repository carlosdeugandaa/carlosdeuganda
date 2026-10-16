/* ============================================================
   Hero.tsx  —  HERO SECTION  [FULLY CENTERED]
   ------------------------------------------------------------
   Every element sits on the horizontal center axis:
     - Name "Carlos De Uganda"
     - Tagline
     - Both buttons

   How the centering is enforced:
     1. "text-center" on the section -> centers text inside blocks
     2. "flex flex-col items-center" on the inner wrapper ->
        forces every child block onto the horizontal center
     3. "justify-center" on the buttons row -> buttons stay
        centered even when they wrap to two lines
   ============================================================ */

"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="min-h-screen min-h-[100svh] flex items-center justify-center px-6 pt-20 text-center">
      {/* flex flex-col + items-center = everything stacks on the
          horizontal center axis, no matter how wide each block is */}
      <div className="w-full max-w-4xl flex flex-col items-center">

        {/* NAME */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-serif text-[13vw] md:text-7xl leading-[0.95] tracking-tight"
        >
          <span className="italic text-[#c56a4e]">C</span>arlos
          <br />
          De Uganda
        </motion.h1>

        {/* TAGLINE */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-8 max-w-xl text-lg text-[#6b6b6b] leading-relaxed"
        >
          Full-stack developer building websites, apps, and digital graphics
          that feel effortless — from Kampala to the world.
        </motion.p>

        {/* BUTTONS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-wrap justify-center gap-4"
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

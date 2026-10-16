/* ============================================================
   Stats.tsx  —  STATS ROW
   ------------------------------------------------------------
   A thin horizontal band with three key numbers:

       2+             10+             90%
       Years of       Projects        Customer
       experience     built           satisfaction

   Design intent:
     - Sits between two thin borders (top + bottom) so it reads
       like a magazine pull-quote band.
     - Big serif numbers, small uppercase labels underneath.

   Animation:
     - Each stat fades + slides up as it enters the viewport.
     - They appear staggered (one after the other) using
       transition.delay = index * 0.15 seconds.
   ============================================================ */


/* "use client" needed because framer-motion uses browser APIs
   (specifically the IntersectionObserver behind whileInView). */
"use client";

import { motion } from "framer-motion";


/* ------------------------------------------------------------
   DATA
   ------------------------------------------------------------
   Keeping the stats in an array makes it easy to:
     - Add a 4th stat later (just append to the array)
     - Change numbers without touching the JSX
   The grid adapts automatically to however many items exist
   (well, up to 3 for our layout — see md:grid-cols-3 below).
   ------------------------------------------------------------ */
const stats = [
  { value: "2+",  label: "Years of experience" },
  { value: "10+", label: "Projects built" },
  { value: "90%", label: "Customer satisfaction" },
];


export default function Stats() {
  return (
    /* ----------------------------------------------------------
       SECTION WRAPPER
       ----------------------------------------------------------
       border-y        ->  top + bottom border (the "band" effect)
       border-black/5  ->  5% black = very subtle hairline
       py-20           ->  generous vertical breathing room
       px-6            ->  horizontal safety padding on phones
       ---------------------------------------------------------- */
    <section className="px-6 py-20 border-y border-black/5">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* ----------------------------------------------------
           MAP OVER STATS
           ----------------------------------------------------
           Each stat becomes a motion.div that:
             - starts hidden + 30px lower
             - animates to visible + in-place
             - only runs once (viewport={{ once: true }})
             - staggered by i * 0.15 seconds
           ---------------------------------------------------- */}
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
          >
            {/* ----------------------------------------------
               THE NUMBER
               ----------------------------------------------
               font-serif  ->  matches the hero / headings
               text-6xl    ->  big on phones
               md:text-7xl ->  even bigger on desktop
               ---------------------------------------------- */}
            <div className="font-serif text-6xl md:text-7xl">
              {s.value}
            </div>

            {/* ----------------------------------------------
               THE LABEL
               ----------------------------------------------
               Small, uppercase, wide tracking, muted color.
               Sits 2 units (0.5rem) below the number.
               ---------------------------------------------- */}
            <div className="mt-2 text-sm uppercase tracking-widest text-[#6b6b6b]">
              {s.label}
            </div>
          </motion.div>
        ))}

      </div>
    </section>
  );
}

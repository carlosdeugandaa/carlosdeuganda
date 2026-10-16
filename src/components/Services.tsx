/* ============================================================
   Services.tsx  —  "What I do" SECTION
   ------------------------------------------------------------
   A three-column grid explaining what you offer:

       01 Websites              Fast, SEO-ready websites
       02 Apps                  React / Next.js / Firebase apps
       03 Digital Graphics      Logos, brand visuals, social assets

   Design intent:
     - Editorial magazine layout (thin top borders, numbered rows)
     - Big serif heading with a dropcap-style italic accent letter
     - Muted body copy under each title
     - Accent-colored number (01 / 02 / 03) above each title

   Animation:
     - Each column fades + slides up when it enters the viewport,
       staggered by 150ms so the eye reads them left-to-right.
   ============================================================ */


/* "use client" needed because we use framer-motion's whileInView,
   which runs in the browser (IntersectionObserver under the hood). */
"use client";

import { motion } from "framer-motion";


/* ------------------------------------------------------------
   SERVICE DATA
   ------------------------------------------------------------
   An array of three services.
   - title:  the big serif heading of the column
   - desc:   one-paragraph description underneath
   ------------------------------------------------------------ */
const services = [
  {
    title: "Websites",
    desc: "Fast, SEO-ready websites built to convert — from portfolio sites to full business platforms.",
  },
  {
    title: "Apps",
    desc: "Web and mobile apps built with React, Next.js, and Firebase. Clean UX, solid architecture.",
  },
  {
    title: "Digital Graphics",
    desc: "Logos, brand visuals, and social assets crafted to make your product look premium.",
  },
];


export default function Services() {
  return (
    /* ----------------------------------------------------------
       SECTION WRAPPER
       ----------------------------------------------------------
       px-6   ->  safe horizontal padding on phones
       py-24  ->  big vertical spacing so the section breathes
       ---------------------------------------------------------- */
    <section className="px-6 py-24">
      <div className="max-w-6xl mx-auto">

        {/* ----------------------------------------------------
           SECTION HEADING  —  "What I do"
           ----------------------------------------------------
           - font-serif       ->  Instrument Serif elegance
           - text-4xl md:text-6xl -> big, responsive
           - mb-16            ->  space below before the grid
           - dropcap          ->  custom class in globals.css that
                                  makes the FIRST LETTER italic,
                                  accent-colored, and serif.
                                  So "What" becomes: *W*hat in
                                  terracotta italic.

           Fades in when scrolled into view.
           ---------------------------------------------------- */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-serif text-4xl md:text-6xl mb-16 dropcap"
        >
          What I do
        </motion.h2>

        {/* ----------------------------------------------------
           GRID OF SERVICES
           ----------------------------------------------------
           grid-cols-1 md:grid-cols-3  ->  1 column on phone,
                                           3 columns on desktop
           gap-10                     ->  spacing between columns
           ---------------------------------------------------- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* ----------------------------------------------
             MAP OVER SERVICES
             ----------------------------------------------
             Each service becomes a motion.div with:
               - staggered animation (i * 0.15)
               - a thin top border (border-t) like a rule
               - generous pt-6 so the content isn't glued to it
             ---------------------------------------------- */}
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="border-t border-black/10 pt-6"
            >
              {/* ------------------------------------------
                 NUMBER  (01 / 02 / 03)
                 ------------------------------------------
                 - text-xs        ->  small
                 - text-[#c56a4e] ->  terracotta accent
                 - mb-2           ->  small gap above the title
                 - i + 1          ->  index starts at 0, so add 1
                 - padStart       ->  ensures "01", "02", "03"
                 ------------------------------------------ */}
              <div className="text-xs text-[#c56a4e] mb-2">
                {String(i + 1).padStart(2, "0")}
              </div>

              {/* ------------------------------------------
                 TITLE  (Websites / Apps / Digital Graphics)
                 ------------------------------------------
                 Big serif, one size smaller than the section
                 heading so hierarchy stays clear.
                 ------------------------------------------ */}
              <h3 className="font-serif text-3xl mb-3">
                {s.title}
              </h3>

              {/* ------------------------------------------
                 DESCRIPTION
                 ------------------------------------------
                 Muted grey body text with a slightly looser
                 line height for comfortable reading.
                 ------------------------------------------ */}
              <p className="text-[#6b6b6b] leading-relaxed">
                {s.desc}
              </p>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
      }

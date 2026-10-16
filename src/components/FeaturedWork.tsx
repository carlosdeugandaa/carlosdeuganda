/* ============================================================
   FeaturedWork.tsx  —  "Selected work" SECTION (dark)
   ------------------------------------------------------------
   A dark band on the homepage featuring your best projects.

   Right now it uses PLACEHOLDER data (Project One, Project Two,
   ...). Later, when Firebase is connected, we'll replace the
   `projects` array with live Firestore data — nothing else in
   this file needs to change because it already reads from an
   array and maps over it.

   Design intent:
     - Full-bleed dark background (#1a1a1a) with cream text
       (#f7f5f0) — a strong break after the light sections.
     - Big serif "Selected work" heading with a dropcap accent.
     - "All projects →" link top-right, routes to /work.
     - 2-column grid of project cards.
     - Subtle hover: image scales to 1.02 — premium feel.

   Animation:
     - Each card fades + slides up on scroll, staggered 100ms.
   ============================================================ */


/* "use client" because framer-motion runs in the browser. */
"use client";

import { motion } from "framer-motion";
import Link from "next/link";


/* ------------------------------------------------------------
   PLACEHOLDER PROJECTS
   ------------------------------------------------------------
   Each project has:
     - slug   -> the URL segment, used as /work/[slug]
     - title  -> displayed under the image
     - tag    -> small category label (Web App, Website, ...)

   🔜 REPLACE LATER with Firestore data. Keep the same shape
   (slug, title, tag) and everything continues to work.
   ------------------------------------------------------------ */
const projects = [
  { slug: "project-one",   title: "Project One",   tag: "Web App" },
  { slug: "project-two",   title: "Project Two",   tag: "Website" },
  { slug: "project-three", title: "Project Three", tag: "Mobile App" },
  { slug: "project-four",  title: "Project Four",  tag: "Branding" },
];


export default function FeaturedWork() {
  return (
    /* ----------------------------------------------------------
       SECTION WRAPPER
       ----------------------------------------------------------
       bg-[#1a1a1a]  ->  dark ink background
       text-[#f7f5f0] ->  cream text for contrast
       px-6 py-24     ->  safe padding + vertical breathing room
       ---------------------------------------------------------- */
    <section className="px-6 py-24 bg-[#1a1a1a] text-[#f7f5f0]">
      <div className="max-w-6xl mx-auto">

        {/* ----------------------------------------------------
           HEADING ROW
           ----------------------------------------------------
           flex + items-end + justify-between puts the heading
           on the left and the "All projects →" link on the
           right, aligned to the bottom of the heading.

           mb-16 -> big gap before the grid.
           ---------------------------------------------------- */}
        <div className="flex items-end justify-between mb-16">

          {/* Big serif heading. The "dropcap" class makes the
              "S" italic + terracotta automatically (see globals.css). */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-4xl md:text-6xl dropcap"
          >
            Selected work
          </motion.h2>

          {/* Link to the full work page. Hover shifts it to
              terracotta so it feels interactive. */}
          <Link
            href="/work"
            className="text-sm hover:text-[#c56a4e] transition"
          >
            All projects →
          </Link>
        </div>

        {/* ----------------------------------------------------
           PROJECT GRID
           ----------------------------------------------------
           1 column on phones, 2 columns on tablet and up.
           gap-8 keeps cards from crowding each other.
           ---------------------------------------------------- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* ----------------------------------------------
             MAP OVER PROJECTS
             ----------------------------------------------
             Each card animates in with a stagger.
             ---------------------------------------------- */}
          {projects.map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
            >
              {/* Whole card is a link to the project page. */}
              <Link href={`/work/${p.slug}`} className="block group">

                {/* ----------------------------------------
                   IMAGE AREA
                   ----------------------------------------
                   aspect-[4/3]  ->  forces a 4:3 rectangle
                                    even before a real image
                                    is added
                   bg-[#2a2a2a]  ->  placeholder dark grey
                   rounded-lg    ->  soft corners
                   overflow-hidden ->  keeps the scaled image
                                    inside the rounded box
                   group-hover:scale-[1.02] ->  the subtle
                                    zoom when hovering the card

                   🔜 REPLACE this div with next/image later
                      once Firebase Storage is wired up.
                   ---------------------------------------- */}
                <div className="aspect-[4/3] bg-[#2a2a2a] rounded-lg overflow-hidden mb-4 group-hover:scale-[1.02] transition-transform duration-500" />

                {/* ----------------------------------------
                   TITLE + TAG ROW
                   ----------------------------------------
                   Title on the left, small category tag on
                   the right, aligned to the baseline.
                   ---------------------------------------- */}
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-2xl">
                    {p.title}
                  </h3>
                  <span className="text-xs uppercase tracking-widest text-[#6b6b6b]">
                    {p.tag}
                  </span>
                </div>

              </Link>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}

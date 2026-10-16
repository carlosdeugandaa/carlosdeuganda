/* ============================================================
   Services.tsx  —  "What I do" SECTION  [HEADING CENTERED]
   ------------------------------------------------------------
   Three-column grid explaining what you offer.

   FIX LOG:
     - Section heading "What I do" is now CENTERED (text-center).
     - The 3 columns themselves stay left-aligned inside, because
       centered text inside a 3-column grid looks messy — the
       editorial standard is centered section title + left-aligned
       column content.
   ============================================================ */

"use client";

import { motion } from "framer-motion";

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
    <section className="px-6 py-24">
      <div className="max-w-6xl mx-auto">

        {/* HEADING — now centered with text-center */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-serif text-4xl md:text-6xl mb-16 text-center dropcap"
        >
          What I do
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="border-t border-black/10 pt-6"
            >
              <div className="text-xs text-[#c56a4e] mb-2">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="font-serif text-3xl mb-3">{s.title}</h3>
              <p className="text-[#6b6b6b] leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
                 }

/* ============================================================
   Services.tsx  —  "What I do" SECTION  [EVERYTHING CENTERED]
   ------------------------------------------------------------
   Three columns — number, title, and description all centered.

   FIX LOG:
     - text-center is now applied EXPLICITLY to each child
       element (number div, h3 title, p description), not just
       relying on the parent cascade.
     - This guarantees the 01 / 02 / 03 numbers, the "Websites" /
       "Apps" / "Digital Graphics" titles, and every line of the
       description all sit on the center axis.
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

        {/* SECTION HEADING — centered */}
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
              className="border-t border-black/10 pt-6 text-center"
            >

              {/* NUMBER — 01 / 02 / 03 — centered */}
              <div className="text-xs text-[#c56a4e] mb-2 text-center">
                {String(i + 1).padStart(2, "0")}
              </div>

              {/* TITLE — Websites / Apps / Digital Graphics — centered */}
              <h3 className="font-serif text-3xl mb-3 text-center">
                {s.title}
              </h3>

              {/* DESCRIPTION — centered, but with a max-width
                  so long lines don't stretch too wide inside the
                  column (mx-auto keeps the block centered). */}
              <p className="text-[#6b6b6b] leading-relaxed text-center max-w-sm mx-auto">
                {s.desc}
              </p>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
                        }

/* ============================================================
   FeaturedWork.tsx  —  "Selected work" SECTION  [CENTERED]
   ------------------------------------------------------------
   Dark band featuring your best projects.

   FIX LOG:
     - Heading and "All projects →" link used to sit in a
       justify-between row (heading left, link right).
     - Now they STACK and both CENTER: heading on top, link
       directly underneath. This matches the centered layout
       used across the site.
   ============================================================ */

"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const projects = [
  { slug: "project-one",   title: "Project One",   tag: "Web App" },
  { slug: "project-two",   title: "Project Two",   tag: "Website" },
  { slug: "project-three", title: "Project Three", tag: "Mobile App" },
  { slug: "project-four",  title: "Project Four",  tag: "Branding" },
];

export default function FeaturedWork() {
  return (
    <section className="px-6 py-24 bg-[#1a1a1a] text-[#f7f5f0]">
      <div className="max-w-6xl mx-auto">

        {/* HEADING BLOCK — now stacked & centered.
            No more justify-between. Heading on top,
            link right below it, both centered. */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-4xl md:text-6xl dropcap"
          >
            Selected work
          </motion.h2>

          <Link
            href="/work"
            className="inline-block mt-4 text-sm hover:text-[#c56a4e] transition"
          >
            All projects →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
            >
              <Link href={`/work/${p.slug}`} className="block group">
                <div className="aspect-[4/3] bg-[#2a2a2a] rounded-lg overflow-hidden mb-4 group-hover:scale-[1.02] transition-transform duration-500" />

                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-2xl">{p.title}</h3>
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

/* ============================================================
   FeaturedWork.tsx  —  HOMEPAGE CAROUSEL
   ============================================================ */

"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { projects } from "@/data/projects";

export default function FeaturedWork() {
  return (
    <section className="py-24 bg-[#1a1a1a] text-[#f7f5f0] overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        {/* HEADING */}
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-4xl md:text-6xl dropcap"
          >
            Selected work
          </motion.h2>
        </div>
      </div>

      {/* 
        CAROUSEL CONTAINER 
        - overflow-x-auto allows horizontal scrolling
        - snap-x makes it snap to the cards
        - no-scrollbar hides the ugly scrollbar (from globals.css)
      */}
      <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 px-6 md:px-[calc((100vw-72rem)/2)] no-scrollbar pb-8">
        {projects.map((p, i) => (
          <motion.div
            key={p.slug}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="min-w-[85vw] md:min-w-[600px] snap-center"
          >
            <Link href={`/work/${p.slug}`} className="block group">
              {/* Image container - 1200x800 ratio is aspect-[3/2] */}
              <div className="aspect-[3/2] bg-[#2a2a2a] rounded-lg overflow-hidden mb-4 group-hover:opacity-90 transition-opacity duration-300">
                <img 
                  src={p.image} 
                  alt={p.title} 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Title & Tag */}
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-2xl group-hover:text-[#c56a4e] transition-colors">{p.title}</h3>
                <span className="text-xs uppercase tracking-widest text-[#6b6b6b]">
                  {p.tag}
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* VIEW ALL BUTTON */}
      <div className="text-center mt-8">
        <Link
          href="/work"
          className="inline-block px-8 py-3 border border-white/20 rounded-full text-sm hover:border-[#c56a4e] hover:text-[#c56a4e] transition"
        >
          View all projects →
        </Link>
      </div>
    </section>
  );
      }

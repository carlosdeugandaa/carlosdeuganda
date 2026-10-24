/* ============================================================
   work/page.tsx  —  ALL PROJECTS PAGE
   ============================================================ */

"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image"; // 👈 Added Next.js Image optimization
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { projects } from "@/data/projects";

export default function WorkPage() {
  return (
    <>
      <Navbar />
      
      <main className="min-h-screen pt-32 pb-24 px-6">
        <div className="max-w-6xl mx-auto">
          
          {/* HEADER */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="font-serif text-5xl md:text-7xl dropcap mb-6">
              All Work
            </h1>
            <p className="text-[#6b6b6b] max-w-xl mx-auto">
              A collection of websites, apps, and digital experiences I've built.
            </p>
          </motion.div>

          {/* GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
            {projects.map((p, i) => (
              <motion.div
                key={p.slug}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <Link href={`/work/${p.slug}`} className="block group">
                  
                  {/* 👇 IMAGE CONTAINER (Updated for Next.js Image) */}
                  <div className="relative aspect-[3/2] bg-[#e5e5e5] rounded-lg overflow-hidden mb-4">
                    <Image 
                      src={p.image} 
                      alt={p.title} 
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>

                  <div className="flex items-center justify-between border-t border-black/10 pt-4">
                    <h2 className="font-serif text-2xl group-hover:text-[#c56a4e] transition-colors">
                      {p.title}
                    </h2>
                    <span className="text-xs uppercase tracking-widest text-[#6b6b6b]">
                      {p.tag}
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
                   }

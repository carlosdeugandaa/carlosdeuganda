/* ============================================================
   work/[slug]/page.tsx  —  PROJECT DETAIL PAGE
   ============================================================ */

"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image"; // 👈 Added Next.js Image optimization
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { projects } from "@/data/projects";

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-32 pb-24">
        <div className="max-w-4xl mx-auto px-6">
          
          {/* BACK LINK */}
          <Link 
            href="/work" 
            className="inline-flex items-center text-sm text-[#6b6b6b] hover:text-[#c56a4e] transition mb-8"
          >
            ← Back to all work
          </Link>

          {/* HEADER */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <span className="text-xs uppercase tracking-widest text-[#c56a4e] border border-[#c56a4e]/30 px-3 py-1 rounded-full">
                {project.tag}
              </span>
            </div>
            <h1 className="font-serif text-4xl md:text-6xl mb-6">
              {project.title}
            </h1>
            <p className="text-xl text-[#6b6b6b] leading-relaxed mb-12 max-w-2xl">
              {project.description}
            </p>
          </motion.div>

          {/* 👇 HERO IMAGE (Updated for Next.js Image) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative aspect-[3/2] bg-[#e5e5e5] rounded-lg overflow-hidden mb-20"
          >
            <Image 
              src={project.image} 
              alt={project.title} 
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 896px"
              priority // Tells Next.js to load this image immediately since it's at the top
            />
          </motion.div>

          {/* CONTENT SECTIONS */}
          <div className="space-y-16 max-w-3xl">
            
            {/* PROBLEM */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-serif text-3xl mb-4 border-b border-black/10 pb-4">
                The Problem
              </h2>
              <p className="text-lg text-[#6b6b6b] leading-relaxed">
                {project.problem}
              </p>
            </motion.section>

            {/* SOLUTION */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-serif text-3xl mb-4 border-b border-black/10 pb-4">
                The Solution
              </h2>
              <p className="text-lg text-[#6b6b6b] leading-relaxed">
                {project.solution}
              </p>
            </motion.section>

            {/* RESULTS */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-serif text-3xl mb-4 border-b border-black/10 pb-4">
                The Results
              </h2>
              <p className="text-lg text-[#6b6b6b] leading-relaxed">
                {project.results}
              </p>
            </motion.section>

          </div>
        </div>
      </main>

      <Footer />
    </>
  );
                 }

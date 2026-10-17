/* ============================================================
   work/[slug]/page.tsx  —  PROJECT DETAIL PAGE
   ============================================================ */

"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { projects } from "@/data/projects";

export default function ProjectPage({ params }: { params: { slug: string } }) {
  // Find the project in our local data that matches the URL slug
  const project = projects.find((p) => p.slug === params.slug);

  // If the slug doesn't exist (e.g., user types /work/fake-project), show 404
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

          {/* HERO IMAGE */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="aspect-[3/2] bg-[#e5e5e5] rounded-lg overflow-hidden mb-20"
          >
            <img 
              src={project.image} 
              alt={project.title} 
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* CONTENT SECTIONS (Problem, Solution, Results) */}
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

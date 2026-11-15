"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import WaveCubes from "./WaveCubes"; // 👈 Import the new component

export default function Hero() {
  return (
    <section className="relative min-h-screen min-h-[100svh] flex items-center justify-center px-6 pt-20 text-center overflow-hidden">
      
      {/* 👇 The 3D Wave Background */}
      <WaveCubes />

      {/* A soft gradient to fade the cubes out at the edges so they don't distract from the text */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#f7f5f0] via-transparent to-[#f7f5f0] pointer-events-none -z-10" />

      <div className="w-full max-w-4xl flex flex-col items-center relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-serif text-[13vw] md:text-7xl leading-[0.95] tracking-tight"
        >
          <span className="italic text-[#c56a4e]">C</span>arlos
          <br />
          De Uganda
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-8 max-w-xl text-lg text-[#6b6b6b] leading-relaxed"
        >
          Full-stack developer building websites, apps, and digital graphics
          that feel effortless — from Kampala to the world.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <Link
            href="/work"
            className="px-7 py-3 bg-[#1a1a1a] text-[#f7f5f0] rounded-full text-sm hover:bg-[#c56a4e] transition shadow-lg"
          >
            View Work →
          </Link>
          <Link
            href="/contact"
            className="px-7 py-3 border border-[#1a1a1a]/20 rounded-full text-sm hover:border-[#c56a4e] hover:text-[#c56a4e] transition bg-[#f7f5f0]/50 backdrop-blur-sm"
          >
            Get in Touch
          </Link>
        </motion.div>
      </div>
    </section>
  );
                    }

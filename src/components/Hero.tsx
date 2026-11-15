"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import dynamic from "next/dynamic";

// Load the 3D canvas only on the client side to prevent server errors and keep the page fast
const WaveCubes = dynamic(() => import("./WaveCubes"), { ssr: false });

export default function Hero() {
  return (
    <section className="relative min-h-screen min-h-[100svh] flex items-center justify-center px-6 pt-20 text-center overflow-hidden">
      
      {/* The 3D Background */}
      <WaveCubes />

      {/* Foreground Text */}
      <div className="w-full max-w-4xl flex flex-col items-center relative z-10 pointer-events-none">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-serif text-[13vw] md:text-7xl leading-[0.95] tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-[#1a1a1a] to-[#1a1a1a]/70"
        >
          <span className="italic text-[#c56a4e]">C</span>arlos
          <br />
          De Uganda
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-8 max-w-xl text-lg text-[#1a1a1a] font-medium leading-relaxed bg-[#f7f5f0]/40 backdrop-blur-md px-4 py-2 rounded-2xl"
        >
          Full-stack developer building websites, apps, and digital graphics
          that feel effortless — from Kampala to the world.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-wrap justify-center gap-4 pointer-events-auto"
        >
          <Link
            href="/work"
            className="px-7 py-3 bg-[#1a1a1a] text-[#f7f5f0] rounded-full text-sm hover:bg-[#c56a4e] transition shadow-xl hover:shadow-2xl hover:-translate-y-1"
          >
            View Work →
          </Link>
          <Link
            href="/contact"
            className="px-7 py-3 border border-[#1a1a1a]/20 rounded-full text-sm hover:border-[#c56a4e] hover:text-[#c56a4e] transition bg-[#f7f5f0]/60 backdrop-blur-md"
          >
            Get in Touch
          </Link>
        </motion.div>
      </div>
    </section>
  );
                    }

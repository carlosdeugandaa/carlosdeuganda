"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen min-h-[100svh] flex items-center pt-24 pb-12 px-6 overflow-hidden bg-[#f7f5f0]">
      
      {/* Decorative background shape for depth */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#c56a4e]/5 -z-10 rounded-bl-[100px]" />

      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* LEFT COLUMN — TEXT */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-start text-left order-2 md:order-1"
        >
          <p className="text-lg text-[#6b6b6b] font-medium mb-2 uppercase tracking-wider">
            I'm
          </p>
          <h1 className="font-serif text-5xl md:text-7xl leading-[1.05] tracking-tight mb-4 text-[#1a1a1a]">
            Carlos <br />
            <span className="italic text-[#c56a4e]">De Uganda</span>
          </h1>
          <h2 className="text-2xl md:text-3xl text-[#1a1a1a] font-semibold mb-6">
            Full-Stack Developer
          </h2>
          <p className="text-lg text-[#6b6b6b] leading-relaxed max-w-md mb-10">
            I build websites, apps, and digital graphics that feel effortless. 
            From Kampala to the world, I turn your vision into real results.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="px-8 py-4 bg-[#1a1a1a] text-[#f7f5f0] rounded-full text-sm font-medium hover:bg-[#c56a4e] transition shadow-xl hover:-translate-y-1"
            >
              Hire Me
            </Link>
            <Link
              href="/work"
              className="px-8 py-4 border border-[#1a1a1a]/20 rounded-full text-sm font-medium hover:border-[#c56a4e] hover:text-[#c56a4e] transition bg-white/50 backdrop-blur-sm"
            >
              View Portfolio
            </Link>
          </div>
        </motion.div>

        {/* RIGHT COLUMN — IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative order-1 md:order-2 flex justify-center md:justify-end"
        >
          {/* Background shape behind the image */}
          <div className="absolute inset-0 bg-[#c56a4e] rounded-[2rem] rotate-3 scale-105 -z-10 opacity-20" />
          
          {/* 
            THE MAGIC: Next.js Image component.
            This optimizes your heavy PNG automatically.
          */}
          <div className="relative w-full max-w-[400px] aspect-[4/5] overflow-hidden rounded-[2rem] border-4 border-white shadow-2xl">
            <Image
              src="/carlos-hero.png"
              alt="Carlos De Uganda - Full Stack Developer"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-top"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      
      <main className="min-h-screen pt-32 pb-24 bg-[#f7f5f0]">
        <div className="max-w-6xl mx-auto px-6">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="font-serif text-5xl md:text-7xl dropcap mb-6 text-[#1a1a1a]">
              About Carlos
            </h1>
            <p className="text-xl text-[#6b6b6b] max-w-2xl mx-auto">
              The story behind CARLOS TECH IT SOLUTIONS.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            
            {/* Left: Photo */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative aspect-[4/5] max-w-md mx-auto w-full rounded-2xl overflow-hidden shadow-xl border-4 border-white"
            >
              <Image
                src="/carlos-hero.png"
                alt="Carlos De Uganda"
                fill
                className="object-cover object-top"
              />
            </motion.div>

            {/* Right: Text */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-6 text-lg text-[#6b6b6b] leading-relaxed"
            >
              <p>
                I am a full-stack developer based in Luzira, Kampala, driven by a simple mission: 
                to help businesses grow through clean, reliable, and modern technology.
              </p>
              <p>
                With over 2 years of experience and 10+ successful projects, I specialize in building 
                high-performance websites, integrating AI chatbots, and creating digital graphics that 
                make brands look premium. 
              </p>
              <p>
                My approach to development isn't just about writing code. It's about understanding 
                your business, identifying your bottlenecks, and building a digital tool that actually 
                solves your problems and saves you time.
              </p>
              
              <div className="bg-white p-6 rounded-xl border border-black/10 shadow-sm mt-8">
                <p className="font-serif text-2xl text-[#1a1a1a] italic">
                  "I don't just write code—I build digital tools that solve real business problems."
                </p>
              </div>

              <div className="pt-6">
                <h3 className="text-sm uppercase tracking-widest text-[#1a1a1a] font-bold mb-4">My Core Values</h3>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#c56a4e] rounded-full"></span> Speed & Performance
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#c56a4e] rounded-full"></span> Clear Communication
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#c56a4e] rounded-full"></span> Solutions That Scale
                  </li>
                </ul>
              </div>
            </motion.div>

          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

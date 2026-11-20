"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutSection() {
  return (
    <section id="about" className="px-6 py-24 bg-white/50">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative aspect-[4/5] max-w-md mx-auto md:mx-0 w-full rounded-2xl overflow-hidden shadow-xl"
        >
          <Image
            src="/carlos-hero.png" // Reusing your hero image
            alt="Carlos De Uganda"
            fill
            className="object-cover object-top"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-serif text-4xl md:text-5xl mb-6 dropcap">
            About Carlos
          </h2>
          <p className="text-lg text-[#6b6b6b] leading-relaxed mb-6">
            I am a full-stack developer based in Luzira, Kampala, driven by a simple mission: 
            to help businesses grow through clean, reliable, and modern technology.
          </p>
          <p className="text-lg text-[#6b6b6b] leading-relaxed mb-8">
            With over 2 years of experience and 10+ successful projects, I specialize in building 
            high-performance websites, integrating AI chatbots, and creating digital graphics that 
            make brands look premium. I don't just write code—I build digital tools that solve 
            real business problems.
          </p>
          
          <div className="flex gap-8 border-t border-black/10 pt-8">
            <div>
              <p className="font-serif text-3xl font-bold">10+</p>
              <p className="text-sm text-[#6b6b6b]">Projects Delivered</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-bold">90%</p>
              <p className="text-sm text-[#6b6b6b]">Client Satisfaction</p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

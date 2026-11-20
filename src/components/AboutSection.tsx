"use client";

import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section id="about" className="px-6 py-24 bg-white/50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="font-serif text-4xl md:text-6xl mb-8 dropcap">
            About Carlos
          </h2>
          <div className="space-y-6 text-lg text-[#6b6b6b] leading-relaxed">
            <p>
              I am a full-stack developer based in Luzira, Kampala, driven by a simple mission: 
              to help businesses grow through clean, reliable, and modern technology.
            </p>
            <p>
              With over 2 years of experience and 10+ successful projects, I specialize in building 
              high-performance websites, integrating AI chatbots, and creating digital graphics that 
              make brands look premium. 
            </p>
            <p className="font-serif text-2xl text-[#1a1a1a] italic mt-8">
              "I don't just write code—I build digital tools that solve real business problems."
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

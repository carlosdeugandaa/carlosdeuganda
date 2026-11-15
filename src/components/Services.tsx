"use client";

import { motion } from "framer-motion";
import { FaCode, FaMobileScreen, FaPalette } from "react-icons/fa6";
import Link from "next/link";

const services = [
  {
    title: "Websites",
    desc: "Fast, SEO-ready websites built to convert — from portfolio sites to full business platforms.",
    Icon: FaCode,
  },
  {
    title: "Apps",
    desc: "Web and mobile apps built with React, Next.js, and Firebase. Clean UX, solid architecture.",
    Icon: FaMobileScreen,
  },
  {
    title: "Digital Graphics",
    desc: "Logos, brand visuals, and social assets crafted to make your product look premium.",
    Icon: FaPalette,
  },
];

export default function Services() {
  return (
    <section className="px-6 py-24 bg-white/40">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-serif text-4xl md:text-6xl mb-16 text-center dropcap"
        >
          What I do
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group border-t border-black/10 pt-8 text-center flex flex-col items-center"
            >
              <div className="w-16 h-16 rounded-full bg-[#c56a4e]/10 flex items-center justify-center mb-6 text-[#c56a4e] group-hover:scale-110 group-hover:bg-[#c56a4e] group-hover:text-white transition-all duration-300">
                <s.Icon size={28} />
              </div>
              <h3 className="font-serif text-3xl mb-3">{s.title}</h3>
              <p className="text-[#6b6b6b] leading-relaxed max-w-sm mx-auto">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link href="/contact" className="inline-block px-8 py-3 bg-[#1a1a1a] text-white rounded-full text-sm hover:bg-[#c56a4e] transition shadow-lg">
            View Pricing & Packages
          </Link>
        </div>
      </div>
    </section>
  );
               }

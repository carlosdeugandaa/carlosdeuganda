"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "Carlos built our e-commerce site in two weeks. The mobile money integration works flawlessly and our sales have doubled.",
    author: "Sarah K.",
    role: "Founder, DukkaStore"
  },
  {
    quote: "We needed a custom app fast. Carlos delivered beyond our expectations. His communication was top-notch.",
    author: "David M.",
    role: "Director, HealthApp UG"
  },
  {
    quote: "The digital graphics he designed for our brand completely changed how our customers see us. Truly premium work.",
    author: "Jessica T.",
    role: "Marketing Lead"
  }
];

export default function Testimonials() {
  return (
    <section className="px-6 py-24 bg-[#1a1a1a] text-[#f7f5f0]">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-serif text-4xl md:text-5xl text-center mb-16 dropcap"
        >
          Client Love
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="bg-[#2a2a2a] p-8 rounded-lg border border-white/5"
            >
              <div className="text-[#c56a4e] text-4xl font-serif leading-none mb-4">"</div>
              <p className="text-gray-300 leading-relaxed mb-6">{t.quote}</p>
              <div>
                <p className="font-bold">{t.author}</p>
                <p className="text-sm text-gray-500">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

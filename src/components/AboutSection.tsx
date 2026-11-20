
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function AboutSection() {
  const [expanded, setExpanded] = useState(false);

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
          <span className="text-sm uppercase tracking-[0.25em] text-[#6b8f71] mb-4 block">
            The person behind the code
          </span>

          <h2 className="font-serif text-4xl md:text-6xl mb-8 dropcap">
            About Carlos
          </h2>

          <div className="space-y-6 text-lg text-[#6b6b6b] leading-relaxed">

            {/* Always visible introduction */}
            <p>
              My name is <strong className="text-[#1a1a1a]">
                Wanyale Charles Mark
              </strong>, professionally known as
              <strong className="text-[#1a1a1a]"> CarlosDeUganda</strong>.
              I am a self-taught developer based in Luzira, Kampala, Uganda,
              passionate about technology, innovation, and building solutions
              that make a difference.
            </p>

            <p>
              With two years of hands-on coding experience, I build efficient
              and tailored digital solutions that help businesses automate
              processes, improve productivity, and scale. I am continuously
              learning, experimenting, and finding better ways to solve problems
              through technology.
            </p>

            {/* Expandable content */}
            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.4 }}
                  className="overflow-hidden space-y-6"
                >
                  <p>
                    My journey into development started with curiosity and
                    a desire to understand how technology works. Over the
                    past two years, I have dedicated myself to learning,
                    experimenting, building projects, and continuously
                    improving my skills. I believe great developers never
                    stop exploring, questioning, and evolving.
                  </p>

                  <p>
                    From modern websites and web applications to customized
                    business systems, my goal is to turn ideas and everyday
                    business challenges into practical technology solutions
                    that deliver real value.
                  </p>

                  <p>
                    My current technology stack includes HTML, CSS,
                    JavaScript, React, Firebase, GitHub, and Vercel.
                    I enjoy exploring new technologies, understanding
                    complex problems, and finding smarter ways to build
                    reliable digital experiences.
                  </p>

                  <p>
                    Beyond writing code, I consider myself open-minded,
                    curious, adaptable, and passionate about problem-solving.
                    I enjoy collaborating with people, exchanging ideas,
                    learning from different perspectives, and taking on
                    challenges that push me beyond my comfort zone.
                  </p>

                  <p className="font-serif text-2xl md:text-3xl text-[#1a1a1a] italic mt-8">
                    "I don't just write code. I turn ideas into practical
                    digital solutions that solve problems, create
                    opportunities, and help businesses move forward."
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Read more / Read less button */}
            <button
              onClick={() => setExpanded(!expanded)}
              className="inline-flex items-center gap-2 mt-6 text-[#6b8f71] font-medium hover:text-[#1a1a1a] transition-colors duration-300"
              aria-expanded={expanded}
            >
              {expanded ? "Read Less" : "Read More"}

              <motion.span
                animate={{ rotate: expanded ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                ↓
              </motion.span>
            </button>

          </div>
        </motion.div>
      </div>
    </section>
  );
}


"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const skills = [
  "HTML & CSS",
  "JavaScript",
  "React",
  "Next.js",
  "PHP",
  "Laravel",
  "Tailwind CSS",
  "Firebase",
  "Git & GitHub",
  "AI Integrations",
];

const values = [
  {
    title: "Problem-Solving",
    description:
      "I start by understanding the problem before deciding which technology to use. The goal is always to build something useful.",
  },
  {
    title: "Continuous Learning",
    description:
      "Technology never stands still. I keep exploring, learning, experimenting and improving my skills to deliver better solutions.",
  },
  {
    title: "Performance & Reliability",
    description:
      "I value websites and applications that are fast, responsive, dependable and built with the user's experience in mind.",
  },
  {
    title: "Clear Communication",
    description:
      "Good projects require collaboration. I believe in listening to clients, understanding their goals and keeping communication clear.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-32 pb-24 bg-[#f7f5f0] text-[#1a1a1a]">
        <div className="max-w-6xl mx-auto px-6">

          {/* PAGE INTRODUCTION */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <p className="text-sm uppercase tracking-[0.25em] text-[#c56a4e] font-bold mb-4">
              The Person Behind The Code
            </p>

            <h1 className="font-serif text-5xl md:text-7xl mb-6">
              About Carlos
            </h1>

            <p className="text-lg md:text-xl text-[#6b6b6b] max-w-2xl mx-auto leading-relaxed">
              A developer, a problem-solver and a lifelong learner
              passionate about using technology to make things better.
            </p>
          </motion.div>

          {/* PROFILE AND BIOGRAPHY */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-14 lg:gap-20 items-center">

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="relative aspect-[4/5] max-w-md mx-auto w-full rounded-2xl overflow-hidden shadow-xl border-4 border-white"
            >
              <Image
                src="/profile.png"
                alt="Carlos De Uganda"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 450px"
                className="object-cover object-top"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="space-y-6 text-base md:text-lg text-[#6b6b6b] leading-relaxed"
            >
              <div>
                <p className="text-sm uppercase tracking-widest text-[#c56a4e] font-bold mb-3">
                  Hello, I'm
                </p>

                <h2 className="font-serif text-4xl md:text-5xl text-[#1a1a1a] mb-2">
                  Carlos De Uganda.
                </h2>

                <p className="text-sm text-[#888]">
                  Founder of Carlos Tech IT Solutions · Kampala, Uganda
                </p>
              </div>

              <p>
                I'm a self-taught web developer based in Luzira, Kampala,
                Uganda. My professional identity is Carlos De Uganda, and
                I'm the person behind Carlos Tech IT Solutions.
              </p>

              <p>
                My journey into technology has been driven by curiosity
                and a desire to understand how things work. What started
                as an interest in computers and the web gradually grew
                into a passion for programming, software development and
                building digital products.
              </p>

              <p>
                I have spent time learning, experimenting and building
                with different technologies. I'm particularly interested
                in how software can solve everyday problems, simplify
                complicated processes and create opportunities for
                businesses and individuals.
              </p>

              <p>
                I believe being a developer is a continuous journey.
                There is always something new to learn, a better way to
                approach a problem or an idea worth exploring. I embrace
                that process and constantly work to improve my technical
                and problem-solving abilities.
              </p>
            </motion.div>
          </div>

          {/* MY APPROACH */}
          <section className="mt-28 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

            <div>
              <p className="text-sm uppercase tracking-widest text-[#c56a4e] font-bold mb-4">
                What Drives Me
              </p>

              <h2 className="font-serif text-4xl md:text-5xl mb-6">
                Technology should solve real problems.
              </h2>

              <p className="text-[#6b6b6b] text-lg leading-relaxed mb-5">
                I don't believe technology should exist just for the sake
                of looking impressive. It should have a purpose.
              </p>

              <p className="text-[#6b6b6b] leading-relaxed mb-5">
                When working on a project, I first try to understand the
                people, the business and the challenge behind the idea.
                From there, I work towards creating a solution that is
                practical, efficient and easy to use.
              </p>

              <p className="text-[#6b6b6b] leading-relaxed">
                Whether it's a business website, a web application, an
                automated workflow or an AI-powered feature, my focus is
                on creating something that delivers genuine value.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 md:p-10 border border-black/5 shadow-sm">
              <p className="text-sm uppercase tracking-widest text-[#c56a4e] font-bold mb-5">
                My Philosophy
              </p>

              <p className="font-serif text-3xl md:text-4xl leading-snug italic">
                "I don't just write code. I build digital tools that
                solve real problems, simplify work and create
                opportunities."
              </p>

              <div className="w-16 h-1 bg-[#c56a4e] mt-8 rounded-full" />
            </div>
          </section>

          {/* CARLOS TECH */}
          <section className="mt-28 bg-[#1a1a1a] text-white rounded-3xl p-8 md:p-14">
            <div className="max-w-3xl">
              <p className="text-sm uppercase tracking-widest text-[#e49a7f] font-bold mb-5">
                Building Something Bigger
              </p>

              <h2 className="font-serif text-4xl md:text-5xl mb-7">
                The vision behind Carlos Tech.
              </h2>

              <div className="space-y-5 text-white/70 leading-relaxed text-base md:text-lg">
                <p>
                  Carlos Tech IT Solutions is my effort to turn my
                  passion for technology into a business that helps
                  other people grow.
                </p>

                <p>
                  I want to make useful digital solutions accessible
                  to businesses, entrepreneurs, creators and
                  organizations, whether they need a professional
                  website, a custom application, business automation
                  or help establishing their digital presence.
                </p>

                <p>
                  My vision goes beyond building individual websites.
                  I want to grow Carlos Tech into a reliable technology
                  company that helps businesses work smarter, operate
                  more efficiently and take advantage of opportunities
                  created by modern technology.
                </p>
              </div>

              <Link
                href="/services"
                className="inline-flex items-center gap-3 mt-9 bg-[#c56a4e] hover:bg-[#ad573d] text-white px-7 py-4 rounded-full font-semibold transition-colors"
              >
                Explore Our Services
                <span>→</span>
              </Link>
            </div>
          </section>

          {/* TECHNICAL SKILLS */}
          <section className="mt-28">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-sm uppercase tracking-widest text-[#c56a4e] font-bold mb-4">
                My Technical Toolkit
              </p>

              <h2 className="font-serif text-4xl md:text-5xl mb-5">
                Technologies I Work With
              </h2>

              <p className="text-[#6b6b6b] leading-relaxed">
                These are some of the technologies and tools I use
                to develop websites, applications and digital solutions.
                I'm continuously expanding my knowledge and exploring
                better ways to build.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
              {skills.map((skill, index) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.04 }}
                  className="px-5 py-3 bg-white border border-black/10 rounded-full text-[#333] text-sm md:text-base shadow-sm"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </section>

          {/* CORE VALUES */}
          <section className="mt-28">
            <div className="text-center mb-14">
              <p className="text-sm uppercase tracking-widest text-[#c56a4e] font-bold mb-4">
                What Matters To Me
              </p>

              <h2 className="font-serif text-4xl md:text-5xl">
                Principles Behind My Work
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white p-7 md:p-9 rounded-2xl border border-black/5 shadow-sm"
                >
                  <span className="text-[#c56a4e] text-sm font-bold">
                    0{index + 1}
                  </span>

                  <h3 className="font-serif text-2xl mt-4 mb-3">
                    {value.title}
                  </h3>

                  <p className="text-[#6b6b6b] leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* FINAL CTA */}
          <section className="mt-28 text-center max-w-2xl mx-auto">
            <p className="text-sm uppercase tracking-widest text-[#c56a4e] font-bold mb-4">
              Let's Build Something
            </p>

            <h2 className="font-serif text-4xl md:text-5xl mb-6">
              Have an idea? Let's bring it to life.
            </h2>

            <p className="text-[#6b6b6b] leading-relaxed mb-8">
              Whether you're starting a business, improving an existing
              one or exploring a new digital idea, I'd love to hear
              what you're working on.
            </p>

            <Link
              href="/start-project"
              className="inline-flex items-center gap-3 bg-[#1a1a1a] hover:bg-[#c56a4e] text-white px-8 py-4 rounded-full font-semibold transition-colors"
            >
              Start a Project
              <span>→</span>
            </Link>
          </section>

        </div>
      </main>

      <Footer />
    </>
  );
  }
              

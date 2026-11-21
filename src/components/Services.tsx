
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FaCheck } from "react-icons/fa6";

const packages = [
  {
    name: "Business",
    title: "Starter Tier",
    desc: "Perfect for individuals, startups and small businesses looking to establish their online presence.",
    features: [
      "Business Website (Up to 3 Pages)",
      "Responsive Mobile-Friendly Design",
      "Hosting & SSL Security",
      "Contact Form & WhatsApp Integration",
      "Basic SEO Setup",
    ],
    popular: false,
  },
  {
    name: "Business Plus",
    title: "Growth Tier",
    desc: "For growing businesses that need more functionality, visibility and professional branding.",
    features: [
      "Business Website (Up to 7 Pages)",
      "Custom Business Email",
      "Graphics & Branding",
      "Advanced SEO & Analytics",
      "Social Media Integration",
      "Priority Support",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    title: "Custom Tier",
    desc: "Tailored digital solutions for businesses with advanced requirements and complex operations.",
    features: [
      "Custom Websites & Web Applications",
      "E-commerce & Payment Integration",
      "Business Automation & Management Systems",
      "AI Chatbots & WhatsApp Automation",
      "Custom Integrations",
      "Dedicated Technical Support",
    ],
    popular: false,
  },
];

export default function Services() {
  return (
    <section id="services" className="px-6 py-24 bg-[#f7f5f0]">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-4xl md:text-6xl mb-4 dropcap"
          >
            Build Your Solution
          </motion.h2>

          <p className="text-[#6b6b6b] max-w-2xl mx-auto">
            Every business has different needs. Choose a starting point
            and let our AI-powered project scoping engine help estimate
            the cost of your solution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`relative p-8 rounded-2xl border flex flex-col justify-between ${
                pkg.popular
                  ? "bg-[#1a1a1a] text-[#f7f5f0] border-[#1a1a1a] shadow-2xl scale-105 z-10"
                  : "bg-white text-[#1a1a1a] border-black/10 shadow-lg"
              }`}
            >
              {pkg.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#c56a4e] text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">
                  Most Popular
                </div>
              )}

              <div>
                <h3 className="font-serif text-2xl mb-1">
                  {pkg.title}
                </h3>

                <p className={`text-sm mb-8 ${
                  pkg.popular ? "text-gray-400" : "text-[#6b6b6b]"
                }`}>
                  {pkg.desc}
                </p>

                <ul className="space-y-4 mb-10">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm">
                      <FaCheck
                        className={`mt-1 shrink-0 ${
                          pkg.popular
                            ? "text-[#c56a4e]"
                            : "text-green-600"
                        }`}
                      />
                      <span className={
                        pkg.popular ? "text-gray-300" : "text-[#6b6b6b]"
                      }>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={`/start-project?plan=${encodeURIComponent(pkg.name)}`}
                className={`block w-full text-center py-3 rounded-full text-sm font-medium transition ${
                  pkg.popular
                    ? "bg-[#c56a4e] text-white hover:bg-white hover:text-[#1a1a1a]"
                    : "bg-[#1a1a1a] text-white hover:bg-[#c56a4e]"
                }`}
              >
                Scope My Project
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

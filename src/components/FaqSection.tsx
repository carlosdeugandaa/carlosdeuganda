"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlus, FaMinus } from "react-icons/fa6";

const faqs = [
  {
    q: "How long does it take to build a website?",
    a: "A standard Business website (up to 3 pages) takes 3-5 days. The Business Plus package takes about 1-2 weeks, depending on how quickly you provide content and feedback."
  },
  {
    q: "Do I have to pay for hosting and domain separately?",
    a: "Your domain is purchased separately (usually around UGX 60,000 - 100,000 per year). Standard hosting is included in your package for the first year. After that, ongoing hosting and maintenance is UGX 30,000/month."
  },
  {
    q: "Can I update the website myself later?",
    a: "Yes! Depending on the package, I can build you a custom Admin Panel, or integrate a headless CMS (like Sanity) so you can easily add blog posts or products without touching code."
  },
  {
    q: "Do you offer E-commerce and Mobile Money integration?",
    a: "Yes, this is available in the Enterprise package. I integrate secure payment gateways like Flutterwave to accept MTN MoMo, Airtel Money, and Visa/Mastercard."
  },
  {
    q: "What is the AI WhatsApp Bot?",
    a: "I can build an AI assistant trained on your business data. It can answer customer questions, give quotes, and capture leads 24/7 directly from your website or WhatsApp."
  }
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="px-6 py-24 bg-[#1a1a1a] text-[#f7f5f0]">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-4xl md:text-5xl dropcap"
          >
            Common Questions
          </motion.h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="border border-white/10 rounded-lg overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition"
              >
                <span className="font-medium">{faq.q}</span>
                {openIndex === i ? <FaMinus className="text-[#c56a4e]" /> : <FaPlus className="text-[#c56a4e]" />}
              </button>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-gray-400 text-sm leading-relaxed border-t border-white/5">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

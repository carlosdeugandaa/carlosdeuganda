"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const posts = [
  { title: "Why Your Business Needs a WhatsApp Bot in 2026", date: "Oct 15, 2026", tag: "AI & Automation" },
  { title: "Building Fast Websites for the Ugandan Market", date: "Oct 10, 2026", tag: "Web Dev" },
  { title: "The Rise of Mobile Money Integrations", date: "Oct 02, 2026", tag: "Fintech" }
];

export default function BlogPreview() {
  return (
    <section className="px-6 py-24 bg-[#f7f5f0]">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-4xl md:text-5xl dropcap"
          >
            Latest Insights
          </motion.h2>
          <Link href="/blog" className="text-sm hover:text-[#c56a4e] transition mb-2 hidden md:block">
            View all articles →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <Link href="/blog" className="block group border-t border-black/10 pt-4">
                <div className="text-xs text-[#c56a4e] mb-2 uppercase tracking-wider">{post.tag}</div>
                <h3 className="font-serif text-2xl group-hover:text-[#c56a4e] transition-colors mb-2">{post.title}</h3>
                <p className="text-sm text-[#6b6b6b]">{post.date}</p>
              </Link>
            </motion.div>
          ))}
        </div>
        <div className="mt-8 md:hidden text-center">
          <Link href="/blog" className="text-sm text-[#c56a4e]">View all articles →</Link>
        </div>
      </div>
    </section>
  );
            }

"use client";

import { motion } from "framer-motion";
import { FaStar, FaStarHalfAlt } from "react-icons/fa";

const reviews = [
  {
    quote: "Carlos built our school's website and a portal for parents to check termly reports. The system is incredibly fast and easy to use.",
    author: "Principal, Bright Academy",
    role: "Education Sector",
    stars: 5,
  },
  {
    quote: "Our hardware store needed an online catalog. Carlos delivered a clean, mobile-friendly site that brought us new customers.",
    author: "Kampala Hardware",
    role: "Retail Business",
    stars: 4.5,
  },
  {
    quote: "The digital graphics and business cards he designed completely changed how our clinic looks to patients. Very professional.",
    author: "Dr. Sarah",
    role: "Luzira Health Clinic",
    stars: 5,
  },
  {
    quote: "We hired him to fix our slow PHP website and move it to a modern setup. The site loads instantly now. Highly recommend.",
    author: "Brian O.",
    role: "Business Owner",
    stars: 5,
  },
  {
    quote: "He set up a WhatsApp chatbot for our restaurant to take bookings automatically. It saves us hours every single day.",
    author: "Mercy A.",
    role: "Hospitality",
    stars: 4.5,
  },
];

const renderStars = (rating: number) => {
  return Array.from({ length: 5 }).map((_, i) => {
    if (i < Math.floor(rating)) return <FaStar key={i} className="text-[#c56a4e]" />;
    if (i < rating) return <FaStarHalfAlt key={i} className="text-[#c56a4e]" />;
    return <FaStar key={i} className="text-gray-600" />;
  });
};

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#1a1a1a] text-[#f7f5f0] overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-serif text-4xl md:text-6xl text-center dropcap"
        >
          Client Reviews
        </motion.h2>
      </div>

      {/* The Marquee Container */}
      <div className="marquee">
        {/* Map over the array TWICE for a seamless loop */}
        {[...reviews, ...reviews].map((t, i) => (
          <div
            key={i}
            className="mx-3 w-[300px] md:w-[400px] flex-shrink-0 bg-[#2a2a2a] p-8 rounded-xl border border-white/5 flex flex-col justify-between"
          >
            <div>
              <div className="flex gap-1 mb-6 text-lg">
                {renderStars(t.stars)}
              </div>
              {/* whitespace-normal ensures the text wraps properly */}
              <p className="text-gray-300 leading-relaxed mb-8 text-base md:text-lg whitespace-normal">
                "{t.quote}"
              </p>
            </div>
            
            <div>
              <p className="font-bold text-[#f7f5f0]">{t.author}</p>
              <p className="text-sm text-gray-500">{t.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
        }

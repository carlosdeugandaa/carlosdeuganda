"use client";

import { motion } from "framer-motion";
import { FaStar, FaStarHalfAlt } from "react-icons/fa";

const reviews = [
  {
    quote: "Carlos built our e-commerce site in two weeks. The mobile money integration works flawlessly and our sales have doubled.",
    author: "Sarah K.",
    role: "Founder, DukkaStore",
    stars: 5,
  },
  {
    quote: "Great communication and fast delivery. The app works perfectly for our health workers. Only minor delays on the initial timeline, but worth the wait.",
    author: "David M.",
    role: "Director, HealthApp UG",
    stars: 4,
  },
  {
    quote: "The digital graphics he designed for our brand completely changed how our customers see us. Truly premium work.",
    author: "Jessica T.",
    role: "Marketing Lead",
    stars: 5,
  },
  {
    quote: "Very knowledgeable developer. He fixed our broken PHP site and moved us to a faster Next.js setup. Highly recommend.",
    author: "Brian O.",
    role: "Business Owner",
    stars: 5,
  },
  {
    quote: "Delivered exactly what we asked for. The AI chatbot he added to our site is saving us hours of customer support time.",
    author: "Mercy A.",
    role: "Operations Manager",
    stars: 4.5,
  },
];

// Helper to render stars
const renderStars = (rating: number) => {
  return Array.from({ length: 5 }).map((_, i) => {
    if (i < Math.floor(rating)) {
      return <FaStar key={i} className="text-[#c56a4e]" />;
    } else if (i < rating) {
      return <FaStarHalfAlt key={i} className="text-[#c56a4e]" />;
    } else {
      return <FaStar key={i} className="text-gray-600" />;
    }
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

      {/* Horizontal Carousel Container */}
      <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 px-6 md:px-[calc((100vw-72rem)/2)] no-scrollbar pb-8">
        {reviews.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="min-w-[85vw] md:min-w-[400px] snap-center bg-[#2a2a2a] p-8 rounded-xl border border-white/5 flex flex-col justify-between"
          >
            <div>
              <div className="flex gap-1 mb-6 text-lg">
                {renderStars(t.stars)}
              </div>
              <p className="text-gray-300 leading-relaxed mb-8 text-lg">"{t.quote}"</p>
            </div>
            
            <div>
              <p className="font-bold text-[#f7f5f0]">{t.author}</p>
              <p className="text-sm text-gray-500">{t.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
    }

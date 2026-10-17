/* ============================================================
   contact/page.tsx  —  CONTACT PAGE (Powered by Web3Forms)
   ============================================================ */

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  FaInstagram,
  FaPinterest,
  FaTiktok,
  FaLinkedin,
  FaYoutube,
  FaGithub,
} from "react-icons/fa6";
import { FaDev } from "react-icons/fa";
import { SiHashnode } from "react-icons/si";

// 👇 YOUR ACTUAL WEB3FORMS ACCESS KEY IS NOW HERE
const WEB3FORMS_ACCESS_KEY = "169ec679-4acf-412d-8368-bc5d56b59801";

const socials = [
  { href: "https://instagram.com/carlosdeuganda",   label: "Instagram", Icon: FaInstagram },
  { href: "https://pinterest.com/carlosdeuganda",   label: "Pinterest", Icon: FaPinterest },
  { href: "https://tiktok.com/@carlosdeuganda",     label: "TikTok",    Icon: FaTiktok },
  { href: "https://linkedin.com/in/carlosdeuganda", label: "LinkedIn",  Icon: FaLinkedin },
  { href: "https://dev.to/carlosdeuganda",          label: "Dev.to",    Icon: FaDev },
  { href: "https://youtube.com/@carlosdeuganda",    label: "YouTube",   Icon: FaYoutube },
  { href: "https://hashnode.com/@carlosdeuganda",   label: "Hashnode",  Icon: SiHashnode },
  { href: "https://github.com/carlosdeugandaa",     label: "GitHub",    Icon: FaGithub },
];

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrorMessage("");

    // Save the form reference BEFORE the async request
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    // Add the Web3Forms access key (it pulls from the constant at the top)
    formData.append("access_key", WEB3FORMS_ACCESS_KEY);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setSubmitStatus("success");
        form.reset(); // Safely reset the form using the saved reference
      } else {
        console.error("Web3Forms Error:", data);
        setSubmitStatus("error");
        setErrorMessage(data.message || "Something went wrong.");
      }
    } catch (error) {
      console.error("Fetch Error:", error);
      setSubmitStatus("error");
      setErrorMessage("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-32 pb-24 px-6 bg-[#f7f5f0]">
        <div className="max-w-6xl mx-auto">
          
          {/* HEADER */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="font-serif text-5xl md:text-7xl dropcap mb-6">
              Let's talk
            </h1>
            <p className="text-[#6b6b6b] max-w-xl mx-auto">
              Have a project in mind, or just want to say hi? Fill out the form
              below or reach out directly.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            
            {/* LEFT COLUMN — CONTACT DETAILS, MAP & SOCIALS */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-10"
            >
              <div>
                <h2 className="font-serif text-2xl mb-4">Details</h2>
                <ul className="space-y-4 text-[#6b6b6b] mb-6">
                  <li>
                    <a href="mailto:carlosdeuganda@gmail.com" className="hover:text-[#c56a4e] transition">
                      carlosdeuganda@gmail.com
                    </a>
                  </li>
                  <li>
                    <a href="https://wa.me/256755045225" target="_blank" rel="noopener noreferrer" className="hover:text-[#c56a4e] transition">
                      WhatsApp · +256 755 045 225
                    </a>
                  </li>
                  <li className="leading-relaxed">
                    Plot 29 Portobell Road<br />
                    Luzira · Kampala, Uganda
                  </li>
                </ul>

                {/* GOOGLE MAP IFRAME */}
                <div className="w-full h-48 rounded-lg overflow-hidden border border-black/10 group">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15959.456419041143!2d32.610688!3d0.306226!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x177dba10b604690f%3A0xc3df6bbf2c6a8e0!2sLuzira%2C%20Kampala%2C%20Uganda!5e0!3m2!1sen!2sug!4v1700000000000!5m2!1sen!2sug"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                  ></iframe>
                </div>
              </div>

              <div>
                <h2 className="font-serif text-2xl mb-4">Socials</h2>
                <div className="flex flex-wrap gap-4">
                  {socials.map(({ href, label, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="text-[#1a1a1a] hover:text-[#c56a4e] transition-colors"
                    >
                      <Icon size={24} />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* RIGHT COLUMN — THE FORM */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <form onSubmit={onSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm mb-2 text-[#6b6b6b]">Name</label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    required
                    className="w-full bg-transparent border-b border-black/20 py-3 focus:outline-none focus:border-[#c56a4e] transition-colors"
                    placeholder="Your name"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm mb-2 text-[#6b6b6b]">Email</label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    required
                    className="w-full bg-transparent border-b border-black/20 py-3 focus:outline-none focus:border-[#c56a4e] transition-colors"
                    placeholder="your@email.com"
                  />
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="subject" className="block text-sm mb-2 text-[#6b6b6b]">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    id="subject"
                    required
                    className="w-full bg-transparent border-b border-black/20 py-3 focus:outline-none focus:border-[#c56a4e] transition-colors"
                    placeholder="What is this about?"
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm mb-2 text-[#6b6b6b]">Message</label>
                  <textarea
                    name="message"
                    id="message"
                    rows={4}
                    required
                    className="w-full bg-transparent border-b border-black/20 py-3 focus:outline-none focus:border-[#c56a4e] transition-colors resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-3 bg-[#1a1a1a] text-[#f7f5f0] rounded-full text-sm hover:bg-[#c56a4e] transition disabled:opacity-50"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>

                {/* Status Messages */}
                {submitStatus === "success" && (
                  <p className="text-green-600 text-sm mt-4">Message sent successfully! I'll get back to you soon.</p>
                )}
                {submitStatus === "error" && (
                  <p className="text-red-600 text-sm mt-4 font-mono break-all bg-red-50 p-2 rounded">
                    Error: {errorMessage}
                  </p>
                )}
              </form>
            </motion.div>
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
                          }

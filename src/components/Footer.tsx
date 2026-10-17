/* ============================================================
   Footer.tsx  —  SITE FOOTER (full editorial layout)
   ------------------------------------------------------------
   Structure:
     Row 1  ->  Brand wordmark + tagline (left)
                 "Navigate" column  +  "Connect" column (right)
     Row 2  ->  Row of social media icons
     Row 3  ->  Bottom bar: copyright (left) · live date (right)

   Features:
     - Live auto-updating date via the LiveDate sub-component
     - Copyright year also auto-computed
     - Social icons each link to your profile
     - Everything responsive: 3 columns on desktop, stacked
       on phone
   ============================================================ */

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/* Social brand icons */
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


/* ------------------------------------------------------------
   NAVIGATION LINKS
   ------------------------------------------------------------ */
const navLinks = [
  { href: "/",        label: "Home" },
  { href: "/work",    label: "Work" },
  { href: "/about",   label: "About" },
  { href: "/contact", label: "Contact" },
];


/* ------------------------------------------------------------
   SOCIAL LINKS
   ------------------------------------------------------------
   All handles use "carlosdeuganda" except GitHub which uses
   "carlosdeugandaa" (double 'a' at the end).
   ------------------------------------------------------------ */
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


/* ------------------------------------------------------------
   LIVE DATE  —  small self-updating date line
   ------------------------------------------------------------
   Why this is a separate component:
     - Next.js Server Components freeze `new Date()` at build
       time, so the date would be stuck on the day we deployed.
     - To show the REAL current date, we need to run in the
       browser (useEffect runs after mount).
     - We also refresh every 60 seconds so if a visitor keeps
       the tab open across midnight, the date flips over.

   Format example: "Friday, 17 October 2026"
   ------------------------------------------------------------ */
function LiveDate() {
  /* Start with null so server and client renders match
     (avoids a hydration warning). We fill it in on mount. */
  const [today, setToday] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setToday(
        now.toLocaleDateString("en-GB", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      );
    };

    update();                              // set immediately on mount
    const id = setInterval(update, 60000); // then refresh each minute
    return () => clearInterval(id);        // cleanup on unmount
  }, []);

  /* Render nothing for the split second before the date lands.
     This avoids an ugly flash or hydration mismatch. */
  if (!today) return null;

  return <span>{today}</span>;
}


export default function Footer() {
  /* Copyright year — computed once per render, always current */
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-black/5 bg-[#f7f5f0]">

      {/* ============================================================
         TOP BLOCK  —  brand + navigate + connect
         ============================================================ */}
      <div className="px-6 pt-16 pb-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* ----------------------------------------------------
             COLUMN 1  —  BRAND WORDMARK + TAGLINE
             ---------------------------------------------------- */}
          <div>
            <h2 className="font-serif italic text-4xl mb-4">
              Carlos.
            </h2>
            <p className="text-[#6b6b6b] leading-relaxed max-w-xs">
              Full-stack developer building websites, apps, and
              digital graphics from Kampala, Uganda.
            </p>
          </div>

          {/* ----------------------------------------------------
             COLUMN 2  —  NAVIGATE
             ---------------------------------------------------- */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#6b6b6b] mb-5">
              Navigate
            </h3>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="hover:text-[#c56a4e] transition"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ----------------------------------------------------
             COLUMN 3  —  CONNECT
             ---------------------------------------------------- */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#6b6b6b] mb-5">
              Connect
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:carlosdeuganda@gmail.com"
                  className="hover:text-[#c56a4e] transition"
                >
                  carlosdeuganda@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/256755045225"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#c56a4e] transition"
                >
                  WhatsApp · +256 755 045 225
                </a>
              </li>
              <li className="text-[#6b6b6b] text-sm leading-relaxed">
                Plot 29 Portobell Road<br />
                Luzira · Kampala, Uganda
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* ============================================================
         SOCIAL ICON ROW
         ============================================================ */}
      <div className="px-6 py-8 border-t border-black/5">
        <div className="max-w-6xl mx-auto flex flex-wrap justify-center md:justify-start gap-5">
          {socials.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-[#1a1a1a] hover:text-[#c56a4e] transition-colors"
            >
              <Icon size={20} />
            </a>
          ))}
        </div>
      </div>

      {/* ============================================================
         BOTTOM BAR  —  copyright  ·  live date
         ============================================================ */}
      <div className="px-6 py-6 border-t border-black/5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-[#6b6b6b]">

          <p>© {year} Carlos De Uganda. All rights reserved.</p>

          {/* Live date — updates every minute */}
          <p className="flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#c56a4e]" />
            <LiveDate />
          </p>

        </div>
      </div>

    </footer>
  );
     }

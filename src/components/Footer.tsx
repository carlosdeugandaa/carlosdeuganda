/* ============================================================
   Footer.tsx  —  SITE FOOTER (Updated for CARLOS TECH)
   ============================================================ */

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import BrandLogo from "./BrandLogo"; // 👈 Import the new logo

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

// Match the Navbar links
const navLinks = [
  { href: "/",          label: "Home" },
  { href: "#services",  label: "Services" },
  { href: "#about",     label: "About" },
  { href: "#faq",       label: "FAQ" },
  { href: "/work",      label: "Work" },
  { href: "/contact",   label: "Contact" },
];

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

export default function Footer() {
  const [dateStr, setDateStr] = useState("");
  const year = new Date().getFullYear();

  useEffect(() => {
    const update = () => {
      setDateStr(
        new Date().toLocaleDateString("en-GB", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      );
    };
    update();
    const id = setInterval(update, 60000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="border-t border-black/5 bg-[#f7f5f0]">

      {/* TOP BLOCK */}
      <div className="px-6 pt-16 pb-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* Brand Column */}
          <div>
            {/* 👇 Replaced text with the new BrandLogo */}
            <div className="mb-4">
              <BrandLogo className="h-12 w-auto" />
            </div>
            <p className="text-[#6b6b6b] leading-relaxed max-w-xs mt-4">
              Your Vision + Our Tech = Real Results. We build websites, apps, 
              and digital graphics from Kampala, Uganda.
            </p>
          </div>

          {/* Navigate Column */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#6b6b6b] mb-5">
              Navigate
            </h3>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="hover:text-[#c56a4e] transition">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Column */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#6b6b6b] mb-5">
              Connect
            </h3>
            <ul className="space-y-3">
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
              <li className="text-[#6b6b6b] text-sm leading-relaxed">
                Plot 29 Portobell Road<br />
                Luzira · Kampala, Uganda
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* SOCIAL ICON ROW */}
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

      {/* BOTTOM BAR */}
      <div className="px-6 py-6 border-t border-black/5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-[#6b6b6b]">
          {/* Updated copyright to CARLOS TECH */}
          <p>© {year} CARLOS TECH IT SOLUTIONS. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#c56a4e]" />
            <span>{dateStr || "—"}</span>
          </p>
        </div>
      </div>

    </footer>
  );
   }

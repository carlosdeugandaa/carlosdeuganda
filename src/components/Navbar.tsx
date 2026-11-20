/* ============================================================
   Navbar.tsx  —  TOP NAVIGATION (Updated for CARLOS TECH)
   ============================================================ */

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import BrandLogo from "./BrandLogo"; // 👈 Import the new logo

// Updated links to include the homepage sections
const links = [
  { href: "/",          label: "Home" },
  { href: "#services",  label: "Services" },
  { href: "#about",     label: "About" },
  { href: "#faq",       label: "FAQ" },
  { href: "/work",      label: "Work" },
  { href: "/contact",   label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "backdrop-blur-md bg-[#f7f5f0]/80 border-b border-black/5"
            : ""
        }`}
      >
        <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
          
          {/* 👇 Replaced text with the new BrandLogo */}
          <Link href="/" className="flex items-center">
            <BrandLogo className="h-8 md:h-10 w-auto" />
          </Link>

          {/* Desktop links */}
          <ul className="hidden md:flex gap-8 text-sm font-medium">
            {links.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  className="hover:text-[#c56a4e] transition-colors"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Hamburger (mobile only) */}
          <button
            onClick={() => setOpen(true)}
            className="md:hidden text-2xl text-[#1a1a1a]"
            aria-label="Open menu"
          >
            ☰
          </button>
        </nav>
      </header>

      {/* Backdrop overlay for mobile menu */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 z-[60] md:hidden backdrop-blur-sm"
          aria-hidden="true"
        />
      )}

      {/* Right-side mobile drawer */}
      <aside
        className={`fixed top-0 right-0 h-full w-72 max-w-[80vw] bg-[#1a1a1a] text-[#f7f5f0] z-[70] transition-transform duration-300 ease-out md:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!open}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <BrandLogo className="h-8 w-auto" />
          <button
            onClick={() => setOpen(false)}
            className="text-2xl text-white hover:text-[#c56a4e]"
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        <ul className="px-6 py-8 space-y-6">
          {links.map((l) => (
            <li key={l.label}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className="block text-2xl font-serif hover:text-[#c56a4e] transition-colors"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </aside>
    </>
  );
                }

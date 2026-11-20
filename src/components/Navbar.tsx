/* ============================================================
   Navbar.tsx  —  TOP NAVIGATION (with right-side drawer)
   ------------------------------------------------------------
   Desktop:  transparent bar that frosts on scroll
   Mobile:   hamburger button opens a RIGHT-SIDE dark drawer

   FIX LOG:
     - Mobile menu is now a right-side drawer instead of a
       dropdown panel — slides in from the right.
     - Drawer has a DARK background (#1a1a1a) with cream text
       so it's clearly visible against the light site.
     - Dark semi-transparent OVERLAY behind the drawer; tapping
       the overlay closes the menu.
     - Body scroll is locked while the drawer is open.
   ============================================================ */

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "/",          label: "Home" },
  { href: "#services",  label: "Services" },
  { href: "#about",     label: "About" },
  { href: "#faq",       label: "FAQ" },
  { href: "/work",      label: "Work" },
  { href: "/contact",   label: "Contact" },
];

export default function Navbar() {
  /* scrolled -> show frosted background on the top bar
     open     -> drawer visible or not */
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  /* Frost the bar when scrolled past 20px */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Lock body scroll while the drawer is open */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      {/* ============================================================
         TOP BAR
         ============================================================ */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "backdrop-blur-md bg-[#f7f5f0]/80 border-b border-black/5"
            : ""
        }`}
      >
        <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
          <Link href="/" className="font-serif text-xl italic">
            Carlos.
          </Link>

          {/* Desktop links */}
          <ul className="hidden md:flex gap-8 text-sm">
            {links.map((l) => (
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

          {/* Hamburger (mobile only) */}
          <button
            onClick={() => setOpen(true)}
            className="md:hidden text-2xl"
            aria-label="Open menu"
          >
            ☰
          </button>
        </nav>
      </header>

      {/* ============================================================
         BACKDROP OVERLAY (mobile only, only when open)
         - covers the whole screen
         - darkens everything behind the drawer
         - tapping it closes the menu
         ============================================================ */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 z-[60] md:hidden"
          aria-hidden="true"
        />
      )}

      {/* ============================================================
         RIGHT-SIDE DRAWER (mobile only)
         - fixed to the right edge, full height
         - slides in from translate-x-full -> translate-x-0
         - dark background for high contrast against the light page
         ============================================================ */}
      <aside
        className={`fixed top-0 right-0 h-full w-72 max-w-[80vw] bg-[#1a1a1a] text-[#f7f5f0] z-[70] transition-transform duration-300 ease-out md:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!open}
      >
        {/* Drawer header — logo + close button */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <span className="font-serif italic text-xl">Carlos.</span>
          <button
            onClick={() => setOpen(false)}
            className="text-2xl"
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        {/* Drawer links — bigger, editorial serif */}
        <ul className="px-6 py-8 space-y-6">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className="block text-2xl font-serif hover:text-[#c56a4e] transition"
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

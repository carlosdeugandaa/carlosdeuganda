/* ============================================================
   Navbar.tsx  —  TOP NAVIGATION BAR
   ------------------------------------------------------------
   Fixed at the top of every page.

   Features:
     - Transparent when the page is at the top
     - Turns to a frosted-glass blurred bar once you scroll
     - Hidden behind a hamburger menu on phones
     - Uses next/link for instant client-side navigation
   ============================================================ */


/* "use client" tells Next.js this is a CLIENT component.
   We need it because we use React hooks (useState, useEffect)
   and browser APIs (window.scrollY, addEventListener).
   Server components can't do that. */
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";


/* ------------------------------------------------------------
   NAVIGATION LINKS
   Defining them as an array means we can render them with
   .map() below, and adding a new link is a one-line change.
   href = where it goes,  label = what the user sees.
   ------------------------------------------------------------ */
const links = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];


export default function Navbar() {
  /* ----------------------------------------------------------
     STATE
     ----------------------------------------------------------
     scrolled -> true when the page is scrolled past 20px.
                 Drives the blur + border style change.
     open     -> true when the mobile menu is open.
     ---------------------------------------------------------- */
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);


  /* ----------------------------------------------------------
     SCROLL LISTENER
     ----------------------------------------------------------
     useEffect runs once after the component mounts.
     We attach a scroll listener to the window. Every time the
     user scrolls, we check how far down they are and update
     `scrolled`. The cleanup function removes the listener when
     the component unmounts — this prevents memory leaks.
     ---------------------------------------------------------- */
  useEffect(() => {
    const onScroll = () => {
      // window.scrollY = how many pixels down we are
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", onScroll);

    // cleanup
    return () => window.removeEventListener("scroll", onScroll);
  }, []); // [] = run only on mount


  return (
    /* ----------------------------------------------------------
       HEADER
       ----------------------------------------------------------
       fixed + top-0 + inset-x-0  ->  pinned to top, spans width
       z-50                        ->  sits above other content
       transition-all              ->  smooth style change on scroll
       Conditional classes:
         when scrolled: frosted glass look + thin bottom border
         otherwise:     fully transparent
       ---------------------------------------------------------- */
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-md bg-[#f7f5f0]/80 border-b border-black/5"
          : ""
      }`}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">

        {/* ----------------------------------------------------
           LOGO
           ----------------------------------------------------
           The trailing dot and italic serif give it the
           editorial feel. It links back to home.
           ---------------------------------------------------- */}
        <Link href="/" className="font-serif text-xl italic">
          Carlos.
        </Link>

        {/* ----------------------------------------------------
           DESKTOP LINKS  (hidden on mobile via md:flex)
           ---------------------------------------------------- */}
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

        {/* ----------------------------------------------------
           MOBILE HAMBURGER BUTTON
           ----------------------------------------------------
           md:hidden    -> only shows on small screens
           aria-label   -> for screen readers (accessibility)
           Tapping toggles the `open` state and flips
           the icon between ☰ and ✕.
           ---------------------------------------------------- */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl"
          aria-label="Toggle menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>

      {/* ----------------------------------------------------
         MOBILE MENU DRAWER
         ----------------------------------------------------
         Only rendered when `open` is true.
         Because it's inside the header (which is `fixed`),
         it appears right under the nav bar.
         Tapping a link closes the menu automatically.
         ---------------------------------------------------- */}
      {open && (
        <div className="md:hidden bg-[#f7f5f0] border-t border-black/5 px-6 py-6 space-y-4">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block text-lg"
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}

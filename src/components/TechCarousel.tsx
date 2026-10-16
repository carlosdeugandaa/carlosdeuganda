/* ============================================================
   TechCarousel.tsx  —  INFINITE TECH LOGO CAROUSEL
   ------------------------------------------------------------
   A horizontal strip that slides continuously from right to left,
   showing all 9 tech logos of the stack:

       Git · Firebase · Vercel · PHP · JavaScript
       React · HTML5 · CSS3 · Laravel

   HOW THE INFINITE LOOP WORKS
   ------------------------------------------------------------
   1. We render the array of 9 icons TWICE in a single row
      (18 icons total). The row is wider than the screen.
   2. The CSS animation in globals.css (`marquee`) slides
      the whole row from translateX(0) to translateX(-50%).
   3. At exactly -50%, the second copy of the icons is
      sitting precisely where the first copy started.
   4. Because the keyframe loops, the eye sees no jump.

   Hovering pauses the animation (see .marquee:hover in
   globals.css), so a visitor can actually stop and look
   at a specific icon.

   WHY NO JAVASCRIPT FOR THE MOVEMENT?
   Because pure CSS animation runs on the GPU and stays
   smooth even on cheap phones. Much better than animating
   with JS (which competes with everything else for CPU).
   ============================================================ */


/* "use client" because react-icons renders SVG on the client. */
"use client";


/* ------------------------------------------------------------
   ICON IMPORTS
   ------------------------------------------------------------
   Each Si... is a real brand logo from Simple Icons.
   Example: SiReact is the React atom, SiPhp is the PHP
   elephant, etc. Their default color is black — we override
   it with Tailwind (text-[#1a1a1a]).
   ------------------------------------------------------------ */
import {
  SiGit,
  SiFirebase,
  SiVercel,
  SiPhp,
  SiJavascript,
  SiReact,
  SiHtml5,
  SiCss3,
  SiLaravel,
} from "react-icons/si";


/* ------------------------------------------------------------
   TECH DATA
   ------------------------------------------------------------
   Each entry pairs an icon component with a label.
   The order here is the order they appear on the strip.
   Add / reorder freely — the carousel picks it up.
   ------------------------------------------------------------ */
const tech = [
  { Icon: SiGit,         name: "Git" },
  { Icon: SiFirebase,    name: "Firebase" },
  { Icon: SiVercel,      name: "Vercel" },
  { Icon: SiPhp,         name: "PHP" },
  { Icon: SiJavascript,  name: "JavaScript" },
  { Icon: SiReact,       name: "React" },
  { Icon: SiHtml5,       name: "HTML5" },
  { Icon: SiCss3,        name: "CSS3" },
  { Icon: SiLaravel,     name: "Laravel" },
];


export default function TechCarousel() {
  return (
    /* ----------------------------------------------------------
       SECTION WRAPPER
       ----------------------------------------------------------
       overflow-hidden ->  hides the icons that slide off the edges
       py-24           ->  big vertical breathing room
       ---------------------------------------------------------- */
    <section className="py-24 overflow-hidden">

      {/* ------------------------------------------------------
         SMALL LABEL ABOVE THE STRIP
         ------------------------------------------------------
         "MY STACK" in tiny uppercase letters, centered,
         with huge tracking so it feels editorial.
         ------------------------------------------------------ */}
      <p className="text-center text-xs uppercase tracking-[0.3em] text-[#6b6b6b] mb-10">
        My Stack
      </p>

      {/* ------------------------------------------------------
         THE MARQUEE STRIP
         ------------------------------------------------------
         The `.marquee` class lives in globals.css and handles:
           - display: flex
           - width: max-content
           - the infinite animation
         We don't need any Tailwind layout classes here because
         the class does all the work.

         Inside, we spread the array TWICE:
             [...tech, ...tech]
         That creates 18 items. The CSS animation slides by -50%,
         which lands exactly at the start of the second copy,
         producing a seamless loop.
         ------------------------------------------------------ */}
      <div className="marquee">
        {[...tech, ...tech].map(({ Icon, name }, i) => (
          <div
            /* key={i} is fine here because the array never
               re-orders — items are just rendered top to bottom. */
            key={i}
            className="flex flex-col items-center mx-8 md:mx-12 min-w-[70px]"
          >
            {/* ----------------------------------------------
               THE ICON
               ----------------------------------------------
               size={44}  -> a bit bigger than default
               text-[#1a1a1a]  -> matches our ink color
               hover:text-[#c56a4e]  -> terracotta on hover
               transition-colors  -> smooth color change
               ---------------------------------------------- */}
            <Icon
              size={44}
              className="text-[#1a1a1a] hover:text-[#c56a4e] transition-colors duration-300"
            />

            {/* ----------------------------------------------
               THE LABEL
               ----------------------------------------------
               Small, muted, sits under the icon.
               mt-3 = 0.75rem gap.
               ---------------------------------------------- */}
            <span className="mt-3 text-xs text-[#6b6b6b]">
              {name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

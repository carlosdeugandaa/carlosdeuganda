
/* ============================================================
   TechCarousel.tsx  —  INFINITE TECH LOGO CAROUSEL
   ------------------------------------------------------------
   A horizontal strip that slides continuously from right to left,
   showing all 9 tech logos of the stack.

   Note: react-icons renamed SiCss3 -> SiCss in newer versions,
   so we import SiCss here.
   ============================================================ */

"use client";

import {
  SiGit,
  SiFirebase,
  SiVercel,
  SiPhp,
  SiJavascript,
  SiReact,
  SiHtml5,
  SiCss,        /* was SiCss3 — renamed in react-icons v5 */
  SiLaravel,
} from "react-icons/si";

/* ------------------------------------------------------------
   TECH DATA
   ------------------------------------------------------------ */
const tech = [
  { Icon: SiGit,         name: "Git" },
  { Icon: SiFirebase,    name: "Firebase" },
  { Icon: SiVercel,      name: "Vercel" },
  { Icon: SiPhp,         name: "PHP" },
  { Icon: SiJavascript,  name: "JavaScript" },
  { Icon: SiReact,       name: "React" },
  { Icon: SiHtml5,       name: "HTML5" },
  { Icon: SiCss,         name: "CSS3" },
  { Icon: SiLaravel,     name: "Laravel" },
];

export default function TechCarousel() {
  return (
    <section className="py-24 overflow-hidden">
      <p className="text-center text-xs uppercase tracking-[0.3em] text-[#6b6b6b] mb-10">
        My Stack
      </p>

      <div className="marquee">
        {[...tech, ...tech].map(({ Icon, name }, i) => (
          <div
            key={i}
            className="flex flex-col items-center mx-8 md:mx-12 min-w-[70px]"
          >
            <Icon
              size={44}
              className="text-[#1a1a1a] hover:text-[#c56a4e] transition-colors duration-300"
            />
            <span className="mt-3 text-xs text-[#6b6b6b]">
              {name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

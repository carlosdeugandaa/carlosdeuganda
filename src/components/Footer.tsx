/* ============================================================
   Footer.tsx  —  SITE FOOTER
   ------------------------------------------------------------
   The thin bar at the bottom of the site.

   Contains:
     - Copyright line (auto-updates the year)
     - Physical address (Portobell Road, Luzira, Kampala)
     - Quick contact links (GitHub, Email)

   Design intent:
     - Minimal: one row on desktop, stacked on phone
     - Muted grey text, subtle hover to terracotta
     - Thin top border to separate it from the page content

   No "use client" needed — this component is static
   (no hooks, no browser APIs, no animations), so it stays a
   Server Component. That makes it faster and better for SEO.
   ============================================================ */

export default function Footer() {
  /* ----------------------------------------------------------
     DYNAMIC YEAR
     ----------------------------------------------------------
     new Date().getFullYear() returns the current year (e.g. 2025).
     So the copyright never goes stale.
     ---------------------------------------------------------- */
  const year = new Date().getFullYear();

  return (
    /* ----------------------------------------------------------
       FOOTER WRAPPER
       ----------------------------------------------------------
       border-t border-black/5  ->  thin hairline separator
       px-6 py-10               ->  comfortable spacing
       ---------------------------------------------------------- */
    <footer className="px-6 py-10 border-t border-black/5">
      {/* ------------------------------------------------------
         INNER LAYOUT
         ------------------------------------------------------
         flex-col on phone  -> stacked vertically
         md:flex-row        -> side-by-side on desktop
         justify-between    -> copyright left, links right
         gap-4              -> space when stacked
         ------------------------------------------------------ */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[#6b6b6b]">

        {/* ----------------------------------------------------
           LEFT SIDE  —  COPYRIGHT + ADDRESS
           ----------------------------------------------------
           text-center md:text-left keeps it centered on phone
           but left-aligned on desktop.
           ---------------------------------------------------- */}
        <div className="text-center md:text-left space-y-1">
          {/* Auto-updating copyright line */}
          <p>© {year} Carlos De Uganda. Built in Kampala.</p>

          {/* Physical address — as requested */}
          <p className="text-xs">
            Plot 29 Portobell Road, Luzira · Kampala, Uganda
          </p>
        </div>

        {/* ----------------------------------------------------
           RIGHT SIDE  —  QUICK LINKS
           ----------------------------------------------------
           GitHub  -> your profile
           Email   -> mailto: opens the user's email app
           (WhatsApp will be added as a floating button later.)
           ---------------------------------------------------- */}
        <div className="flex gap-6">
          <a
            href="https://github.com/carlosdeuganda"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#c56a4e] transition"
          >
            GitHub
          </a>

          <a
            href="mailto:hello@carlosdeuganda.com"
            className="hover:text-[#c56a4e] transition"
          >
            Email
          </a>
        </div>

      </div>
    </footer>
  );
}

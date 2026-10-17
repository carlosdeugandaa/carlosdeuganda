/* ============================================================
   WhatsAppButton.tsx  —  FLOATING WHATSAPP BUTTON
   ------------------------------------------------------------
   SIMPLER VERSION — no framer-motion.

   Why: framer-motion in a global client component mounted via
   layout.tsx was causing a runtime crash. Switched to plain
   CSS animations so there is nothing left to break.

   Behavior:
     - Fades in with CSS animation-delay 1s
     - Soft pulsing ring behind the button (CSS keyframes)
     - Opens WhatsApp with a prefilled message
   ============================================================ */

"use client";

import { FaWhatsapp } from "react-icons/fa6";

const PHONE   = "256755045225";
const MESSAGE = "Hi Carlos! I'd like to talk about a project.";

export default function WhatsAppButton() {
  const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(MESSAGE)}`;

  return (
    <>
      {/* Inline <style> with the keyframes we need.
          Next.js hoists it into the page safely. */}
      <style>{`
        @keyframes wa-fade-in {
          from { opacity: 0; transform: scale(0.6); }
          to   { opacity: 1; transform: scale(1);   }
        }
        @keyframes wa-ping {
          0%   { transform: scale(1);   opacity: 0.6; }
          75%  { transform: scale(1.6); opacity: 0;   }
          100% { transform: scale(1.6); opacity: 0;   }
        }
        .wa-fade { animation: wa-fade-in 0.4s ease-out 1s both; }
        .wa-ring { animation: wa-ping 2.5s cubic-bezier(0,0,.2,1) infinite; }
      `}</style>

      {/* Fixed to bottom-right on every page */}
      <div className="wa-fade fixed bottom-6 right-6 z-40">
        <div className="relative">
          {/* Pulsing ring */}
          <span
            className="wa-ring absolute inset-0 rounded-full bg-[#25D366]"
            aria-hidden="true"
          />

          {/* Actual button */}
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Carlos on WhatsApp"
            className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:bg-[#128C7E] transition-colors"
          >
            <FaWhatsapp size={28} />
          </a>
        </div>
      </div>
    </>
  );
               }

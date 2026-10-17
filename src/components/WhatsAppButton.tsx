/* ============================================================
   WhatsAppButton.tsx  —  FLOATING WHATSAPP BUTTON
   ------------------------------------------------------------
   A round green button fixed to the bottom-right of every page.
   Tapping it opens WhatsApp with a prefilled message addressed
   to Carlos (+256 755 045 225).

   Behavior:
     - Phone ->  opens the WhatsApp app
     - Desktop -> opens WhatsApp Web
     - The message arrives already typed in the input box

   Animation:
     - Fades + scales in after a 1s delay (so it doesn't fight
       with the hero animation on first load)
     - A soft pulsing ring behind it to draw the eye
     - Darkens to a deeper green on hover
   ============================================================ */

"use client";

import { FaWhatsapp } from "react-icons/fa6";
import { motion } from "framer-motion";


/* ------------------------------------------------------------
   CONFIG
   ------------------------------------------------------------
   PHONE   —  international format, NO + and NO spaces.
              Uganda country code is 256, so 0755... becomes
              256755...
   MESSAGE —  the text that appears prefilled in the chat.
              Kept short and friendly.
   ------------------------------------------------------------ */
const PHONE   = "256755045225";
const MESSAGE = "Hi Carlos! I'd like to talk about a project.";


export default function WhatsAppButton() {
  /* Build the wa.me link. encodeURIComponent turns spaces,
     emoji, apostrophes etc. into safe URL characters so the
     message arrives exactly as written. */
  const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(MESSAGE)}`;

  return (
    /* ----------------------------------------------------------
       WRAPPER
       ----------------------------------------------------------
       fixed bottom-6 right-6  ->  pinned to bottom-right corner
       z-40                    ->  above page content, below the
                                   mobile drawer (which is z-70)
       ---------------------------------------------------------- */
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, duration: 0.4, type: "spring" }}
      className="fixed bottom-6 right-6 z-40"
    >
      {/* ----------------------------------------------------
         PULSING RING
         ----------------------------------------------------
         A separate absolutely-positioned circle behind the
         button. It scales and fades out on a loop, giving a
         soft "ping" effect that draws attention without
         being distracting.
         ---------------------------------------------------- */}
      <span
        className="absolute inset-0 rounded-full bg-[#25D366] opacity-60 animate-ping"
        style={{ animationDuration: "2.5s" }}
        aria-hidden="true"
      />

      {/* ----------------------------------------------------
         THE BUTTON
         ----------------------------------------------------
         - relative so it sits above the pulse ring
         - rounded-full -> perfect circle
         - bg-[#25D366] -> WhatsApp brand green
         - hover:bg-[#128C7E] -> WhatsApp's darker green
         - w-14 h-14 -> 56px circle, easy thumb target on phone
         - shadow-lg -> lifts it off the page
         ---------------------------------------------------- */}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Carlos on WhatsApp"
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:bg-[#128C7E] transition-colors"
      >
        <FaWhatsapp size={28} />
      </a>
    </motion.div>
  );
}

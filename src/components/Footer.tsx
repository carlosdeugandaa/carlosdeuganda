/* ============================================================
   Footer.tsx  —  SITE FOOTER (with social icons)
   ------------------------------------------------------------
   Now includes a full row of social media icons:

     Instagram  ·  Pinterest  ·  TikTok  ·  LinkedIn
     Dev.to     ·  YouTube    ·  Hashnode ·  GitHub

   Handles:
     - all socials use "carlosdeuganda"
     - GitHub uses "carlosdeugandaa" (double 'a' at the end)

   Layout:
     - Centered column layout
     - Social icon row
     - Copyright + address + email below
   ============================================================ */

/* Brand icons from Font Awesome 6 (react-icons/fa6).
   Hashnode isn't in FA, so it comes from Simple Icons (si).
   Dev.to also isn't in FA6, so it comes from FA5 (fa). */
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
   SOCIAL LINKS
   ------------------------------------------------------------
   Each entry: { href, label, Icon }.
   - href  -> the profile URL (opens in a new tab)
   - label -> used for screen readers (aria-label)
   - Icon  -> the react-icon component
   ------------------------------------------------------------ */
const socials = [
  { href: "https://instagram.com/carlosdeuganda",  label: "Instagram", Icon: FaInstagram },
  { href: "https://pinterest.com/carlosdeuganda",  label: "Pinterest", Icon: FaPinterest },
  { href: "https://tiktok.com/@carlosdeuganda",    label: "TikTok",    Icon: FaTiktok },
  { href: "https://linkedin.com/in/carlosdeuganda",label: "LinkedIn",  Icon: FaLinkedin },
  { href: "https://dev.to/carlosdeuganda",         label: "Dev.to",    Icon: FaDev },
  { href: "https://youtube.com/@carlosdeuganda",   label: "YouTube",   Icon: FaYoutube },
  { href: "https://hashnode.com/@carlosdeuganda",  label: "Hashnode",  Icon: SiHashnode },
  { href: "https://github.com/carlosdeugandaa",    label: "GitHub",    Icon: FaGithub },
];


export default function Footer() {
  /* Auto-updating year */
  const year = new Date().getFullYear();

  return (
    <footer className="px-6 py-12 border-t border-black/5">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-6 text-sm text-[#6b6b6b]">

        {/* ----------------------------------------------------
           SOCIAL ICON ROW
           ----------------------------------------------------
           flex-wrap so icons wrap neatly on tiny phones.
           gap-5 -> even spacing.
           ---------------------------------------------------- */}
        <div className="flex flex-wrap justify-center gap-5">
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

        {/* ----------------------------------------------------
           COPYRIGHT + ADDRESS
           ---------------------------------------------------- */}
        <div className="text-center space-y-1">
          <p>© {year} Carlos De Uganda. Built in Kampala.</p>
          <p className="text-xs">
            Plot 29 Portobell Road, Luzira · Kampala, Uganda
          </p>
        </div>

        {/* ----------------------------------------------------
           EMAIL LINK
           ---------------------------------------------------- */}
        <a
          href="mailto:carlosdeuganda@gmail.com"
          className="hover:text-[#c56a4e] transition"
        >
          carlosdeuganda@gmail.com
        </a>

      </div>
    </footer>
  );
   }

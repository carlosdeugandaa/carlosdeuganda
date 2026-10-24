/* ============================================================
   layout.tsx  —  ROOT LAYOUT
   ------------------------------------------------------------
   This file wraps EVERY page in the app.
   Next.js automatically renders the `children` (the current
   page) inside the <body> tag defined here.

   We use it for 3 things:
     1. Loading fonts (Inter + Instrument Serif)
     2. Defining SEO metadata (titles, description, OG, Twitter)
     3. Applying global CSS (globals.css)
   ============================================================ */

// "Metadata" is a Next.js type that gives us autocomplete
// for all the SEO fields below.
import type { Metadata } from "next";

// next/font/google downloads fonts at BUILD time and serves
// them from our own domain. That means:
//   - no extra request to Google (faster, better Core Web Vitals)
//   - no layout shift (font is ready before first paint)
//   - better privacy (no cookies sent to Google)
import { Inter, Instrument_Serif } from "next/font/google";

// Our global stylesheet (Tailwind + custom tokens + animations)
import "./globals.css";

// The floating WhatsApp button (now global)
import WhatsAppButton from "@/components/WhatsAppButton";
import Chatbot from "@/components/Chatbot";
// ------------------------------------------------------------
// FONT SETUP
// ------------------------------------------------------------
// Inter — clean sans-serif for body text.
// We expose it as a CSS variable (--font-sans) so Tailwind can
// pick it up (see fontFamily in tailwind.config.ts).
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

// Instrument Serif — elegant serif for big headings.
// Weight 400 only (it's a display font, one weight is enough).
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-serif",
  display: "swap",
});

// ------------------------------------------------------------
// SEO METADATA
// ------------------------------------------------------------
// Everything here is what Google, Facebook, WhatsApp, Twitter
// etc. read when they index or preview your site.
//
// Note: we also define per-page metadata later in each page.tsx
// (the `template` below appends "| Carlos De Uganda" to those).
export const metadata: Metadata = {
  // metadataBase resolves relative URLs in OG images etc.
  // 👉 change this to your real domain before launch
  metadataBase: new URL("https://carlosdeuganda.dev"),

  // Default title for the homepage; other pages use the template.
  title: {
    default: "Carlos De Uganda — Full-Stack Developer",
    template: "%s | Carlos De Uganda",
  },

  // The description that appears under your link on Google.
  description:
    "Full-stack web developer based in Luzira, Kampala, Uganda. I build websites, apps, and digital graphics with React, Next.js, Firebase, and Laravel.",

  // Keywords (Google mostly ignores these now, but Bing and
  // some tools still read them — cheap to include).
  keywords: [
    "carlosdeuganda",
    "Carlos Uganda",
    "Carlos De Uganda",
    "web developer Uganda",
    "full stack developer Kampala",
    "React developer",
    "Next.js developer",
    "Firebase developer",
    "Laravel developer",
    "freelance web developer Uganda",
  ],

  // Author info for your byline
  authors: [{ name: "Carlos De Uganda" }],
  creator: "Carlos De Uganda",

  // --------------------------------------------------------
  // OPEN GRAPH  — controls the preview card on
  // WhatsApp, Facebook, LinkedIn, Slack, Discord, etc.
  // --------------------------------------------------------
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://carlosdeuganda.dev",
    siteName: "Carlos De Uganda",
    title: "Carlos De Uganda — Full-Stack Developer",
    description:
      "Websites, apps, and digital graphics from Kampala, Uganda.",
    // This image should be 1200x630 and placed in /public/og.png
    // (we'll add it later — leave the path as-is for now)
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Carlos De Uganda — Full-Stack Developer",
      },
    ],
  },

  // --------------------------------------------------------
  // TWITTER / X CARD
  // --------------------------------------------------------
  twitter: {
    card: "summary_large_image",
    title: "Carlos De Uganda — Full-Stack Developer",
    description:
      "Websites, apps, and digital graphics from Kampala, Uganda.",
    images: ["/og.png"],
    // add your handle later if you have one, e.g. "@carlosdeuganda"
    // creator: "@carlosdeuganda",
  },

  // --------------------------------------------------------
  // ROBOTS  — tells search engines to index every page.
  // (We also add a /robots.txt via app/robots.ts later.)
  // --------------------------------------------------------
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// ------------------------------------------------------------
// ROOT LAYOUT COMPONENT
// ------------------------------------------------------------
// `children` = whatever page the user is currently on.
// Next.js injects it automatically.
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // lang="en" helps screen readers and search engines
    // The two font variables are attached here so Tailwind
    // utilities `font-sans` and `font-serif` can use them.
    <html lang="en" className={`${inter.variable} ${serif.variable}`}>
      {/* body has `font-sans` as the default font */}
      <body className="font-sans antialiased">
        {children}
        
        {/* Floating WhatsApp button on every page */}
        <WhatsAppButton />
        // <Chatbot />
      </body>
    </html>
  );
                               }

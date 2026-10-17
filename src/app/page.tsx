/* ============================================================
   layout.tsx  —  ROOT LAYOUT
   ------------------------------------------------------------
   Wraps EVERY page in the app. Loads fonts, defines SEO
   metadata, applies global CSS, and mounts the floating
   WhatsApp button globally.

   FIX LOG:
     - Imported and mounted <WhatsAppButton /> so it appears on
       every page, not just the homepage.
   ============================================================ */

import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";

/* Our floating WhatsApp button — now global */
import WhatsAppButton from "@/components/WhatsAppButton";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://carlosdeuganda.dev"),
  title: {
    default: "Carlos De Uganda — Full-Stack Developer",
    template: "%s | Carlos De Uganda",
  },
  description:
    "Full-stack web developer based in Luzira, Kampala, Uganda. I build websites, apps, and digital graphics with React, Next.js, Firebase, and Laravel.",
  keywords: [
    "Carlos De Uganda",
    "web developer Uganda",
    "full stack developer Kampala",
    "React developer",
    "Next.js developer",
    "Firebase developer",
    "Laravel developer",
    "freelance web developer Uganda",
  ],
  authors: [{ name: "Carlos De Uganda" }],
  creator: "Carlos De Uganda",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://carlosdeuganda.dev",
    siteName: "Carlos De Uganda",
    title: "Carlos De Uganda — Full-Stack Developer",
    description:
      "Websites, apps, and digital graphics from Kampala, Uganda.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Carlos De Uganda — Full-Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Carlos De Uganda — Full-Stack Developer",
    description:
      "Websites, apps, and digital graphics from Kampala, Uganda.",
    images: ["/og.png"],
  },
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${serif.variable}`}>
      <body className="font-sans antialiased">
        {children}

        {/* Global floating WhatsApp button — appears on every page */}
        <WhatsAppButton />
      </body>
    </html>
  );
   }

/* ============================================================
   projects.ts  —  LOCAL DATA
   ============================================================ */

export interface Project {
  slug: string;
  title: string;
  tag: string;
  image: string;
  description: string;
  problem: string;
  solution: string;
  results: string;
}

export const projects: Project[] = [
  {
    slug: "dukkastore",
    title: "DukkaStore",
    tag: "E-Commerce",
    // Make sure to upload the image to public/images/dukkastore.png
    image: "/images/dukkastore.png", 
    description: "A modern e-commerce platform built for a smooth shopping experience, allowing users to shop online using local currency (Ush).",
    problem: "Local shoppers and businesses needed a seamless, mobile-first way to buy and sell products online using Ugandan Shillings, without the friction of complicated checkouts or unoptimized interfaces.",
    solution: "Developed a high-performance e-commerce web application using Next.js, React, and Tailwind CSS. Implemented a mobile-first design, a secure checkout process, and integrated local currency pricing alongside features like hot deals and categorized browsing.",
    results: "Delivered a fast, responsive, and intuitive shopping platform that enhances user engagement, boosts sales through prominent daily deals, and provides a reliable checkout experience for local customers.",
  },
  // Add the next project below this line
];

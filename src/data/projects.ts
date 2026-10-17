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

     {
    slug: "mamacycle-ug",
    title: "MamaCycle UG",
    tag: "Health / PWA",
    image: "/images/mamacycle.png",
    description: "A simple, private, and free reproductive period and pregnancy tracking app built for women in Uganda.",
    problem: "Women in Uganda lacked a simple, private, and culturally relevant way to track their menstrual cycles and pregnancies, especially in areas with poor internet connectivity. Access to trusted health information and qualified professionals was also limited.",
    solution: "Built an offline-first Progressive Web App (PWA) that allows users to track cycles, log symptoms, and read health articles without an internet connection. Integrated dual-language support (Luganda and English) and a direct feature to contact qualified health workers.",
    results: "Empowered local women with a reliable, private health tool that works anywhere. The multilingual support and direct access to health professionals significantly improved health literacy and user trust.",
  },
];

// postcss.config.js
// This file tells PostCSS which plugins to run on our CSS.
// Tailwind itself is a PostCSS plugin, so this file is REQUIRED
// for Tailwind to work in a Next.js project.

module.exports = {
  plugins: {
    // tailwindcss: scans our files and generates utility classes
    // (like bg-accent, text-muted, font-serif) from tailwind.config.ts
    tailwindcss: {},

    // autoprefixer: automatically adds vendor prefixes (-webkit-, -moz-, etc.)
    // so our CSS works across older browsers without us writing them manually
    autoprefixer: {},
  },
};

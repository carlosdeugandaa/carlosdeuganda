# Carlos Portfolio  

A modern, responsive personal portfolio website built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and powered by **Supabase**, **AI (groq)**, and **react‑three‑fiber**. The site showcases Carlos’ work, skills, testimonials, and includes a live AI‑powered chatbot, quote generator, and WhatsApp contact integration.

---  

## Table of Contents  

1. [Project Overview](#project-overview)  
2. [Features](#features)  
3. [Tech Stack](#tech-stack)  
4. [File Structure](#file-structure)  
5. [Getting Started](#getting-started)  
6. [Deployment (Vercel)](#deployment-vercel)  
7. [Environment Variables](#environment-variables)  
8. [Future Ideas & Roadmap](#future-ideas--roadmap)  
9. [License](#license)  

---  

## Project Overview  

This repository contains the source code for **Carlos’ portfolio** – a single‑page marketing site with a few additional dynamic routes (admin, work detail, contact, etc.).  
It demonstrates:

* Server‑side rendering and API routes in Next.js 14 (app router).  
* Tailwind‑CSS with a custom design system (shadcn/ui‑style colors, fonts, and spacing).  
* AI‑driven components (chatbot, quote generation) using the `ai` SDK & `@ai-sdk/groq`.  
* Integration with Supabase for authentication and data storage.  
* PDF generation on‑the‑fly with `@react-pdf/renderer`.  
* Interactive 3‑D elements using `react-three/fiber`.  

---  

## Features  

| ✅ | Feature | Description |
|---|---------|-------------|
| **Responsive UI** | Tailwind CSS + shadcn/ui theme. |
| **Animated sections** | Framer Motion for entry animations and interactive UI. |
| **AI Chatbot** | `src/components/Chatbot.tsx` + `/api/chat` route using Groq LLM. |
| **Quote generator** | Form → PDF → email/WhatsApp using `/api/generate-quote` routes. |
| **Supabase auth** | Admin login, protected routes, and data persistence. |
| **Project showcase** | Dynamic routes for each project (`/work/[slug]`). |
| **WhatsApp CTA** | Quick contact button using the WhatsApp API. |
| **3‑D hero** | `react-three/fiber` scene (placeholder). |
| **SEO & sitemap** | `src/app/sitemap.ts`, `robots.ts`, meta tags in `layout.tsx`. |
| **Vercel‑ready** | Optimized for serverless deployment; experimental package import optimisations. |

---  

## Tech Stack  

| Layer | Technology | Why |
|-------|------------|-----|
| **Framework** | **Next.js 14** (app router) | File‑system routing, API routes, SSR/ISR, built‑in image optimisation. |
| **Language** | **TypeScript** (strict mode) | Type safety across the whole codebase. |
| **Styling** | **Tailwind CSS 3** + **shadcn/ui** colour tokens | Utility‑first, highly customisable, dark‑mode ready. |
| **Animations** | **Framer Motion** | Declarative animations, `AnimatePresence`. |
| **AI** | `@ai-sdk/groq`, `@ai-sdk/react`, `ai` | Server‑side LLM calls for chatbot & quote generation. |
| **Database / Auth** | **Supabase** (`@supabase/supabase-js`) | Edge‑compatible Postgres + auth. |
| **PDF Generation** | `@react-pdf/renderer` | Server‑side PDF creation for quotes. |
| **3‑D** | `react-three/fiber`, `three` | Interactive hero / background. |
| **Icons** | `lucide-react`, `react-icons` | Consistent iconography. |
| **Utilities** | `clsx`, `class-variance-authority`, `tailwind-merge` | Class handling utilities. |
| **Build / Lint** | ESLint (Next), Prettier (via Next), PostCSS, Autoprefixer | Code quality & cross‑browser CSS. |

---  

## File Structure  

```
.
├─ .gitignore                 # Files/folders ignored by Git
├─ .next/                     # Build output (git‑ignored)
├─ deploy-trigger.txt         # Simple file to force Vercel redeploy
├─ next.config.js             # Next.js config (image domains, experimental)
├─ package.json               # Dependencies & scripts
├─ postcss.config.js          # PostCSS plugins (tailwind, autoprefixer)
├─ tailwind.config.ts         # Tailwind theme, colours, plugins
├─ tsconfig.json              # TypeScript compiler options
└─ src
   ├─ app
   │   ├─ api
   │   │   ├─ chatbot
   │   │   │   └─ route.ts                # POST handler for AI chat
   │   │   ├─ generate-quote
   │   │   │   ├─ pdf
   │   │   │   │   └─ route.ts            # PDF generation endpoint
   │   │   │   └─ route.ts                # Quote creation endpoint
   │   │   ├─ whatsapp
   │   │   │   └─ route.ts                # WhatsApp message trigger
   │   │   └─ debugger
   │   │       └─ auto
   │   │           └─ route.ts            # Debug helper (auto‑run)
   │   ├─ layout.tsx                      # Root layout (metadata, fonts)
   │   ├─ globals.css                     # Tailwind base + custom CSS
   │   ├─ page.tsx                        # Home page – assembles sections
   │   ├─ robots.ts                       # robots.txt generator
   │   ├─ sitemap.ts                      # Sitemap generator
   │   ├─ about
   │   │   └─ page.tsx                    # “About” static page
   │   ├─ contact
   │   │   └─ page.tsx                    # Contact page + QuoteForm
   │   ├─ work
   │   │   ├─ page.tsx                    # Portfolio grid
   │   │   └─ [slug]
   │   │       └─ page.tsx                # Dynamic project detail
   │   ├─ admin
   │   │   ├─ page.tsx                    # Admin dashboard (protected)
   │   │   └─ login
   │   │       └─ page.tsx                # Admin login form
   │   └─ start-project
   │       └─ page.tsx                    # Landing for new projects
   ├─ components
   │   ├─ AboutSection.tsx                # Animated about text
   │   ├─ BrandLogo.tsx                   # Logo component
   │   ├─ Chatbot.tsx                     # UI for AI chatbot
   │   ├─ ContactCTA.tsx                  # Call‑to‑action block
   │   ├─ FeaturedWork.tsx                # Highlighted projects carousel
   │   ├─ FaqSection.tsx                  # FAQ accordion
   │   ├─ Footer.tsx                      # Site footer
   │   ├─ Hero.tsx                        # Hero banner (incl. 3‑D)
   │   ├─ Navbar.tsx                      # Navigation (mobile + desktop)
   │   ├─ Services.tsx                    # Service cards
   │   ├─ Stats.tsx                       # Counters/metrics
   │   ├─ Testimonials.tsx                # Client quotes carousel
   │   ├─ TechCarousel.tsx                # Tech‑stack icons slider
   │   ├─ QuoteForm.tsx                   # Quote request form (client side)
   │   ├─ QuotePDF.tsx                    # PDF preview component
   │   ├─ BlogPreview.tsx                 # Blog card (future use)
   │   ├─ WhatsAppButton.tsx              # Fixed WhatsApp CTA button
   │   └─ ui
   │       ├─ button.tsx                  # Re‑usable Button component
   │       ├─ input.tsx                   # Re‑usable Input component
   │       └─ textarea.tsx                # Re‑usable Textarea component
   ├─ data
   │   └─ projects.ts                     # Project metadata (title, slug, images)
   └─ lib
       ├─ ai.ts                           # Wrapper around `ai` SDK (model config)
       ├─ supabase.ts                     # Server‑side Supabase client
       ├─ supabase-browser.ts             # Browser‑side Supabase client (auth)
       └─ utils.ts                        # Helper functions (slugify, formatDate, …)
```

### Highlights  

* **`src/app/api/*`** – All server‑side logic lives in the App Router API folder. Each route is a **`route.ts`** file that handles the request method(s) (`GET`, `POST`).  
* **`src/components/ui/*`** – Small atomic UI primitives used throughout the site; they respect the Tailwind design tokens and are built with **class‑variance‑authority** for variant handling.  
* **`src/lib/ai.ts`** – Centralises model configuration (temperature, max tokens) so the same settings are used by the chatbot and quote generator.  
* **`src/lib/supabase.ts` / `supabase-browser.ts`** – Separate client instances for server‑side (edge) and client‑side use, keeping the JWT handling clean.  
* **`src/data/projects.ts`** – Easy to add new portfolio items; the dynamic route `[slug]/page.tsx` pulls data from here.  

---  

## Getting Started  

### Prerequisites  

* **Node.js** ≥ 20 (recommended 20.x LTS)  
* **npm** 10+ (or Yarn / pnpm – the scripts use npm)  

### Installation  

```bash
# Clone the repo
git clone https://github.com/your‑username/carlos-portfolio.git
cd carlos-portfolio

# Install dependencies
npm install
```

### Development  

```bash
npm run dev
```

*Open* `http://localhost:3000` – the app uses **Next.js Fast Refresh**, so any file change is reflected instantly.

### Building for Production  

```bash
npm run build   # creates an optimized .next folder
npm start       # runs the production server locally
```

You can also preview the production build locally with:

```bash
npm run build && npm run start
```

---  

## Deployment (Vercel)  

1. **Create a Vercel account** (if you don’t have one) and connect your GitHub repository.  
2. Vercel automatically detects **Next.js** and sets the build command to `npm run build` and the output directory to `.next`.  
3. Add the required **environment variables** (see next section).  
4. Click **Deploy** – Vercel will run `npm install`, build, and serve the site on a global edge network.  

### Optional – Trigger a redeploy  

The repo contains a `deploy-trigger.txt` file. Updating this file (e.g., `echo "retrigger $(date)" >> deploy-trigger.txt && git commit -am "retrigger deploy"` ) forces Vercel to rebuild even when code hasn’t changed – handy for clearing CDN caches.  

---  

## Environment Variables  

Create a `.env.local` file at the project root (it is ignored by Git). Required variables:

| Variable | Description | Example |
|----------|-------------|---------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | `https://xyzcompany.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public anon key (client‑side) | `public-anon-key` |
| `SUPABASE_SERVICE_ROLE_KEY` | Service role key (server‑side) – **keep secret** | `service-role-key` |
| `GROQ_API_KEY` | API key for Groq LLM (used by `@ai-sdk/groq`) | `groq-xxxx` |
| `WHATSAPP_API_TOKEN` | Token for WhatsApp Business API (if used) | `whatsapp-token` |
| `WHATSAPP_PHONE_NUMBER_ID` | Phone number ID for WhatsApp messages | `1234567890` |
| `NEXT_PUBLIC_SITE_URL` | Base URL used for sitemap/robots | `https://carlos-portfolio.vercel.app` |
| `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `EMAILJS_PUBLIC_KEY` | (Optional) If you prefer EmailJS for quote emails | `service_...` |

> **Tip:** Vercel lets you add these variables via the **Environment Variables** UI. Mark the service‑role key as **Server** (not exposed to the client).  

---  

## Future Ideas & Roadmap  

| ✅ Implemented | 🔲 Planned |
|---|---|
| ✅ Responsive layout with Tailwind | 🔲 **Multilingual support** (i18n) |
| ✅ AI chatbot (Groq) | 🔲 **Blog** – markdown content fetched from Supabase storage |
| ✅ Quote PDF generation | 🔲 **Dark mode toggle** (already in theme, UI toggle missing) |
| ✅ Supabase auth for admin | 🔲 **User dashboard** – view submitted quotes, edit projects |
| ✅ 3‑D hero placeholder | 🔲 **Animations with Framer Motion 2** (scroll‑linked parallax) |
| ✅ SEO (sitemap, robots) | 🔲 **Unit & integration tests** (Jest + React Testing Library) |
| ✅
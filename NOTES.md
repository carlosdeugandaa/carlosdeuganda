# 📓 NOTES FOR THE DEVELOPER (CARLOS)

*Hey future‑you!*  
Below is a friendly, “cheat‑sheet” style rundown of how this portfolio was built, how the code is organized, and the key bits you’ll need to remember when you want to add a feature, debug something, or deploy a new version. Feel free to edit this file as the project evolves.

---  

## 1️⃣ How the website was built  

| Technology | Why we chose it | What it does in this project |
|------------|----------------|------------------------------|
| **Next.js 14 (App Router)** | Modern file‑system routing, server actions, edge‑ready APIs. | Handles page rendering, API routes (`src/app/api/*`), and static assets. |
| **TypeScript** | Strong typing → fewer runtime bugs. | All source files (`.tsx/.ts`) are type‑checked. `tsconfig.json` is tuned for Next.js (strict mode, path alias `@/*`). |
| **Tailwind CSS** | Utility‑first styling, fast design iterations. | Global utilities, custom color palette (see `tailwind.config.ts`), responsive design. |
| **Supabase** | Managed PostgreSQL + auth + storage, easy client SDK. | Stores admin credentials, contact‑form submissions, and any future data. |
| **Groq AI (via `@ai-sdk/groq`)** | Cheap, fast LLM with good JSON output support. | Powers the **Chatbot** and **Quote generator** (prompt → response). |
| **PDF Generation (`@react-pdf/renderer`)** | Server‑side PDF creation without external services. | Turns a filled quote form into a downloadable PDF. |
| **Framer Motion** | Simple declarative animations. | Section entry effects, button hover, etc. |
| **react‑three‑fiber** | 3‑D graphics in React. | Used for any interactive 3‑D showcase (e.g., hero background). |
| **Vercel** | Zero‑config hosting for Next.js. | Deploys automatically on push to `main` (or any branch you configure). |

---  

## 2️⃣ File‑tree & what lives where  

```
/
├─ .gitignore
├─ README.md
├─ tailwind.config.ts
├─ next.config.js
├─ postcss.config.js
├─ tsconfig.json
├─ package.json
├─ deploy‑trigger.txt          # used by Vercel webhook (if any)
├─ PROJECT_STATUS.md
├─ src/
│   ├─ app/
│   │   ├─ layout.tsx               # Root layout (html, body, providers)
│   │   ├─ globals.css              # Tailwind imports + global styles
│   │   ├─ sitemap.ts               # Generates XML sitemap for SEO
│   │   ├─ robots.ts                # robots.txt content
│   │   ├─ page.tsx                 # Home page (/) – assembles all sections
│   │   ├─ start‑project/
│   │   │   └─ page.tsx            # “Start a project” landing page
│   │   ├─ debugger/
│   │   │   └─ page.tsx            # Simple debugging UI (shows env, supabase)
│   │   ├─ admin/
│   │   │   ├─ page.tsx            # Admin dashboard (protected)
│   │   │   └─ login/
│   │   │       └─ page.tsx        # Admin login form
│   │   ├─ work/
│   │   │   ├─ page.tsx            # Grid of all projects
│   │   │   └─ [slug]/
│   │   │       └─ page.tsx        # Dynamic project detail page
│   │   ├─ contact/
│   │   │   └─ page.tsx            # Contact form + WhatsApp button
│   │   └─ about/
│   │       └─ page.tsx            # About‑me section
│   │   └─ api/
│   │       ├─ chat/
│   │       │   └─ route.ts        # POST → call Groq → return JSON reply
│   │       ├─ whatsapp/
│   │       │   └─ route.ts        # POST → trigger WhatsApp API link
│   │       ├─ generate‑quote/
│   │       │   ├─ route.ts        # Handles form → creates PDF & returns URL
│   │       │   └─ pdf/
│   │       │       └─ route.ts    # Serves generated PDF (edge function)
│   │       └─ debugger/
│   │           └─ auto/
│   │               └─ route.ts    # Auto‑run debug info (e.g., env vars)
│   ├─ components/
│   │   ├─ Navbar.tsx
│   │   ├─ Hero.tsx
│   │   ├─ AboutSection.tsx
│   │   ├─ Services.tsx
│   │   ├─ FeaturedWork.tsx
│   │   ├─ TechCarousel.tsx
│   │   ├─ Stats.tsx
│   │   ├─ Testimonials.tsx
│   │   ├─ QuoteForm.tsx
│   │   ├─ QuotePDF.tsx
│   │   ├─ Chatbot.tsx
│   │   ├─ WhatsAppButton.tsx
│   │   ├─ FaqSection.tsx
│   │   ├─ Footer.tsx
│   │   ├─ BrandLogo.tsx
│   │   └─ ui/
│   │       ├─ button.tsx          # shadcn‑style Button component
│   │       ├─ input.tsx           # shadcn‑style Input component
│   │       └─ textarea.tsx        # shadcn‑style Textarea component
│   ├─ data/
│   │   └─ projects.ts             # Array of project objects (title, slug, images, etc.)
│   └─ lib/
│       ├─ ai.ts                   # Wrapper around `@ai-sdk/*` – exports model & helper
│       ├─ supabase.ts             # Server‑side Supabase client (uses service key)
│       ├─ supabase-browser.ts    # Browser‑side client (public anon key)
│       └─ utils.ts                # Only cn() helper for Tailwind classes
└─ public/                         # static assets (favicon, images not in Supabase)
```

### What each top‑level folder means  

| Folder | Purpose |
|--------|---------|
| **src/app** | All **routes** (pages) and **API** endpoints live here because we’re using the App Router. The `layout.tsx` at the root wraps every page with the HTML skeleton and any providers (e.g., Supabase context). |
| **src/components** | Re‑usable UI pieces that are composed inside pages. Split into two groups: “big sections” (Hero, AboutSection, etc.) and the tiny **ui** primitives (Button, Input, Textarea). |
| **src/components/ui** | Small, design‑system components that follow the shadcn‑ui pattern. They accept `className` and forward refs, making them Tailwind‑compatible. |
| **src/data** | Hard‑coded data that doesn’t belong in a DB (e.g., the list of portfolio projects). |
| **src/lib** | Helper libraries that talk to external services (AI, Supabase) and generic utilities. |
| **public** | Static files served as‑is (`/favicon.ico`, any images you want CDN‑cached). Anything that isn’t in Supabase storage should go here. |

---  

## 3️⃣ Important files – what they do  

### Layout & global styles  

| File | Role |
|------|------|
| **src/app/layout.tsx** | The *root layout* – defines the `<html>` tag (lang, dark‑mode class), wraps the app in `<body className="bg-bg text-ink">`, loads the Tailwind `globals.css`, and provides any React Context providers (e.g., Supabase client). |
| **src/app/globals.css** | Imports Tailwind’s base, components, utilities and defines a few custom CSS rules (e.g., smooth scroll, scrollbar styling). |
| **src/app/page.tsx** | The home page (`/`). Imports all section components (Hero, AboutSection, Services, FeaturedWork, etc.) and composes them inside the layout. |
| **src/app/sitemap.ts** | Generates a dynamic XML sitemap for SEO – iterates over `projects.ts` plus static pages. |
| **src/app/robots.ts** | Returns a simple `robots.txt` (allow everything). |

### API routes  

| Route | File | What it does |
|-------|------|--------------|
| **/api/chat** | `src/app/api/chat/route.ts` | Accepts a POST with a user message, forwards it to the Groq model defined in `lib/ai.ts`, returns the model’s JSON reply. Handles errors & rate‑limit. |
| **/api/whatsapp** | `src/app/api/whatsapp/route.ts` | Receives a POST from the WhatsApp button, builds a `https://wa.me/` URL with a pre‑filled message, and redirects the client. |
| **/api/generate-quote** | `src/app/api/generate-quote/route.ts` | Takes the quote form payload, creates a PDF via `@react-pdf/renderer` (see `QuotePDF.tsx`), stores it temporarily in Supabase storage, and returns a download link. |
| **/api/generate-quote/pdf** | `src/app/api/generate-quote/pdf/route.ts` | Edge‑function that streams the generated PDF directly without persisting to disk (used when you want on‑the‑fly PDF). |
| **/api/debugger/auto** | `src/app/api/debugger/auto/route.ts` | Simple health‑check endpoint that prints env vars, Supabase connection status, and version info – handy for Vercel logs. |
| **/api/whatsapp** (again) – same file – used by the **WhatsAppButton** component to open a chat. |

### Pages (routes)  

| Route | File | Purpose |
|-------|------|---------|
| **/** | `src/app/page.tsx` | Home page – hero, services, work preview, contact CTA, etc. |
| **/start‑project** | `src/app/start-project/page.tsx` | Landing page that encourages visitors to request a custom project. |
| **/debugger** | `src/app/debugger/page.tsx` | UI wrapper around the `/api/debugger/auto` endpoint – shows JSON of environment for quick debugging. |
| **/admin** | `src/app/admin/page.tsx` | Protected dashboard (shows recent quotes, project CRUD UI – not fully built yet). |
| **/admin/login** | `src/app/admin/login/page.tsx` | Simple email/password form that calls Supabase `signInWithPassword`. Stores session in a cookie. |
| **/work** | `src/app/work/page.tsx` | Grid/list of all projects defined in `data/projects.ts`. Each card links to `/work/[slug]`. |
| **/work/[slug]** | `src/app/work/[slug]/page.tsx` | Dynamic detail page – pulls the matching project from `projects.ts` (or Supabase in future) and renders images, description, tech stack, etc. |
| **/contact** | `src/app/contact/page.tsx` | Contact form (email + WhatsApp button). Uses `WhatsAppButton` component for quick link. |
| **/about** | `src/app/about/page.tsx` | Personal bio, timeline, skills – assembled from `AboutSection.tsx` and related components. |

### Core library files  

| File | Summary |
|------|---------|
| **src/lib/ai.ts** | Exports `export const model = groq("openai/gpt-oss-120b")`. That is the ONLY thing in this file (4 lines). |
| **src/lib/supabase.ts** | Server‑side Supabase client – uses the **service_role** key (never exposed to the browser). Used by API routes that need admin privileges (e.g., generating PDFs, admin CRUD). |
| **src/lib/supabase-browser.ts** | Browser‑side Supabase client – only the **anon public** key. Used by components that need user‑level auth (admin login, fetching public data). |
| **src/lib/utils.ts** | Only ONE helper: `cn(...inputs)` = `twMerge(clsx(inputs))`. Standard shadcn helper for merging Tailwind classes. No formatDate, no slugify. |
| **src/data/projects.ts** | Exported constant array: `[{ title, slug, description, imageUrls, tech, ... }, …]`. Acts as the source of truth for the portfolio. |
| **src/components/QuoteForm.tsx** | UI form for the quote generator – collects name, email, project description, budget, etc., then POSTs to `/api/generate-quote`. |
| **src/components/QuotePDF.tsx** | React‑PDF document definition – receives the same data as the form and renders a nicely styled PDF. |
| **src/components/Chatbot.tsx** | UI chat bubble + input field. Sends each message to `/api/chat`, shows loading state, and renders the AI response. |
| **src/components/WhatsAppButton.tsx** | Small button that when clicked POSTs to `/api/whatsapp` (or directly builds the `wa.me` link
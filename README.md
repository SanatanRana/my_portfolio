# Sanatan Rana — Personal Brand & Digital Portfolio

A complete, production-ready Next.js App Router personal branding website, software portfolio, entrepreneurial showcase, photo gallery, and MDX blog for **Sanatan Rana** (`sanatanrana.me`).

## Tech Stack

- **Framework:** Next.js (App Router) + React + TypeScript
- **Styling:** Tailwind CSS v4 (`#070711` / `#101020` / `#151529`, `#8B5CF6` & `#3B82F6` accents)
- **Animations:** Motion (`motion/react`) + Lenis smooth scroll (respects `prefers-reduced-motion`)
- **Icons:** Lucide React
- **Blog Content:** Local Markdown/MDX files in `src/content/blog/` parsed with `gray-matter` & `react-markdown`

## Updating Your Real Details & Assets

All personal content is centralized so you never need to edit page layouts:

1. **Profile & About Text:** `src/data/profile.ts`
   - Update `email`, `portrait.src`, `secondaryPortrait.src`, and `currentFocus`.
2. **Social Links:** `src/data/social-links.ts`
   - YouTube (`https://www.youtube.com/@Ogsssssssss`) is configured.
   - Set `configured: true` and add your real `url` + `handle` for GitHub, LinkedIn, Instagram, and Facebook when ready.
3. **Projects:** `src/data/projects.ts`
   - Add `githubUrl` / `liveUrl` and replace placeholder screenshots in `public/images/projects/`.
4. **Business & Ventures:** `src/data/business.ts`
   - Replace the two sample framework entries with your real ventures (or clear the array to display the built-in empty state).
5. **Gallery & Achievements (NCC, Certificates, Photos):**
   - Replace placeholder SVGs in `public/images/gallery/` and `public/images/achievements/` and update `src/data/gallery.ts` and `src/data/achievements.ts`.
6. **Resume PDF:**
   - Replace `public/resume.pdf` with your formatted resume PDF.
7. **Blog Posts:**
   - Add `.mdx` or `.md` files inside `src/content/blog/`.

## Environment Variables

Copy `.env.example` to `.env.local`:

- `NEXT_PUBLIC_SITE_URL` — Default `https://sanatanrana.me` (used for canonical tags, Open Graph, `sitemap.xml`, and `robots.txt`).
- `NEXT_PUBLIC_WEB3FORMS_KEY` — Optional public Web3Forms key for direct contact form delivery. When omitted, the contact form cleanly validates inputs and opens a `mailto:` draft fallback.

## Scripts

```bash
npm run dev        # Start local development server
npm run typecheck  # Run TypeScript compiler check
npm run build      # Build production bundle
npm run start      # Serve production build
```

## Vercel Deployment (`sanatanrana.me`)

1. Push this repository to GitHub.
2. Import the repository in Vercel (`Framework Preset: Next.js`).
3. Configure `NEXT_PUBLIC_SITE_URL=https://sanatanrana.me` (and optionally `NEXT_PUBLIC_WEB3FORMS_KEY`).
4. Add `sanatanrana.me` and `www.sanatanrana.me` under **Project Settings -> Domains**.

# Aashish Pathak — Developer Portfolio

Personal portfolio built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS 4**, and **Framer Motion**, featuring a restrained monochrome editorial design system, full light/dark theme support, scroll-spy navigation, dynamic project case-study pages, and a Nodemailer contact API.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript & React 19
- **Styling:** Tailwind CSS 4 (`@theme inline`)
- **Theme:** `next-themes` (single global theme provider)
- **Typography:** `Syne` (display), `Inter` (body/UI), `Caveat` (handwritten accents), `JetBrains Mono` (metadata) via `next/font/google`
- **Motion & Icons:** Framer Motion, Lucide React
- **Email:** Nodemailer (`/api/contact`)

## Project Structure

```text
public/
├── resume.pdf
├── images/          # Hero backdrop, portrait, ink cutout, footer companion
└── projects/        # Live homepage screenshots for all featured & WordPress projects

src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── icon.png
│   ├── projects/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── achievements/page.tsx
│   └── api/contact/route.ts
├── components/
│   ├── layout/      # Header, MobileNav, Footer, FooterMascot, SiteLoader, PageLoaderWrapper
│   ├── providers/   # ThemeProvider
│   ├── ui/          # Button, ProjectCard, SectionHeading, SkillBadge, SocialLinks
│   └── pages/
│       ├── home/    # HomePage, Hero, About, Experience, Skills, Projects, Education, Contact
│       ├── projects/# ProjectPage, ProjectDetailView
│       └── achievements/ # AchievementPage
├── data/            # Typed content modules (profile, navigation, experience, skills, projects, education, achievements)
└── lib/             # Shared animation variants & utility helpers
```

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Configure SMTP environment variables in `.env.local` (see `.env.example`) for the contact form.

3. Start the development server:

```bash
npm run dev
```

4. Run quality checks:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

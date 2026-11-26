# Avi Patel — Portfolio

Personal portfolio of Avi Patel, Lead Product Engineer. A single-page, fully
responsive site built with open-source tooling only.

**Stack:** Next.js 16 (Pages Router) · React 19 · TypeScript · Tailwind CSS 4 ·
Motion · lucide-react

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

| Script              | What it does                        |
| ------------------- | ----------------------------------- |
| `npm run dev`       | Start the development server        |
| `npm run build`     | Production build                    |
| `npm run start`     | Serve the production build          |
| `npm run lint`      | ESLint (Next.js core-web-vitals)    |
| `npm run typecheck` | TypeScript type check               |
| `npm run resume`    | Regenerate the résumé and cover-letter PDFs        |

## Configuration

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to the
public origin of the deployed site. It is used for the canonical URL and the
Open Graph image (`/api/og`) shown when the link is shared on LinkedIn or X.

## Editing content

All copy lives in `src/constants/` so the components stay content-agnostic:

| File                           | Contents                                              |
| ------------------------------ | ----------------------------------------------------- |
| `src/constants/site.ts`        | Name, role, company, email, social and profile links  |
| `src/constants/profile.ts`     | Hero copy, intro paragraphs, skills, education, hobbies |
| `src/constants/experience.ts`  | Work history (roles, projects, highlights, skills)    |
| `src/constants/navigation.ts`  | Section anchors shown in the navbar                   |
| `src/constants/resume.ts`      | Résumé-only content (headline, summary, skills, education) |

The hero photo is `public/avi-patel.jpg` (1200×1600). Replace it with any 3:4
image.

## Résumé

`Avi-Patel-Resume.pdf` at the repo root is the résumé. `/resume` renders it
from the same constants as the site (`experience.ts` supplies `resumeBullets`
per role; `resume.ts` holds the headline, summary, skills, education and
achievements). After changing any of them, run `npm run resume`: it builds the
site, serves it, prints `/resume` with headless Chrome, writes the PDF to the
repo root and stops the server. Set `CHROME_PATH` if Chrome is not at the
default macOS location. Commit the PDF with the content change so the site and
the résumé never drift.

`Avi-Patel-Cover-Letter.pdf` is produced the same way from `/cover-letter`;
set the company, role and addressee in `src/constants/coverLetter.ts`.

`predev` and `prebuild` copy both root PDFs into `public/` (git-ignored) so the
site serves them at `/Avi-Patel-Resume.pdf` and `/Avi-Patel-Cover-Letter.pdf`.

## Project layout

```
src/
  components/
    sections/   Hero, About, Experience, Skills, Education, Contact
    ui/         Reusable primitives (Section, Card, Pill, ButtonLink, Reveal…)
    Navbar, Footer, Layout, Seo, Logo, SocialLinks, BackgroundFX
  constants/    All site content
  hooks/        useActiveSection, useScrolled
  pages/        index (single page), api/og (Open Graph image)
  styles/       globals.css — Tailwind theme tokens and base styles
  utils/        Date helpers
```

Legacy routes `/about-me` and `/my-experience` permanently redirect to the
matching sections on the home page.

## Notes

- **Next.js is pinned to 16.3.8.** Next 16.4.0's Turbopack dev server has a
  Pages Router chunking regression (modules missing at hydration, see
  [vercel/next.js#99789](https://github.com/vercel/next.js/issues/99789)).
  Production builds are unaffected. Bump the pin once a release includes the fix.
- The `k8s/` folder is git-ignored and local only.

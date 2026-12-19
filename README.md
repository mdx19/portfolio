# Madhav Chotaliya — portfolio

A small multi-page personal site: masthead and selected work on the home page, an
About page with the story, experience, education and skills, and a page per project
with the problem, how it works, the stack and links to the code.

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Static export** — `output: "export"` in `next.config.mjs`, so `npm run build`
  writes plain HTML, CSS and JS to `out/`. No Node server at runtime.
- **Plain CSS** in `app/globals.css` (no Tailwind, no UI kit). Design tokens are
  CSS variables at the top of that file.
- **Self-hosted fonts** through `next/font`: Instrument Serif for display, Inter for
  body, JetBrains Mono for labels, dates and buttons. They are downloaded at build
  time and served from this site, so there is no runtime request to Google Fonts.
- **Resume PDF** served from `public/MadhavChotaliya.pdf` (the phone-free copy).

## Pages

| Route | File | What is on it |
| --- | --- | --- |
| `/` | `app/page.tsx` | masthead, three selected projects, contact, listening card |
| `/about` | `app/about/page.tsx` | story, experience, education, skills |
| `/projects` | `app/projects/page.tsx` | every project as a card |
| `/projects/[slug]` | `app/projects/[slug]/page.tsx` | one page per project: problem, how it works, stack, links |
| `/writing` | `app/writing/page.tsx` | every post as a card, newest first |
| `/writing/[slug]` | `app/writing/[slug]/page.tsx` | one page per post, rendered from `content/writing.ts` |

`/projects/[slug]` is generated at build time from `generateStaticParams()`, so
`rag-arena`, `neuro-trace` and `policy-qa` each become a real HTML file, and so does
every post under `/writing/[slug]`.

## Where the content lives

All the copy is in `content/`, typed, so editing text never means touching a
component.

- `content/projects.ts` — the three projects: name, tagline, problem, summary,
  `stack` (feeds both the card pills and the detail page stack list), repo and demo
  links, and the `howItWorks` steps for each project page.
- `content/experience.ts` — the Byteztech internship and the ADIT education entry.
- `content/skills.ts` — the four skill rows.
- `content/profile.ts` — the masthead copy and the About story.
- `content/site.ts` — name, initials, email, GitHub, LinkedIn, resume path, nav items.
- `content/listening.ts` — the "Listening to" card on the home page: playlist title,
  note and YouTube Music playlist id. Set it to `null` to remove the card entirely.
- `content/writing.ts` — the posts: slug, title, date, summary and the body as typed
  blocks (`p` or `h`). Each post is generated into its own page at build time.

Components are in `components/`: `SiteHeader`, `SiteFooter`, `Hero`, `ContactChips`,
`ProjectCard`, `ExperienceCard`, `EducationCard`, `SkillsCard`, `ContactSection`,
`ListeningCard`, `PageHead`, `Icons` and `LocalClock`. The header marks the current
page in the nav; the footer clock is a small client component that shows Surat time.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Build it

```bash
npm run build
```

The static site lands in `out/`. To look at the built output rather than the dev
server:

```bash
npx serve out
```

## Deploy on Vercel from the repo

1. Put this folder in a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/mdx19/<repo-name>.git
   git push -u origin main
   ```
2. Go to https://vercel.com/new and import that repository.
3. Leave the defaults: framework preset **Next.js** is detected, build command is
   `npm run build`. Vercel handles the static export, so there is no output
   directory to set and no environment variables to add.
4. Deploy. Every push to `main` redeploys.

## Deploy anywhere else

Run `npm run build` and upload the contents of `out/` to GitHub Pages, Netlify,
Cloudflare Pages, or any static file host. Because `trailingSlash` is on, every
route is a folder with an `index.html` in it, so plain file hosting works without
rewrite rules.

On GitHub Pages, if the site lives at `username.github.io/repo-name` rather than at
the domain root, set `basePath` and `assetPrefix` in `next.config.mjs` to
`/repo-name` and rebuild.

## Notes

- No analytics, no cookies, no third-party scripts, no tracking pixels. The one
  third-party embed on the site, the YouTube Music playlist, is lazy: nothing is
  requested from YouTube until a visitor presses Play, and until then the page
  sets no YouTube cookies.
- The resume PDF in `public/` is the version with the phone number removed.
- Dark theme only (`color-scheme: dark`), with reduced-motion respected for smooth
  scrolling.

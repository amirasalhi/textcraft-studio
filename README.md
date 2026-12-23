# TextCraft Studio

A polished, responsive collection of 12 browser-based text utilities built with Next.js App Router, React and TypeScript.

## Included tools

- Word Counter (live word, character, sentence, paragraph and reading-time stats)
- Character Counter
- Sentence Counter
- Remove Duplicate Lines
- Text Case Converter
- Text Diff Checker (comparison summary)
- Reading Time Calculator
- Remove Extra Spaces
- Remove Line Breaks
- Word Frequency Counter
- Text Sorter
- SEO Slug Generator

## Requirements

- Node.js 20.9 or newer
- npm 10+ (or pnpm)

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Import the repository into Vercel.
3. Keep the default Next.js build settings.
4. Add your real domain after deployment.

## Project structure

```text
app/
  layout.tsx                 Root layout and global metadata
  page.tsx                   SEO landing page
  globals.css                Responsive design system
  tools/[slug]/page.tsx      Static tool pages + per-tool metadata
components/
  site-shell.tsx             Header and footer
  tool-workspace.tsx         Client-side tool logic and workspace UI
lib/
  tools.ts                   Tool registry and descriptions
```

## Before public launch

- Replace `https://example.com` in `app/layout.tsx` with your final canonical domain.
- Set `NEXT_PUBLIC_SITE_URL` to your production domain (also update metadataBase through this variable).
- Add a terms page and contact address; review and adapt the starter privacy policy.
- Configure `robots.txt` and sitemap for the production domain.
- Add analytics only after choosing a privacy-conscious setup and updating the privacy policy.
- Test every tool with long text, Unicode, accented characters and mobile browsers.
- Review each tool's SEO copy and add original examples, use cases and help content. Do not create thin doorway pages.

## Privacy model

All current text transformations run client-side. No API routes, database, account system or text-upload endpoint is included. Clipboard and download actions are initiated by the user.

# KDP Studio

A web-first book production workspace for creators preparing books for Amazon Kindle Direct Publishing.

## Current foundation

- Next.js 14, React 18 and TypeScript
- Responsive publishing dashboard and navigation
- Book project creation for fiction, coloring books, children's books, non-fiction, journals and workbooks
- Local browser persistence for project metadata
- Project workspaces with briefs, notes, progress tracking and production checklist
- Dedicated workflow entry points for writing, illustration, cover design, interior layout, KDP checks and export
- GitHub Actions build workflow

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Environment

No API keys are required for the current UI foundation. AI writing and image generation, durable cloud storage, authentication, print-ready PDF/EPUB generation, KDP preflight validation and publishing integrations are not yet connected. Add secrets through deployment environment settings; never commit credentials.

## Deployment

Deploy as a Next.js application on Vercel. Use `npm run build` and do not set a custom output directory.

## Publishing responsibility

KDP Studio is a preparation tool, not an Amazon publishing agent. Authors remain responsible for rights, factual accuracy, quality review, AI-content disclosures where required, metadata and uploading through their own KDP accounts.

# Hima Rafai | Project portfolio

A Next.js App Router site with TypeScript, Tailwind CSS and static export. All images and fonts are bundled locally.

## Run
Use Node.js 24. Run npm ci and npm run dev, then open http://localhost:3000. For a production check, run npm run build and npm run check. Serve out/ over HTTP to preview the static export.

## Publish
Import the folder containing package.json as a Next.js project on Vercel. No environment variables, database, or application credentials are needed.

## Update
- app/projects.ts holds the case studies, captions and public destinations. BriefCove and Linewatch link to demos. Linewatch uses simulated data and links to its self-hosted backend source.
- app/page.tsx holds the introduction and employment history. app/layout.tsx contains navigation.
- app/interactive.tsx handles the filters, galleries, clock, computer and café exercise.
- app/[slug]/page.tsx generates the five project pages. The Syntax Isle prototype has no public link. Its images are design references and the exercise checks a choice locally.
- public/ contains local app screenshots, the two supplied Syntax Isle designs, artwork, fonts and font licenses. The tours are timed image sequences. No client work is included.

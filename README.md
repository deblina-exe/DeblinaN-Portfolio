# Deblina Nandy — Portfolio

Personal portfolio site built with React 19, TypeScript, Vite and Framer Motion.

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build     # type-check and build to dist/
npm run preview   # preview the production build
npm run lint      # run ESLint
```

## Editing content

All copy, links and data live in [`src/constants/data.ts`](src/constants/data.ts): profile, skills, experience, projects, education, certifications, achievements and contact links. Updating that file is enough; no component changes are needed.

- **Résumé:** add the PDF to `public/` (e.g. `public/resume.pdf`) and set `RESUME_URL = "/resume.pdf"`. The download button only appears once this is set.
- **Project code links:** add a `github` URL to a project to show its "Code" link.

## Project structure

```
src/
├── animations/   Shared Framer Motion variants
├── components/   Loader, cursor, background, navigation and UI building blocks
├── constants/    Site content (data.ts)
├── hooks/        useActiveSection (highlights the current section in the nav)
├── sections/     One component per page section
├── styles/       Design tokens, global and shared section styles
└── utils/        Scroll helper
```

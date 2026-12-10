# AppGuardHQ

AppGuardHQ is an application security and production-readiness review brand for modern software teams.

**Website:** https://appguardhq.com/

## What this site communicates

- Independent application security reviews.
- Reviews for applications built with AI-assisted development tools.
- Relevant authentication, authorization, database, API, secret-handling and release-readiness checks.
- A scoped, evidence-led process with clear limitations and deliverables.

Service coverage is confirmed per engagement. The website does not claim security certification or guarantee that an application is vulnerability-free.

## Tech stack

- [Astro](https://astro.build/)
- TypeScript in Astro components where useful
- Plain CSS
- Astro sitemap integration

## Project structure

```text
src/
├── components/
│   ├── Header.astro
│   └── Footer.astro
├── layouts/
│   └── BaseLayout.astro
├── pages/
│   ├── index.astro
│   ├── about.astro
│   ├── contact.astro
│   ├── methodology.astro
│   └── services/
│       ├── index.astro
│       └── [slug].astro
└── styles/
    └── global.css
```

## Local development

Use the Node.js version specified in `package.json`.

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Before publishing changes

1. Run the production build.
2. Test navigation and contact links on mobile and desktop.
3. Verify canonical URLs, sitemap output and page metadata.
4. Replace or add the branded social preview image at `/og-image.png`.
5. Confirm all service descriptions match the work AppGuardHQ is prepared and qualified to deliver.

## Contact

contact@appguardhq.com

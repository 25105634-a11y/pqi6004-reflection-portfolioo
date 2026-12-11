# PQI6004 Reflection Portfolio

A React, Vite, and Tailwind portfolio for PQI6004: Curriculum Development and Implementation. Content is organized in `src/data/portfolioData.js`; interactive page sections live in `src/components/`.

## Local development

```sh
npm ci
npm run dev
```

Create and preview a production build with:

```sh
npm run build
npm run preview
```

## GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and deploys `dist/` to GitHub Pages whenever `main` is updated. In the repository’s **Settings → Pages**, set the build and deployment source to **GitHub Actions** if it is not already selected. Vite uses a relative base path so the application also works from repository subpaths.

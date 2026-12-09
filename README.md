# ShipYard

A responsive Next.js and TypeScript product catalogue, optimized for a lightweight static deployment.

## Live site

https://lohithachimakurthi.github.io/shipyard/

## Lighthouse

**Mobile Performance score: Not yet measured.** A verified Lighthouse run on the deployed site is still required; this README does not claim a 90+ result. Capture the Chrome DevTools Lighthouse Mobile report after deployment and attach it to the pull request.

## Performance and reliability work

- Product artwork uses `next/image` with explicit dimensions and responsive `sizes`.
- The product detail's main image is prioritized for loading.
- Fonts are self-hosted at build time through `next/font`.
- The reviews section is dynamically loaded.
- Route-level loading and client error/retry states are included.
- The app is statically exported with the repository `basePath` for GitHub Pages.

## Run locally

1. Install Node.js 20 or newer.
2. Install dependencies: `npm install`.
3. Start the development server: `npm run dev`.
4. Open http://localhost:3000/shipyard/ with the GitHub Pages base path enabled.
5. Create the production static export with `npm run build`; the generated site is written to `out/`.

## Deployment

The GitHub Actions workflow in `.github/workflows/deploy.yml` builds the static export and publishes `out/` to GitHub Pages. In the repository, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. The repository must remain public for the assignment review.

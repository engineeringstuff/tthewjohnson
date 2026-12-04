# https://ma.tthewjohnson.com

This repository holds the source code for my personal site: technology consulting, writing and background (hosted at the URI above).

## Getting started

1. Clone this repository
1. Use Node.js 24 (see `.nvmrc`), e.g. `nvm use`
1. Run `npm install` to install the dependencies
1. Run `npm run dev` to start the website locally
1. Run `npm run build` to generate the assets/files to be deployed

## Content and booking

1. Consulting copy and service definitions live in `src/lib/services.ts`
1. The four domain pages (AI, innovation, government, engineering) are generated from `serviceDomains` in that file
1. Career details and client outcomes are summarised from Matt's CVs; private client names are anonymised
1. Site metadata and the booking link live in `src/lib/siteMetaData.ts`
1. `bookingUrl` points to the free Calendly intro link; `bookingServiceParam` (`a2`) prefills the Service Type question
1. Blog posts live in `src/routes/blog/(posts)`
1. Projects live in `src/lib/projects.json` and render at `/projects`; the nav link and sitemap entry appear once the list is non-empty
1. Project screenshots live in `static/images/projects/` and are referenced from `src/lib/projects.json`
1. Run `npm run screenshots` to refresh them from the live project sites
1. `src/routes/404/+page.svelte` is prerendered to `404.html` for Cloudflare's `404-page` fallback

## Testing

1. `npm test` runs the unit and integration tests
1. `npm run test:coverage` runs the tests with coverage thresholds
1. `npx playwright install chromium` then `npm run test:e2e` runs the browser smoke tests
1. `npm run test:cloudflare` builds the site and runs runtime checks against `wrangler dev` (security headers, caching, the static 404 fallback and the sitemap)
1. `npm run smoke:live -- https://ma.tthewjohnson.com` runs the same runtime checks against a deployed site
1. `npm run verify` runs lint, type checks, unit tests and the Cloudflare runtime checks in one command

All checks are run on demand; there is no hosted CI workflow.

## Deploying

1. Authenticate `wrangler` with `CLOUDFLARE_API_TOKEN`
1. Run `npm run deploy` to build and deploy the static site to the `tthewjohnson` Worker
1. Run `npm run deploy:redirect` to deploy the apex/`www` redirect Worker
1. Run `npm run deploy:preview` to build and deploy the noindexed staging site to `https://preview.tthewjohnson.com`
1. Run `npm run deploy:with-screenshots` to refresh project screenshots and deploy in one step
   - `npm run screenshots` refreshes them without deploying; it requires `npx playwright install chromium` and `cwebp` or ImageMagick
   - Use `npm run screenshots -- --dry-run` to test captures without overwriting images, or `--only=openssl` to target one project
   - Failed captures keep the existing image, and plain `npm run deploy` never touches third-party sites
   - Run `npm run smoke:live -- https://ma.tthewjohnson.com` after deploying to verify headers, caching and the 404 fallback
   - Always deploy the main site with `npm run deploy`; it rebuilds first so Wrangler uses the current route configuration
   * The Cloudflare account is pinned in `wrangler.toml` so a multi-account token cannot deploy to the wrong account
   * `www` and apex redirects 301 to `ma.tthewjohnson.com`; the static site is served from `ma`

## Search engine indexing

1. `npm run deploy` submits every URL in `sitemap.xml` to [IndexNow](https://www.indexnow.org/) after a successful deploy (via `postdeploy`)
1. Run `npm run indexnow` to submit the whole sitemap manually, or pass URLs to submit a subset:
   - `npm run indexnow -- https://ma.tthewjohnson.com/blog/hello-world`
1. IndexNow ownership is verified by `static/b1ee52157e2a49a09711306476a7bae0.txt`, served at the site root
   - The key is also used by `scripts/indexnow.mjs`; keep the file name and contents in sync with the key in that script
1. `https://ma.tthewjohnson.com/sitemap.xml` can also be submitted directly to Bing Webmaster Tools

## What's the stack?

1. Hosted on [Cloudflare Workers](https://workers.cloudflare.com/) with static assets
   - **why?** Cloudflare Workers is an incredibly low-cost hosting provider and because of its distributed nature (Cloudflare is a [CDN](https://en.wikipedia.org/wiki/Content_delivery_network)) it serves the content from a location/cache closest to the user
   - The main site is a static-assets-only Worker; a separate small Worker handles apex and `www` redirects
1. Built with [SvelteKit](https://kit.svelte.dev/)
   - **why?** [Svelte](https://svelte.dev/) is a great framework for building websites, it has intuitive in-built support for animations, transitions and other modern web-design paradigms. SvelteKit has an adapter to build production content to Cloudflare Workers as a [JamStack](https://en.wikipedia.org/wiki/Jamstack) application.
1. Styled with [Tailwind CSS](https://tailwindcss.com/)
   - **why?** Tailwind CSS is a simple, intuitive, modern framework for styling websites, I find it easy to use and better than similar libraries such as [Bootstrap](https://getbootstrap.com/)
1. [TypeScript](https://www.typescriptlang.org/)
   - **why?** there's very little code in this blog, but wherever there is code I choose to use TypeScript whenever possible because it is a strongly-typed language capable of achieving multiple programming paradigms
1. [Markdown](https://en.wikipedia.org/wiki/Markdown)
   - **why?** Markdown is a an excellent format for writing content without the distractions of writing HTML directly. This repository uses a library ([MDsveX](https://github.com/pngwn/MDsveX)) to convert Markdown files into HTML

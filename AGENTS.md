# alloneof.me

Personal site built with Astro, TypeScript, and CSS. Astro renders the site to static HTML at build time. Site content lives in source files, with GitHub planned as the publishing workflow.

## Local development

Run commands from the project root. Use the Node version in `.node-version`. The global Vite+ CLI (`vp`) uses the npm version declared in `package.json`.

| Task | Command |
| --- | --- |
| Install dependencies | `vp install` |
| Start the Astro dev server | `vp run dev` |
| Build the static site into `dist/` | `vp run build` |
| Serve the production build locally | `vp run preview` |

Use `vp run` to invoke Astro's project scripts. Open the URL printed by the server, usually `http://localhost:4321`, and press `Ctrl+C` in that terminal to stop it. After changes, run `vp run build` and check the affected pages in the browser.

Read the [Vite+ reference](https://viteplus.dev/llms-full.txt) for CLI behavior, commands, and configuration.

## Project layout

- `src/pages/` owns routes. The shared header and navigation live in `src/layouts/SiteLayout.astro`, with site-wide styles in `src/styles/site.css`.
- `src/content/writing/` holds Words In Order posts (any subfolder; URL is `/words/<file-name>/`). Sections and series are defined in `src/data/sections.yaml` and `src/data/series.yaml`; helpers for sorting, labels, and versions are in `src/lib/writing.ts`. See `docs/writing.md` for the front matter.
- `src/content/projects/` holds Lab entries. All frontmatter schemas live in `src/content.config.ts`.
- `src/data/signal.ts` holds the curated Signal streams and links.

## Hosting

Shared State uses Cloudflare Workers Static Assets at `sharedstate.alloneof.me`. Configure Workers Builds to run `npm run build` on pushes to GitHub `main` and upload the result with `npx wrangler versions upload --preview-alias dev`. The Astro Cloudflare adapter generates the deploy configuration and places the public files in `dist/client/`.

Review the candidate at its Cloudflare Version URL, then promote the tested version to 100% of traffic from the Worker's Deployments tab. The public hostname keeps serving the active deployment until a version is promoted. See [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/) and [Version URLs](https://developers.cloudflare.com/workers/versions-and-deployments/version-urls/).

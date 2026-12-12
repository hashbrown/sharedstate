# Shared State

Personal site built with Astro, TypeScript, and CSS. Astro builds the page HTML ahead of time. The Signals feed and The Lab’s GitHub activity use `server:defer` and render on demand in the Worker.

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
- `src/data/signal.ts` holds the curated Signals streams and feed URLs.

## Presentation

Reuse the color and type roles in [site.css](src/styles/site.css). Apply general design changes to the shared styles and reserve section-specific overrides for requested differences. Use `.prose` for shared editorial rules. Use `vp run dev` and open `/dev/design/` to check the [design specimen](src/dev/Design.astro). Keep its route and fixtures in `src/dev/` outside publishing collections.

## Hosting

Cloudflare Workers Builds is connected to `hashbrown/sharedstate`. A push to `main` runs `npm run build` and uploads a candidate with `npx wrangler versions upload --preview-alias dev`. The Astro Cloudflare adapter writes the public files to `dist/client/` and the generated Worker deployment config to `dist/server/`.

Review the candidate at the [dev URL](https://dev-sharedstate.hashbrown1.workers.dev/). For a production release, manually promote the tested version from the `sharedstate` Worker’s **Deployments** tab. The [public hostname](https://sharedstate.alloneof.me/) serves the active deployment. See the [developer guide](docs/development.md) for build logs, manual uploads, and rollback.

Public article images and the homepage Signals sprite are served directly from the `sharedstate` R2 bucket at `media.alloneof.me`. See the [writing guide](docs/writing.md#images) for image keys and links.

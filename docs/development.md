# Developer guide

## Local setup

Install [Vite+](https://viteplus.dev/guide/) for the `vp` command. Use the Node version in [`.node-version`](../.node-version). Vite+ uses the npm version pinned in [`package.json`](../package.json). Run the commands below from the repository root.

| Task | Command |
| --- | --- |
| Install dependencies | `vp install` |
| Enable repository Git hooks | `git config --local core.hooksPath .githooks` |
| Start the Astro dev server | `vp run dev` |
| Build the site | `vp run build` |
| Preview the build locally | `vp run preview` |

Open the URL printed by the server. Stop the dev server before starting the preview, or use a separate port with `vp run preview --port 4322`. To preview your latest edits, run `vp run build` first. Stop a foreground server with `Ctrl+C`. For a background server, use `vp run dev stop` or `vp run preview stop`.

Astro writes the prebuilt site to `dist/client/` and the Worker and generated deployment config to `dist/server/`. Open **Signals** and **The Lab** to check the server islands. The Atom feeds and GitHub activity load after the initial page and require network access.

## Where to make changes

| Change | Location |
| --- | --- |
| Pages and shared layout | [`src/pages/`](../src/pages/) and [`src/layouts/`](../src/layouts/) |
| Styles | [`src/styles/`](../src/styles/) |
| Articles and Lab entries | [`src/content/writing/`](../src/content/writing/) and [`src/content/projects/`](../src/content/projects/) |
| Signals feed URLs | [`src/data/signal.ts`](../src/data/signal.ts) |
| Cloudflare Worker and hostname | [`wrangler.jsonc`](../wrangler.jsonc) |

## Upload a preview from your machine

First build the site and check the files Wrangler will upload. The dry run exits without uploading a version.

```sh
vp run build
npx wrangler versions upload --dry-run --preview-alias dev
```

To upload to Cloudflare, sign in with an account that can deploy the `sharedstate` Worker. Then run the upload command without the dry-run flag.

```sh
npx wrangler login
npx wrangler versions upload --preview-alias dev
```

Open the [dev version URL](https://dev-sharedstate.hashbrown1.workers.dev) or use the version-specific URL printed by Wrangler. The public hostname keeps serving its active deployment. Version URLs are public by default. If you want private review, protect the Version URLs with Cloudflare Access before uploading. [Cloudflare Version URLs](https://developers.cloudflare.com/workers/versions-and-deployments/version-urls/)

## GitHub builds and releases

The `sharedstate` Worker is connected to `hashbrown/sharedstate` with the settings below. If Cloudflare reports that the project is disconnected, open **Settings → Builds → Manage** and check that the installed Cloudflare GitHub app has access to `hashbrown/sharedstate`. GitHub manages repository access separately from signing in to the app. [Cloudflare GitHub integration](https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/github-integration/#manage-access)

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Root directory | Repository root |
| Build command | `npm run build` |
| Deploy command | `npx wrangler versions upload --preview-alias dev` |
| Enable Preview builds | Off |

Pushes to `main` upload candidates. To track a build, open **Workers & Pages → sharedstate → Deployments → View build history**. To release, return to **Deployments**, select the version ID you tested, and deploy it to 100% of traffic. Check [sharedstate.alloneof.me](https://sharedstate.alloneof.me) afterward. To restore an earlier release, select its deployment and roll back to it. [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/) · [Versions and deployments](https://developers.cloudflare.com/workers/versions-and-deployments/)

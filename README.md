# Shared State

Shared State is Brad Armstrong’s personal site for writing, curated feeds, and software projects. It’s built with Astro, TypeScript, and CSS for Cloudflare Workers.

## Local development

Install [Vite+](https://viteplus.dev/guide/), use the Node version in [`.node-version`](.node-version), and run these commands from the repository root.

```sh
vp install
vp run dev
```

Open the URL printed in the terminal, usually `http://localhost:4321`.

### Preview an article

1. Create or edit a Markdown file under [`src/content/writing/`](src/content/writing/). Open `/words/<file-name>/`, using the filename without `.md`. For an existing example with an inline image, open `/words/a-mental-model-for-mental-models/`.
2. Add a cover using `cover.src` and `cover.alt` in the front matter. Add inline images with `![Alt text](image-url)`. Use the full `https://media.alloneof.me/…` URL for images already uploaded to R2. To try an image before uploading, put it in `public/preview-images/` and use `/preview-images/your-image.webp`. Keep the temporary files out of Git and replace their URLs with the R2 URLs before publishing.
3. Save the Markdown and check the cover crop, inline images, and spacing at desktop and mobile widths. Set `draft: true` to keep an in-progress article visible only in the local dev server. See the [writing guide](docs/writing.md) for a front-matter example.

To check the built site, stop the dev server and run `vp run build` followed by `vp run preview`. Posts marked `draft: true` appear only in `vp run dev`.

### Change the featured entry

Set `featured: true` in the front matter of a Words In Order article or Lab project. The entry keeps its usual section and URL. The homepage has one featured slot, so remove the flag from the previous entry when you rotate it. Preview the homepage with `vp run dev`. A Words draft can appear in the local preview and is excluded from production.

## Preview and release

A push to `main` builds a candidate at the [dev site](https://dev-sharedstate.hashbrown1.workers.dev/). The [public site](https://sharedstate.alloneof.me/) currently serves the launch placeholder. Releasing to the public site requires manually promoting the tested version in Cloudflare.

- [Developer guide](docs/development.md) covers local builds, Cloudflare previews, and releases.
- [Writing guide](docs/writing.md) covers article front matter, sections, and images.

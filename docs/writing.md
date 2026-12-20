# Writing for Words In Order

## Where things live

- Posts: Markdown files anywhere under `src/content/writing/`. Use folders to stay organized
  (for example `src/content/writing/eli5/mental-models/first-principles.md`).
  The URL is always `/words/<file-name>/`, so every file name must be unique.
- Sections: `src/data/sections.yaml` (Posts, ELI5, Notes). Rename a section by changing its `title`.
- Series: `src/data/series.yaml`. Add a series here before posting its first article.

## Front matter

```yaml
---
title: First principles
summary: One sentence shown in lists and under the title.
section: eli5              # an id from sections.yaml
series: mental-models      # optional, an id from series.yaml (must belong to the same section)
category: mind-traps       # required when the series defines categories (see series.yaml)
status: testing            # authoring, building, testing, or shipped
created: 2026-12-01
updated: 2026-12-06
version: '0.4'
cover:                     # optional; displayed in the post header and listings
  src: https://media.alloneof.me/writing/first-principles/cover-v1.webp
  alt: Building blocks stacked in a pyramid.
---
```

- `status` tells readers how complete the post is. Posts can appear in the production build at any status.
- Use `draft: true` for private drafts that should appear only during local development.
- Use `published` for shipped posts. Unshipped posts use `created`, `updated`, and a `0.x` version.
- Legacy entries without `status` use `shipped` when published and `authoring` when marked `draft: true`.
  Legacy `changes` can still supply the version and latest update date.
- Series articles can include part numbers in their titles. An entry marked `intro: true` can omit its category.
- Lists sort by the latest update, so a revised post moves back to the top.
- Increment an existing article's version before pushing changes to `main`. The repository's pre-push hook checks the committed versions against the current remote `main`, so multiple local commits can share one version bump. New and deleted articles are exempt. Enable the hooks using `git config --local core.hooksPath .githooks` and run `vp run check:writing-versions` to check `HEAD` against your local `origin/main` tracking ref.
- Quote versions (`'1.10'`) so YAML doesn't turn them into numbers.
- A misspelled section or series fails the build with a message naming the post.

## Images

Upload web-sized images used in posts and notes to **Cloudflare → R2 → sharedstate**. This includes covers and images within the text. Use an object key like `writing/first-principles/cover-v1.webp`, then use the full `https://media.alloneof.me/` URL in Markdown or `cover.src`. Open that URL to verify the image before publishing the article, and always write alt text.

Cloudflare serves files directly from the bucket, so upload only assets ready for public viewing. When you revise an image, upload it under a new versioned key and update the link. Keep the old object available for earlier releases. Site artwork such as section covers, series covers, and About page images can live in `public/images/`. The [Mental Models 2×2](../public/images/eli5/mental-models-2x2.svg) has a local copy for the series cover and an R2 copy for the article.

## Pages

- `/words/` is every post, newest update first.
- `/words/<section>/` lists a section's series and posts.
- `/words/<section>/<series>/` lists the series intro first, followed by articles in order of latest activity, and links to category pages when defined.
- Post pages show the status, version, and applicable dates below the title and optional cover.

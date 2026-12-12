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
status: testing            # authoring, in-progress, testing, or shipped
created: 2026-12-01
updated: 2026-12-06
version: '0.4'
cover:                     # optional; displayed in the post header and listings
  src: /images/eli5/first-principles.jpg
  alt: Building blocks stacked in a pyramid.
---
```

- `status` tells readers how complete the post is. Posts can appear in the production build at any status.
- Use `draft: true` for private drafts that should appear only during local development.
- Use `published` for shipped posts. Unshipped posts use `created`, `updated`, and a `0.x` version.
- Legacy entries without `status` use `shipped` when published and `authoring` when marked `draft: true`.
  Legacy `changes` can still supply the version and latest update date.
- Series articles can include part numbers in their titles. An entry marked `intro: true` can omit its category.
- Lists sort by the latest update, so a revised post moves back to the top. For typo fixes, don't add a change.
- Quote versions (`'1.10'`) so YAML doesn't turn them into numbers.
- A misspelled section or series fails the build with a message naming the post.

## Images

Host images in the Cloudflare bucket and link them with normal Markdown image syntax and the full URL.
Astro serves them as they are. Always write alt text.
Until the bucket is set up, images can go in `public/images/` and be linked as `/images/...`
(the Mental Models 2x2 is at `public/images/eli5/mental-models-2x2.svg` for now).

## Pages

- `/words/` is every post, newest update first.
- `/words/<section>/` lists a section's series and posts.
- `/words/<section>/<series>/` lists articles by latest activity and links to category pages when defined.
- Post pages show the status, version, and applicable dates below the title and optional cover.

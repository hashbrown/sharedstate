# Writing for Words In Order

## Where things live

- Posts: Markdown files anywhere under `src/content/writing/`. Use folders to stay organized
  (for example `src/content/writing/eli5/mental-models/first-principles.md`).
  The URL is always `/words/<file-name>/`, so every file name must be unique.
- Sections: `src/data/sections.yaml` (Posts, ELI5, Notes). Rename a section by changing its `title`.
- Series: `src/data/series.yaml`. Add a series here before posting its first part.

## Front matter

```yaml
---
title: First principles
summary: One sentence shown in lists and under the title.
section: eli5              # an id from sections.yaml
series: mental-models      # optional, an id from series.yaml (must belong to the same section)
part: 1                    # optional, needs a series
category: mind-traps       # required when the series defines categories (see series.yaml)
published: 2026-12-10
draft: true                # optional. Drafts show in `vp run dev` but are left out of the build
changes:                   # optional revision history. Leave it out until the first real revision
  - version: '1.1'
    date: 2027-02-03
    note: Added a second personal example.
---
```

- A series intro uses `intro: true` instead of `part` (and needs no category). It shows at the top of the
  series page, comes first in the series' previous and next links, and still appears in the feed.
- A post with no `changes` is v1.0. The latest change sets the version and the "Updated" date.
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
- `/words/<section>/<series>/` shows the series intro, then the parts in order.
- Post pages show the version and dates, previous and next links within a series, and the revision history.

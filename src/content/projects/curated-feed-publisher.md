---
title: Curated Feed Publisher
summary: The project behind the Signal feeds.
order: 2
---

<a class="github-link" href="https://github.com/hashbrown/raindrop-rss">Raindrop-RSS</a>

A small publishing workflow for reading lists, generated from a select set of my Raindrop.io bookmarks. 

Each stream groups links around a topic, with short notes to help readers decide what to open.


A simple deployment on Cloudflare -- a scheduled worker polls Raindrop.io for new content from a configured set of tags and updates rss and atom feeds in a public R2 bucket.



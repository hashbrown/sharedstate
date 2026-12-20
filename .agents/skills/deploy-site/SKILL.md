---
name: deploy-site
description: Monitor the Cloudflare Workers build for a pushed commit of the Shared State site, check the uploaded version on its preview URL, and (only when Brad explicitly asks) promote that version to production. Use when asked to watch, check, verify, or promote a sharedstate deploy.
---

# Monitor and promote a Shared State deploy

How deploys work here: a push to `main` triggers a Workers Build (`npm run build`, then
`npx wrangler versions upload --preview-alias dev`). That **uploads a version but does not
put it live**. Production (https://sharedstate.alloneof.me) only changes when a version is
promoted to 100%. Brad has done that from the dashboard so far; the `cf` CLI can do it too.

Use the `cf` CLI (already authenticated). Do not use wrangler.

- Worker name: `sharedstate`
- Worker ID (script tag, needed by `cf builds`): `b58672134959444d89f210126b7e2382`
- Preview alias URL (latest upload): https://dev-sharedstate.hashbrown1.workers.dev

## 1. Find the build for the commit

```bash
git rev-parse --short HEAD
cf builds list --worker b58672134959444d89f210126b7e2382 --per-page 3
```

Match `build_trigger_metadata.commit_hash`. `status` goes `queued` → `initializing` → `running` → `stopped`;
when stopped, `build_outcome` is `success` or `failure`. A build takes ~1–2 minutes.
Check again every ~10s, for up to ~10 minutes.

## 2. Read the build logs (version ID, preview URL, or errors)

```bash
cf builds logs <build_uuid>
```

On success, look for `Worker Version ID:` and `Version Preview URL:`.
On failure, report the error lines (grep for `error`, `ERR`, `failed`).

## 3. Verify the version before promoting

Curl the changed pages on the version preview URL (`https://<first-8-of-version-id>-sharedstate.hashbrown1.workers.dev/...`)
and check each returns 200 and contains what it should (for example, its
`media.alloneof.me` cover URL). Note: unknown paths on this site return **500, not 404**, so a
500 usually means "page not in this version" rather than a crash.

See what is live now:

```bash
cf workers deployments list --worker sharedstate
```

## 4. Promote (only when Brad explicitly asks)

Never promote on your own initiative or because a build succeeded. When asked:

```bash
cf workers deployments create --worker sharedstate --strategy percentage \
  --versions '[{"version_id":"<VERSION_ID>","percentage":100}]'
```

Add `--dry-run` first to show the request. After promoting, re-run
`cf workers deployments list --worker sharedstate` and curl the production URLs to confirm.

Rollback = the same command with the previous version ID from `deployments list`.

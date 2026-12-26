# SKATGO-254 handoff

## What changed

- **Server**: racknerd-eu runs `skatgo-db` (PostgreSQL 17, TLS only, made as the US one is), `skatgo-multiplayer` and `skatgo`.
  The game service has the new name `multiplayer.skatgo.com`.
- **App**: `www.skatgo.com` → apex 301 (`lib/origin.ts`, `server.ts`; Render did it before); built assets precompressed; the
  privacy page names RackNerd and the encrypted backups at Cloudflare.
- **Release**: `rn deploy` replaces `render.mjs` / `render.json`; the version is `APP_VERSION`; `.gitattributes` keeps
  50 MB of artwork masters out of the shipped archive.

## AC results before the switch

- 2, rehearsal: 27 tables, 35,992 rows; every table's count and content hash equal except the persona heartbeat row, which
  Render was still writing. 279 schema objects and 4 sequences identical.
- 4, rehearsal: two browsers and one AI played a deal to its result over `wss://multiplayer.skatgo.com`, on the copy.
- 5, partly: daily job at 03:30 UTC, first full backup succeeded; the restore follows the final copy.
- 6, partly: pages, `/api/daily`, `/api/free`, `/api/league` and the forum sitemap answer from the new server.
- 7: no current Render instruction left outside ticket records.
- 1, 3 and the final 2, 4, 5, 6 depend on the switch after the merge; their results go to the ticket's closing comment.

Mechanical defence: typecheck, build, tests (377), client bundle, tokens, grep, SSR link, `check:seo -- --built`, `test:seo`
(28) — pass. Multiplayer: typecheck, build, tests (81) — pass. The browser checks ran headless: the human is away and this
machine must not use its GPU for tests.

## Deviations

- The forum's translation model answered 401 on Render already, since before this work: its key is dead. The new service has
  the working key the human keeps for this project.

## Environment

- Production values live in `/srv/skatgo/app.env` and `/srv/skatgo-multiplayer/app.env`. `MULTIPLAYER_URL`, `DATABASE_URL`
  and `LLM_API_KEY` changed; the others are Render's. Local `.env` files are unchanged.

## Charter changes

`operations.md` (runtime, environments, environment, deploy, post-deploy check, operations, Redlines 4, 5, 7) and two
lines of `engineering.md`: Render became racknerd-eu. The human: 「把部署配置和文档里的 Render 都改掉」.

## Residual

- A multiplayer deploy now replaces the container, so play pauses for the seconds SkatZero loads.
- The Render services and database remain; closing them is the human's.

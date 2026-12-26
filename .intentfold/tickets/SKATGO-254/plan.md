# SKATGO-254 plan

Found before starting: two Render web services (`skatgo`, `skatgo-multiplayer`), one Render PostgreSQL 17 database (44 MB,
27 tables), no cron job, no secret file. Accounts are Clerk's and do not move. The browser opens its WebSocket straight to
the multiplayer service's own hostname, and Render redirects `www`.

1. PostgreSQL 17 service `skatgo-db` on racknerd-eu, made as the US one is (`rn db create --public`, TLS only), database and
   role `skatgo`; daily full backup and continuous WAL to R2; one restore from it.
2. Copy the database with `pg_dump` inside the server's container; compare every table by count and content hash, plus
   columns, indexes, constraints and sequences.
3. App: `www.skatgo.com` → apex 301 (Render did that); built assets precompressed, since the server's nginx compresses HTML
   only; the version is `APP_VERSION`.
4. The multiplayer service gets `multiplayer.skatgo.com` (new name, DNS-only).
5. Rehearse on the server against the rehearsal copy: both services, and a whole two-browser game over the public WebSocket.
6. Deploy config, charter, READMEs and the privacy text name the new hosting; `render.mjs` and `render.json` go.
7. Merge; suspend the Render multiplayer service (the only writer); copy again; compare; start the new one; switch
   `skatgo.com` and `www`; check live.

Rollback until the human closes Render: `rn domain … --rollback-dns` and resume the Render service. Data written after the
switch would stay on the new server.

Redlines consulted (operations 2–7; engineering 1, 3, 7): new cloud resources, first production deploy and the DNS change are
what the request asks for. The live two-client game is the request's own step 4. No dependency changes.

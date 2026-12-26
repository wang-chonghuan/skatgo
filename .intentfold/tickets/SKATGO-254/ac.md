# SKATGO-254 acceptance checks

1. **Address** — 1.1.1.1 answers 92.119.124.201 for the apex and `www`; HTTPS valid with `X-Served-By: racknerd-eu`;
   `www…/x?y=1` → 301 `https://skatgo.com/x?y=1`; `npm run check:seo -- https://skatgo.com` passes.
2. **Data** — after the writer is stopped and before the new one starts: every table's count and content hash equal; columns,
   indexes, constraints and sequences identical.
3. **Sign-in** — an account from before the move is signed in on skatgo.com after the switch and sees its own data.
4. **Two clients** — after the switch, two clients at one table over `wss://multiplayer.skatgo.com` play a deal to its result.
5. **Backup** — the daily job is scheduled; a full backup succeeded; a database restored from it holds the same data.
6. **Independence** — with the Render multiplayer service suspended, pages, free play, the daily tournament and tables work;
   no `render` address in either service's environment.
7. **Repository** — no current instruction to use Render outside ticket records.

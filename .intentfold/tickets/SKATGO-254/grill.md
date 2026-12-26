# SKATGO-254 grill

`Grill: self`; the human: 「中间步骤不用问我，直接做完」, 「不要问问题」. No question reached the human.

## Decided for you

- **Database service**: one of its own, `skatgo-db`, open with TLS and a password. Basis: 「和美国的db安装方式一样」, and
  SKATGO-119's decision that this database stays reachable from outside.
- **PostgreSQL 17**, not the US server's 16: the data comes from 17.
- **Game address**: `multiplayer.skatgo.com`, DNS-only like the apex.
- **Pausing writes**: the Render multiplayer service is suspended, not deleted. Pages stay up meanwhile; play does not.
- **`www`**: the app redirects it, as stemrobin's does.
- **Privacy text**: names the new host and the encrypted backups at Cloudflare; its date moves.
- **Release scripts**: `rn` replaces `render.mjs`; no new script.

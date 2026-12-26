# Operations

Human-authored instructions for running, verifying, deploying, and operating this project. Commands
are repo-root-relative and executable as written. Section shape is fixed by
`.intentfold/readme.md`.

Most tickets end at merge. `Finish: auto-deploy` runs this file's deploy and post-deploy tools after
merge. Acceptance verification also uses this file, so stale commands block delivery.

> Seeded 2026-09-21 by intentfold cap1 from the repository and the live deployment. The deploy and
> post-deploy commands were run as written against production before being recorded here.

## Contract

**Runtime**

The **`web`** service is the TanStack Start server in `app/`, which renders the page
shell and public reading content for its localized pages, and serves the built assets and the
printables' PDFs under `/downloads/`, each with a canonical Link header naming its page (SKATGO-53).
Random exercises, cards and personal progress run in the browser. The German root is a 200 page for
a German browser or a request that names no language, and a 307 to `/en` (query kept) for any other
language or a saved English choice (SKATGO-113); the old German homepage address redirects permanently
to it (SKATGO-44). `/api/daily/*`,
`/api/free/*` and `/api/forum/*` (SKATGO-118) are part of `web` (the assistant's `/api/ask` is gone, SKATGO-130). They pass the daily tournament's, free play's and the forum's
requests on to `multiplayer`; `/sitemap-forum.xml` is built from the forum and answers 503 while it does not
answer. Free
play includes lesson 11's game (SKATGO-40). `/api/free/*` is limited per address to 300 new games an
hour and 200 other requests — moves, resumes and reviews — per 10 s, and answers `429 slow_down` beyond
that.

The independent **`multiplayer`** Colyseus service uses PostgreSQL for durable rooms
(SKATGO-20, human-approved 2026-09-27). It supports 1-3 humans, fills other seats with AI,
and gives disconnected players 30 seconds before temporary AI control. Original players
can recover the same seat within the room's 24-hour inactivity lifetime. Browsers come in through
the web's `/api/room/ticket` (SKATGO-61): every seat needs an account (SKATGO-163), a room is entered by its six-digit
number, and a ticket is issued only while the service is ready, so during a deploy the pages wait and come back by
themselves. Integration clients use the admission key and name the account they play for.
The same service runs the daily tournament (SKATGO-35) over HTTP under `/daily`, free play
(SKATGO-40) under `/free` and the forum (SKATGO-118) under `/forum`, whose posts, comments and reports are in its
PostgreSQL. Their one client is the web service, which holds the admission key. Free
play stores nothing: each game is an encrypted token keyed from the admission key, so changing that
key ends the games in progress. A finished deal's review — the two auctions, the trick where the player's card was furthest from the AI's,
and in free play the AI's own game from the player's seat (SKATGO-86) — is SkatZero's work on this instance, per
request (`/daily/review`, `/free/review`, SKATGO-79); nothing of it is stored.
Only one database-fenced process owns rooms; liveness and gameplay readiness are separate. At a deploy the new instance,
once SkatZero is loaded, asks the leader over Postgres (`NOTIFY skatgo_leader_handoff`) to hand over; the leader closes its
tables, releases the lock and stays up, healthy, until it is stopped. The production deploy replaces the container, so the old instance stops
first and the new one is ready once SkatZero is loaded.
The service is ready only once two things are in place:
- SkatZero's nine models are loaded, hash-verified and warmed (SKATGO-38);
- free play's pool of deals (`multiplayer/skatzero/free-pool.json.gz`) is loaded and checked
  against the manifest (SKATGO-40).

A missing or altered model or pool stops the service at start. Its image is `node:24-slim`
(onnxruntime-node needs glibc) and carries the committed models; nothing is downloaded at build or
run time, and onnxruntime's telemetry is off (`ORT_DISABLE_TELEMETRY`).
The leader deals today's and tomorrow's tournament ahead, one at a time, with the computers'
bidding (SKATGO-39; logged as `daily_prepared` with its day, size and duration, or
`daily_prepare_failed`). Since SKATGO-42 that includes the computer's own play of each deal from the
player's seat. The 6-deal tournament (SKATGO-62) takes about 15–16 s on a laptop and about 3 min on the
production instance (177–191 s, about 285 MB, measured 2026-10-09 on the earlier host); SKATGO-77's 12-deal tournament is no
longer prepared (SKATGO-119). A preparation
still running after an hour is abandoned for the next hourly try (SKATGO-77).
Readiness does not wait for it; until a tournament of today is prepared, its `/daily` requests answer
`503 day_preparing`. When a release adds a tournament, the first start prepares it, so it answers that
way for its preparation time while the others play on.

**Environments**

Production only, at **https://skatgo.com**. No staging.

- **Where it runs**: the VPS `racknerd-eu` (`92.119.124.201`, Strasbourg), as two Docker apps managed with the
  `ips-racknerd` skill's `rn` tool: `skatgo` (the repo-root `Dockerfile`) and `skatgo-multiplayer`
  (`multiplayer/Dockerfile`), each under `/srv/<app>/`, one always-on container, published on `127.0.0.1` behind the
  server's nginx. Nothing deploys automatically: a release ships an exact merged `main` commit, and the image is built on
  the server. `.gitattributes` keeps what the images do not need out of the shipped archive.
- **DNS and TLS**, Cloudflare zone `skatgo.com`: the apex, `www` and `multiplayer.skatgo.com` are `A` records to the
  server and stay **DNS-only (grey)**. The app redirects `www` to the apex with path and query preserved. The server's
  nginx holds the Let's Encrypt certificates, renewed automatically. The Clerk production instance's five
  `CNAME`s — `clerk`, `accounts`, `clkmail`, `clk._domainkey`, `clk2._domainkey` →
  `*.clerk.services` — stay **DNS-only (grey)**, as Clerk requires (SKATGO-12).
- **Accounts**: Clerk application `app_3JhPKJFpPIJR7rHWf9A8neRvdFU`. Production instance
  `ins_3JhhbSlXDnOOpj1GJJg4eh6972K` on skatgo.com — email and password, and Google (on, observed
  2026-10-18: accounts signed up with it). A development instance serves local work.
- **The forum's translation model**: Azure OpenAI deployment `gpt-5.6-luna`, on the same Azure OpenAI resource as
  Trovestep, called by `multiplayer` only (SKATGO-124); the assistant that used it from `web` is gone (SKATGO-130).
- **Multiplayer data**: PostgreSQL 17 service `skatgo-db` on the same server, database and role `skatgo`; no Redis or
  worker. It is backed up continuously to Cloudflare R2 (`wyongdev-pg-backups/skatgo-db`, encrypted), with a full backup
  every day at 03:30 UTC. Browsers reach the multiplayer service at its own address, `https://multiplayer.skatgo.com`.
- **Search consoles**: Google uses a verified domain property; Bing uses a separately verified site
  in the owner's existing account (SKATGO-44). Both receive the same live sitemap. Retain ownership
  DNS records across application releases; submitting URLs is not proof of indexing. Daily limits
  (observed 2026-10-07): Google's URL Inspection takes about ten indexing requests a day before it
  answers "Quota exceeded"; Bing's URL Submission takes 100 URLs a day.

**Evidence**

Acceptance evidence must read an authoritative surface, be reproducible, and be capable of failing.
Use the smallest observation that settles the criterion: a command, query, or browser interaction.
Code inspection alone is not evidence that behavior works.

## Tools

**Install**

```bash
npm --prefix app install
npm --prefix app exec -- playwright install chromium
```

**Run locally**

Every long-running service uses its fixed main port from `.intentfold/project.json`;
`app/vite.config.ts` makes 3220 the dev server's default:

```bash
npm --prefix app run dev
```

For a ticket worktree, resolve ports with:

```bash
python3 <intentfold-skill>/scripts/ports.py .intentfold/project.json ticket <ticket-id>
```

The returned `web` port is passed as a flag, which overrides the config default:

```bash
npm --prefix app run dev -- --port <web-port>
```

**Build and tests**

Multiplayer install, local database and verification (the database script manages only
its named local container; Docker must be available):

```bash
npm --prefix multiplayer ci
node multiplayer/scripts/local-db.mjs start
npm --prefix multiplayer run check
npm --prefix multiplayer run build
npm --prefix multiplayer start
```

The local scripts load `multiplayer/.env`, never `app/.env`. Ticket ports come from
`project.json`; pass `DATABASE_PORT` to the local database script and `PORT` to the
backend. `multiplayer/README.md` owns the protocol and exact configuration contract.
Headless SDK checks are the approved acceptance surface for multiplayer. They refuse
non-loopback databases and services; production acceptance stays read-only.

```bash
npm --prefix app run build
npm --prefix app run test
npm --prefix app run typecheck
```

Anything visual is judged from what ships, not from the dev server:

```bash
npm --prefix app run build
(cd app && set -a && . ./.env && set +a && PORT=<port> node .output/server/index.mjs)
```

**Acceptance**

- **A scripted browser (Playwright), headed** — the default for every UI criterion. Use the app's
  pinned Playwright and Chromium installation above; run scripts from `.intentfold/tickets/<ticket-id>/tmp/` so their
  artifacts stay uncommitted.
- **Viewports**: desktop **1280×820** and phone **375×812** with `isMobile` and `hasTouch`. A UI
  criterion is checked at both.
- **No seeded data.** A fresh browser context is a signed-out learner who has done nothing. To start
  a check further into the course, write progress the way the product stores it
  (`app/src/lib/skat/progress.ts`) rather than clicking through earlier lessons.
- **A signed-in check uses a local test account** (SKATGO-117; engineering.md Key decisions):
  `SKATGO_TEST_ACCOUNTS=1` in the checkout's `app/.env`, and the cookie
  `skatgo_test_account=<name>.<created ms>` (name `[a-z0-9]`, 1–24 characters) on the
  `127.0.0.1` / `localhost` origin, set in the browser context or on the request. The page and every
  server route then see the account `test_<name>`, made at that time. Clerk's own sign-in window is
  not exercised. Accounts in the production instance are production data (Redline 2).
- Exercises and deals are random. Locate the expected answer through the rules engine or a stable
  `data-*` attribute, never by matching generated text.

**Environment**

Locally, `app/.env` — git-ignored, never printed, never committed — carries `LLM_BASE_URL` and
`LLM_API_KEY` (the forum translation model's, for starting the local multiplayer service with them) and
`CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY` (the Clerk
development instance; `clerk env pull --app app_3JhPKJFpPIJR7rHWf9A8neRvdFU --instance dev --file app/.env`
writes them). The built server reads them from its environment, so load the file when starting it:
`(cd app && set -a && . ./.env && set +a && PORT=<port> node .output/server/index.mjs)`.

Locally `app/.env` also carries `MULTIPLAYER_URL` (the local multiplayer service,
`http://127.0.0.1:<multiplayer-port>`) and `MULTIPLAYER_ADMISSION_KEY` (the value in
`multiplayer/.env`); without them `/api/daily/*` and `/api/free/*` answer 503. `POSTHOG_PROJECT_KEY`
is optional locally: without it analytics is not loaded. `SKATGO_TEST_ACCOUNTS=1` is local only, for
signed-in acceptance (Acceptance above); production never carries it. `FORUM_OFFICIALS` (SKATGO-118) lists, comma
separated, the Clerk account ids that write as SkatGo in the forum and moderate it; locally a test account's id
(`test_admin`) makes that account the official. The daily tournament,
free play and lesson 11's game run locally with both services and the local database started as Build
and tests says.

In production the web app `skatgo` carries exactly the application configuration `CLERK_SECRET_KEY`,
`CLERK_PUBLISHABLE_KEY`, `MULTIPLAYER_URL` (`https://multiplayer.skatgo.com`)
and `MULTIPLAYER_ADMISSION_KEY` (the multiplayer service's value; SKATGO-35), plus
`POSTHOG_PROJECT_KEY` (SKATGO-25) and `FORUM_OFFICIALS` (the owner's Clerk account id; SKATGO-118); the deploy supplies `PORT` and the
shipped commit as `APP_VERSION`.
`skatgo-multiplayer` carries `DATABASE_URL` and `MULTIPLAYER_ADMISSION_KEY`, and `LLM_BASE_URL` and
`LLM_API_KEY` for the forum's translations (SKATGO-124); the web app no longer carries them (SKATGO-130). Locally the multiplayer service is
started for review with those two from `app/.env`; `multiplayer/.env` does not carry them, so its tests call no model. The
values live in `/srv/<app>/app.env` on the server and survive a deploy; `rn env eu <app> <file>` replaces the whole set.
List the keys without printing values:

```bash
RN=~/.claude/skills/ips-racknerd/scripts/rn
$RN env eu skatgo --list
$RN env eu skatgo-multiplayer --list
```

**Deploy**

Deploy only a pushed commit that is the head of `main`. A multiplayer-only release does not redeploy `skatgo`. A release
that changes both deploys `skatgo-multiplayer` first, so the web never calls routes that are not live yet. The command
exits non-zero when the build fails or the health path does not answer; the post-deploy check then proves the commit
is the one serving:

```bash
git fetch origin main
test "$(git rev-parse HEAD)" = "$(git rev-parse origin/main)"
RN=~/.claude/skills/ips-racknerd/scripts/rn
$RN deploy eu skatgo-multiplayer . --dockerfile multiplayer/Dockerfile --health /readyz
$RN deploy eu skatgo . --health /en
```

Deploying `skatgo-multiplayer` interrupts play for the seconds its new container takes to load SkatZero; tables are restored and the
pages come back by themselves. Roll back with the same command and `--ref <earlier commit>`.

**Post-deploy check**

The deploy command exiting 0 is not confirmation. First verify which commit each running container serves, then run
Engineering's search-surface checker against
the live site. It compares the served sitemap with source-derived pages and checks stable addresses,
content, metadata, redirects, 404s and built assets without JavaScript:

```bash
bash <<'BASH'
URL=https://skatgo.com

# FIRST: is the running release the commit just deployed? Everything below would happily validate
# an older one. After a multiplayer-only release, `skatgo` keeps its earlier commit: check only the second line.
want=$(git rev-parse HEAD)
got=$(ssh racknerd-eu 'docker exec skatgo-web-1 printenv APP_VERSION')
if [ "$got" != "$want" ]; then
  echo "FAIL: skatgo serves $got, expected $want"
  exit 1
fi
curl -fsS https://multiplayer.skatgo.com/readyz || exit 1   # ok, ready and its version

npm run check:seo -- "$URL" || exit 1
node app/scripts/indexnow.mjs "$URL" || exit 1
printf 'OK: live search surface, serving %s\n' "$got"
BASH
```

The commit guard must still reject an unreleased revision. The SEO check separately rejects broken
canonical URLs and missing content; local acceptance is not a claim that production has changed.

After an SEO release, inspect the German root and core entry URLs in Search Console, run its live
URL test and request indexing for important changed pages. The block above has already sent every
sitemap address to Bing and the other IndexNow engines (SKATGO-188); Bing's URL Submission is left for
a page that must be recrawled between releases. Confirm
sitemap reread in both consoles and watch the reported canonical after recrawls. Record pending
operations and report dates; neither sitemap submission nor an index request guarantees indexing,
ranking or traffic.

**Android app** (SKATGO-185)

The shell in `android/` is built on this Mac with Bubblewrap at a pinned version, never added to a `package.json`. Its
toolchain lives in `~/.bubblewrap/`: `config.json` names a Temurin JDK 17 (`jdk-temurin/`) and the Android SDK
(`android_sdk/`: the command-line tools in `cmdline-tools/latest/`, with `tools` linking there for Bubblewrap; platform 36
and build tools 36.1.0, licences accepted). Bubblewrap's own JDK download fetches JDK sources on Apple silicon, so both
are unpacked by hand; the command-line tools unpacked straight into the SDK's root hide every other package from Gradle. The upload key is outside the repository, `~/.config/skatgo-android/upload.keystore` (alias
`upload`) with its password in `keystore-password` beside it, both mode 600 and backed up by the human; losing them
means asking Google Play to reset the upload key.

After editing `android/twa-manifest.json` (raise `appVersionCode` for every upload), regenerate, then build:

```bash
cd android
npx -y @bubblewrap/cli@1.27.0 update --skipVersionUpgrade --manifest=./twa-manifest.json
BUBBLEWRAP_KEYSTORE_PASSWORD=$(cat ~/.config/skatgo-android/keystore-password) \
BUBBLEWRAP_KEY_PASSWORD=$(cat ~/.config/skatgo-android/keystore-password) \
  npx -y @bubblewrap/cli@1.27.0 build --skipPwaValidation
```

It writes `app-release-signed.apk` (installs on a phone directly) and `app-release-bundle.aab` (Google Play's upload),
both git-ignored. The app shows the site without an address bar only while `app/public/.well-known/assetlinks.json`
names its signing certificate's SHA-256: the upload key's now, and Google Play's app-signing key's once Play signs the
app (Play Console → App integrity). After a deploy, Google's view of the statement:

```bash
curl -s 'https://digitalassetlinks.googleapis.com/v1/statements:list?source.web.site=https://skatgo.com&relation=delegate_permission/common.handle_all_urls'
```

Uploading to Google Play, and anything in the Play Console, is the human's.

**Search consoles**

- Google domain property: `https://search.google.com/search-console?resource_id=sc-domain%3Askatgo.com`.
  Ownership uses the existing apex `google-site-verification` TXT.
- Bing site: `https://www.bing.com/webmasters?siteUrl=https://skatgo.com/`.
  Ownership uses DNS-only CNAME `ca6fc5fd7d1f41d62b788e61032110a4.skatgo.com` -> `verify.bing.com`
  (TTL 300). This is an independent verification record, not an application hostname.
- Sitemaps submitted to both: `https://skatgo.com/sitemap.xml` and the forum's,
  `https://skatgo.com/sitemap-forum.xml` (2026-11-12).
- IndexNow (SKATGO-188): the key is the one `<32 hex>.txt` file in `app/public/`, served at the site's
  root, its name and content the key — public by the protocol, not an account's API key.
  `node app/scripts/indexnow.mjs https://skatgo.com` sends both sitemaps' addresses to
  `api.indexnow.org`; the post-deploy block runs it. Any other origin is a dry run that lists them.
  Bing → IndexNow shows what arrived.
- Google: URL Inspection -> request indexing. Bing: URL Submission -> submit the changed entry
  URLs; Sitemap details -> confirm actual crawl status and URL count. Read existing entries before
  submitting; do not add alternate sitemap addresses or repeat requests to try to increase priority.
- User completes sign-in. Do not create API/OAuth keys or import unrelated properties as a shortcut.
  Verification records must not replace other DNS records or alter proxy status.

**Operations**

```bash
# status, logs, restart (ips-racknerd cap5)
RN=~/.claude/skills/ips-racknerd/scripts/rn
$RN status eu
$RN logs eu skatgo -n 200
$RN logs eu skatgo-multiplayer -n 200

# the database's backups: the daily job's runs, and what R2 holds
$RN job list eu skatgo-db
$RN db backup --help   # with db restore and db drill: ips-racknerd cap7

# take an unsuitable name off the boards (SKATGO-36, SKATGO-90) — only when the human names it, since a
# name already on a board is otherwise never changed (the human's red line). The entries and their scores
# stay; the player's current name goes too, so when the multiplayer service next starts the entries, and
# the player, are given a new random name. Every day and size; add `AND day = '<YYYY-MM-DD>'`
# to the first statement for one day.
$RN db psql eu skatgo-db -- -d skatgo \
  -c "UPDATE daily_entries SET nickname = NULL WHERE nickname = '<nickname>'; DELETE FROM daily_players WHERE nickname = '<nickname>'"

# re-deal named days (SKATGO-42): deletes those days' six-deal deals and every six-deal entry played on
# them, so the leader deals them anew; SKATGO-77's twelve-deal rows stay (SKATGO-119). Players' entries are lost for good: run it only for days the
# human named, and in production only with the human's explicit go-ahead.
# Without --yes it is a dry run printing, per tournament of each day, its computer label and entry
# counts. Reach the production database as below.
DATABASE_URL=… node multiplayer/scripts/redeal-days.mjs <YYYY-MM-DD>… [--yes]

# the League's daily pools (SKATGO-251), read-only: deals made per day (300 once complete; today's and tomorrow's are
# made ahead by the leader, about 35–40 s a deal, so a fresh deploy fills today's over about three hours)
$RN db psql eu skatgo-db -- -d skatgo \
  -c "SELECT day, count(*) FROM league_pool GROUP BY day ORDER BY day DESC LIMIT 3"

# query the production database (read or write): as above, or with the connection string the human keeps outside the
# repository (`SKATGO_DATABASE_URL`). It is open to the internet, TLS only, and protected by its password alone, as the
# human decided (SKATGO-119); do not close or narrow its access.

# domains and TLS (ips-racknerd cap4): checks the address, the certificate and that this server answers
$RN domain eu skatgo skatgo.com
$RN domain eu skatgo-multiplayer multiplayer.skatgo.com

# readiness of the public site (ips-golive cap1, read-only)
python3 ~/.claude/skills/ips-golive/scripts/readiness_audit.py https://skatgo.com
```

The one scheduled job is the database's daily backup, `skatgo-db/backup-full`.

## Guidance

**Start before verifying.** Confirm each required service responds before driving it. A startup
failure is a stop and a report, not an acceptance failure.

**Choose authoritative evidence.** A database query proves a row exists but not that the UI shows
it. A browser proves rendered behavior but may not prove a background write completed. Use both only
when the criterion spans both surfaces.

**Use headed browser verification for formal UI acceptance.** Fall back to headless only when no GUI
is available and record that limitation.

**Use stable locators.** Prefer role, label, placeholder, visible text, or a stable `data-testid`.
Locate the stable container first, then assert its contents.

**Treat dynamic output as dynamic.** Assert completion, placement, non-empty output, and shape rather
than exact generated wording. For streaming, wait for a completion signal or stable text; stale
content from a previous action cannot satisfy the check.

**Wait on conditions, not fixed sleeps.** For asynchronous behavior, poll or use web-first
assertions.

**Diagnose a failed check before changing it.** Decide whether the implementation failed or the
check targeted the wrong surface, then rerun the same check.

**Deploy from the merged revision.** A successful deploy command is not completion; the post-deploy
check is.

**The computers play on a timer.** In a whole game they bid and play after a short delay, so two
screenshots of the table taken "at the same moment" can show different states. Compare tables in the
same game state (for example, once it is the learner's turn), not after the same wait.

**Screenshots mid-animation differ.** Steps slide in and the progress bar animates; a pixel comparison
taken before they settle shows a few anti-aliasing differences that are not real.

**Show the human English.** Everything put before the human to look at — screenshots, preview links, cards,
the handoff's Check list — is the English page (`/…`, not `/de/…`; the `-en-` card), the human:
「让我审查任何东西，都是英文，我不看的德文」. German is checked by the acceptance scripts, not shown.

**Diagnose DNS from a public resolver.** This machine's resolver can cache an earlier NXDOMAIN for up
to half an hour; `dig +short <host> @8.8.8.8` and `curl --resolve` are the authorities.

**A rollback must not touch data.** The course web server is stateless. Multiplayer
snapshots are versioned: roll back code only when it can read the stored schema;
never erase or reset rooms to make an older revision start.

## Redlines

1. **Recording a criterion as passed when its check did not run** — forbidden outright.
2. **Mutating external or production data from an acceptance check** — forbidden outright.
3. **Creating or deleting cloud resources** — not without the human's explicit approval.
4. **Creating or first-deploying a production app or database for this project** — not without the
   human's explicit approval.
5. **Pointing a production domain at a new target** — not without the human's explicit approval.
   Includes any DNS or Redirect Rule change in the `skatgo.com` Cloudflare zone and any domain
   change on the server.
6. **Reporting a deploy as complete without running the post-deploy check** — forbidden outright.
7. **Proxying the `skatgo.com` apex through Cloudflare** — forbidden outright. It must stay
   DNS-only so the server owns the production certificate and the origin remains directly observable.

# Engineering

Human-authored architecture and development rules. This file defines how the product is built, how
code changes are made, and how they land. Section shape is fixed by `.intentfold/readme.md`.

The dependency inventory belongs to the lockfile; generated structure belongs to its generator.
Record here only decisions, boundaries, and commands that the repository cannot explain by itself.

## Contract

**Stack**

- **TanStack Start** (Vite, TypeScript, React 19): server-rendered shell, file-based routes. Every
  piece of course state lives in the browser, without database access from the course. The web app's
  server endpoints are answered in `app/src/server.ts` before the page router and pass requests on to
  `multiplayer/` (the assistant and its `/api/ask` are gone, SKATGO-130, the human: 「彻底删」):
  `/api/daily/*` (SKATGO-35), naming the player — the Clerk account, or else a device id from an
  httpOnly cookie, sent on only as its hash — `/api/free/*`, free play (SKATGO-40), `/api/league/*`, the League
  (SKATGO-204), and `/api/forum/*`, the forum (SKATGO-118), which also answers `/sitemap-forum.xml`.
- **Paraglide** (`@inlang/paraglide-js`) owns the two languages: messages in `app/messages/{en,de}.json`,
  translated addresses in `app/paraglide.options.ts`, compiled into `app/src/paraglide/` (generated).
- **PostHog** (`posthog-js`, SKATGO-25) counts page views and product events from the browser
  (`app/src/lib/analytics.ts`), only when `POSTHOG_PROJECT_KEY` is set and only on the published site. Since
  SKATGO-152 every visitor has a person; a signed-in account is identified by its Clerk id (`player` = `user:<id>`,
  with when it was made), which merges the browser's earlier events into it, and signing out resets PostHog. The
  browser sends to `/hx`, answered in `app/src/server.ts` before the language middleware by
  `lib/analytics-relay.ts`: static scripts to `eu-assets.i.posthog.com`, the rest to `eu.i.posthog.com`, the
  visitor's address as X-Forwarded-For and never the site's cookies. Events stay one per step — a game, a round, an
  exercise, a sign-in — never a bid or a card; no new service, table or server-side pipeline.
- **Accounts are Clerk's** (`@clerk/tanstack-react-start`, SKATGO-12): the users live at Clerk, not
  here. An account is deleted by its owner (SKATGO-185): `/api/account/delete` (`lib/account-handler.ts`, signed in,
  JSON only) has the game service forget it first — `/daily/forget` (`multiplayer/src/forget.ts`) deletes every row under
  the account and the `anon:` ids joined to it in one transaction (its avatar and picture and the mentions of it among
  them, SKATGO-232), and gives its forum posts and comments the author `gone`,
  which has no name and shows as a deleted player — then deletes the user at Clerk (404 counts as done); the answer sets a
  new device cookie. A local test account, which has no Clerk user, loses its cookie instead. Accounts are optional: the course and free play require none; opening a private
  table does (SKATGO-117), writing in the forum (SKATGO-118), and playing the daily tournament
  (SKATGO-123: `/api/daily/*` refuses a guest's opening of the deals and moves with 401; looking stays open).
- **StyleX, compiled through Astryx's build integration** (`astryxStylex()`), with Astryx's reset and
  theme CSS underneath. `ui.md` owns styling.
- **Nitro** produces the deployable server (`app/.output/server/index.mjs`).
- **Colyseus** owns the independent `multiplayer/` backend (SKATGO-20, human-approved
  2026-09-27). It reuses the pure Skat engine; PostgreSQL stores private snapshots,
  seat ownership and idempotent command receipts. Only public state and per-seat
  StateViews cross the socket. The course frontend remains independent.
- **The daily tournament runs in `multiplayer/`** (SKATGO-35), as plain HTTP routes under `/daily`
  behind the admission key, not as a room: one human against two deterministic computers needs no
  socket. A day has one tournament of six deals (`DAILY_DEALS` in `lib/skat/tournament.ts`); the
  twelve-deal one of SKATGO-77 is gone (SKATGO-119), its rows kept. Its PostgreSQL holds each day's deals
  (`daily_deals`) and each
  player's entry (`daily_entries`: the human's moves per deal, per-deal summaries, the total, and the
  name it stands on the leaderboard under — SKATGO-36, written when it finishes since SKATGO-90 and never
  changed after that day), both keyed by the day and the
  tournament's `size` — every query names 6 (`DAILY_DEALS`); the size-12 rows are SKATGO-77's, left as they are. A player's current name
  (`daily_players`, SKATGO-90) is what a newly finished entry is written with: the last name the player
  set before, or one given at the first finish under an advisory lock, so no two players are given the
  same; a sign-in carries a device's name to an account without one. The leader names entries finished
  before without a name when it starts. An account sets its name from the settings (`/daily/name`, read with `/daily/nick`; SKATGO-126), and every board shows
  each entry under its player's name now, the name written with the entry only when there is none. A route that is sent a size
  refuses it (400). The leaderboard is computed from those rows on request — each row with its account's face from
  `player_avatars` (SKATGO-236; none for a guest device or a persona, `faceOf` in `app/src/lib/forum.ts`) — ranked by the
  entry's Seeger-Fabian total (`daily_entries.total`, SKATGO-81), ties to the earlier finish, with the
  AI's total from the player's seat beside it, from the deals' stored `benchmark` (SKATGO-80). The
  XP board (SKATGO-172, replacing SKATGO-123's Elo) is computed the same way, on request, from those rows and
  `play_deals`: `POST /daily/xp` (`multiplayer/src/xp.ts`) sums every deal of every account from `XP_SINCE` (2026-11-02, the last weekly board continued; SKATGO-179: no weekly reset) on, by the tiers in
  `app/src/lib/skat/xp.ts` (held to its examples by `xp.test.ts`), counting the ids `player_aliases` names as one
  person as that person — rows written by hand, never ids in code — and answers every account with XP by name, with
  its win rate over the same deals as the record of play counts it (`recordOf`, SKATGO-178), the asker's row marked. The front page reads it on the server as nobody (`lib/xp-api.ts`, a minute's answer cached),
  the browser through `/api/daily/xp` as the signed-in player, and again every 15 s while the page is in view and at once
  when it comes back, so the board follows the deals without a reload (SKATGO-174); a hidden page does not ask. The front page's
  games (SKATGO-193) are read while the page is made, through the same `/api/daily/profile` handler with the page's own
  cookies (`lib/history-api.ts`) — the same player, guest device and claiming — and streamed into the page behind the rest
  of it, never awaited; the browser asks only for a page reached by a link on the site, or after signing in or out. The web
  service is its only client.
- **Synthetic players** (SKATGO-180) may support online participation and improve the experience of
  existing competitions and games, including assigned computer seats in private rooms. They are developed with the project-local
  `.agents/skills/skatgo-personas/SKILL.md`. `multiplayer/src/personas/` owns roster validation,
  deterministic activity plans, seat-only choice sampling and a serial leader runner. `persona_players`
  and `persona_jobs` hold separate `sim:` identities, stable names and reproducible activity snapshots
  with inputs, move logs, policy/model versions and game-derived results. Complete daily activities join
  daily board reads; all completed simulation deals join XP reads using the same `xpOf`. They never enter
  account/profile/alias/forum/referral tables or human analytics. Existing account identity validation stays
  unchanged. The runner starts disabled and follows the existing leadership epoch fence; runtime commands
  and enablement are specified in `multiplayer/README.md`. A registered simulated nickname may change
  only through a human-approved targeted revision that preserves identity and saved history; roster
  reloads never rename a registered player automatically. Human nicknames remain untouched.
  The initial implementation is batch board simulation; persistent presence and room actors are approved
  integration targets, not capabilities delivered by this Charter edit. Their controller owns session state,
  exclusive activity leases and due intents; the game/room backend remains authoritative for admission,
  seat ownership, legal moves and scores. Reuse bounded shared SkatZero inference, not one model or browser
  per character. Actor identities stay separate from signed human tickets, human presence and analytics;
  persona choices do not change the standard AI or takeover of disconnected human seats. Private-room
  host, friend takeover, human readiness and last-human closure rules remain intact. Beyond the League's empty seats
  (SKATGO-204, below) no arena or public matchmaking is introduced. The project skill owns the detailed behavioral and
  capacity design.
  Terms omit participant-composition claims rather than asserting presence, absence, possibility or
  human-only participation.
- **The League** (SKATGO-204) runs in `multiplayer/src/league.ts` under `/league` behind the admission key; the rules both
  sides share — tiers, fees per deal, a deal's points (`dealPoints`, SKATGO-216), promotion and relegation (`START_AT`, `PROMOTE_AT`, `RELEGATE_AT`, SKATGO-217, 1000 / 2000 / 0 since SKATGO-238, 1500 / 2000 / 0 from SKATGO-237, 1500 / 3000 / 0 from SKATGO-219), the day's coins and their cap (`CHECKIN_COINS`, `COINS_MAX`, 100 and 200 since SKATGO-240) —
  are `app/src/lib/skat/league.ts`, held to the tickets by `league.test.ts`. `league_players` holds an account's coins (the
  day's check-in: `checkin_day` by `dayOf`), tier and points (`scale` 6 since SKATGO-237's ×2/3 to the 2000 line, 5 from SKATGO-219's ×1.5 to the 3000 line, 4 from SKATGO-217's move to 1000, each change of scale run once by the migration);
  `league_matches` a sitting (its own id, its room, tier, who sat down where, when it ended) — both with `tiers`, the count the
  tier is an index into, 7 since SKATGO-252's Ruby, whose migration moved the rows on 6 at Diamond and Legend up one, once;
  live sittings' snapshots keep theirs, so deploy it with no Diamond or Legend sitting live; `league_deals` each finished
  deal's pool deal, moves and each seat's points. A sitting is a room of `room.ts` with `Snapshot.league`: made by the service, never by a browser
  — `/league/play` waits in the leader's memory up to `MATCH_WAIT_MS` for other accounts of the tier, then fills the seats
  with personas of that tier's band (`population(500)` weakest to strongest by their card-error rates, a band of equal size
  per tier; none
  already at a League table, none with a board activity due within 30 minutes, none under a name a person holds), takes the
  first deal's fees and stores room and sitting in one transaction, and hosts the room as a restored one. Its deals come from
  the day's pool (SKATGO-251, `multiplayer/src/league-pool.ts`): `league_pool` holds each Berlin day's `LEAGUE_POOL_DEALS`
  (300) deals — a cryptographic shuffle, a random dealer, every seat's plan as free play's pool keeps it (`poolPlan` in
  `free.ts`, shared with `scripts/make-free-pool.ts`) and the seat holding the strongest hand (`strongestSeat`) — filled by
  the leader for today and tomorrow (`prepareLeaguePools`, beside `prepareDays`: at start, then hourly, a deal at a time,
  each stored as made; about 35–40 s a deal in production). `leagueDealFor` draws a deal none of the table's people has
  been dealt (`league_seen`, which an account's deletion empties) from today's pool and, while today's is not complete,
  yesterday's; `chooseDeal` makes each person the one to hold the strongest hand with chance min(the tier's `strongest`, 1/people), and
  `turned` gives the stored deal to the table's dealer, hands and plans going round with it. None left: forming answers
  `not_ready`, and a sitting's next deal waits, still due, unpaid. A deal is named `league@<day>` and its number, in
  `league_deals` and the record's key; the review and free play's "again" read such a deal from `league_pool` (again
  carrying it in its sealed token, with no prepared odds before the skat), older ones from free play's pool. Persona seats bid on the
  pool's plan and play their cards with their own strength policy, keeping the tier's `errorsKept` of every part of its card
  error — rates, form, Null weakness (Legend none: SkatZero's cards) — and publish as players; nobody comes in by number.
  Each tier's two numbers, `strongest` and `errorsKept`, are one table, `multiplayer/src/league-tuning.ts` (SKATGO-252), the
  one place to retune them, on the server so they never reach a browser; `league-tuning.test.ts` and `league-pool.test.ts`
  hold the behaviour to it, its estimates in the main checkout's `.intentfold/tmp/league-sim/`.
  Each deal is scored in the transaction that ended it (`settleLeague`: each person's standing once, their points stored with
  the deal, whether they can sit on in `league.last`); the next deal is the sitting's own step (`leagueDeal`, when `nextDue`):
  a person who left (`leave`: dismissed at once, the seat waits the grace as for one away, then a computer plays the deal
  out, which counts), is away, moved tier or cannot pay is replaced by a persona and dismissed, the others pay; with nobody left — the computers play on with nobody online, and the step waits
  out the grace of whoever is away — the sitting ends, stops counting for `roomOf`, and expires ten minutes later. `/league/review` turns the asking account's seat to seat 0 (`viewSeat`, same deck) and answers free play's
  review, recording the deal in `play_deals` as `league:<pool>:<deal>:<seat>:<sitting>:<n>` — so it counts for XP and the
  record of play, not to be played again. The web's `lib/league-handler.ts` names the account and signs the room's join
  ticket; the frame checks in once per page load (`lib/checkin.ts`). Tested by `multiplayer/test/league.test.ts`.
- **A player's record of play** (SKATGO-128) is read on request by `POST /daily/profile` (`multiplayer/src/profile.ts`),
  an account's, or since SKATGO-182 a guest device's own (`anon:`, no aliases, no notes; the web answers a device that
  never played with none): every tournament deal of the player's
  entries with its day's `benchmark`, of either size (the size-12 rows SKATGO-77 left are deals against the same AI), and every row of `play_deals` (player, game — `free:<pool>:<deal>:<start>` —
  the day by the tournament's `dayOf`, when, the three seats' Seeger-Fabian scores in the player's game and in the AI's), the ids
  `player_aliases` names as one person counted as that person. `app/src/lib/skat/profile.ts` is the shape both
  sides share and the page's sums. Each deal carries its `key` (SKATGO-182): `play_deals.game`, or
  `daily:<day>:<size>:<deal>`. `/replay?deal=<key>` plays it again for its account: a free one through `POST /free/again`
  (the account's own recorded deal, a `replay` token), a tournament's through `/share/practice/new` with its `size` and
  `deal` (one of the six only for an account whose entry has it played; the practice token carries them).
- **A guest's games** (SKATGO-182): `app/src/lib/guest.ts` is the device id — the `skatgo_daily` httpOnly cookie, since
  SKATGO-182 for all of `/api`, as `anon:<sha256>` at the service — set by the daily handler and by `/api/free/review`.
  A free deal a guest finishes goes into `play_deals` under it. At sign-in (`/daily/claim`, asked by the web on `state`,
  `board`, `xp` and `profile`) today's entries move as before, and `player_aliases` gets the device as one of the
  account's ids — joined to the person the account already is; past boards keep their rows. The weeks' analyses (`profile_notes`, SKATGO-128) are gone since SKATGO-232: the
  migration drops the table; its rows are backed up in the main checkout's `.intentfold/tmp/SKATGO-232/`.
- **The deal of the day** (SKATGO-131) is the day's tournament of size 1 (`DEAL_OF_DAY`, `DAILY_SIZES` in
  `lib/skat/tournament.ts`): the same rows, routes and board, each request naming its `size` (6 when it names none);
  the XP board and the record of play read every size. `prepareDays` prepares it after the six: candidates dealt
  fresh (never one of the day's six), each worked out like a tournament deal, sorted by the AI's game into four kinds
  and one taken by `multiplayer/src/pick.ts` — never yesterday's kind, the contract rotating, the closest win first —
  in rounds of 8 up to 32 inside the preparation's hour; the pick's kind is stored with the deal. `/api/daily/*` lets a
  guest play size 1.
- **A shared deal of the day** (SKATGO-132) runs in `multiplayer/src/shares.ts` under `/share` behind the admission
  key: `dod_shares` (code, day, player, the table's scores, the declarer's seat) gives a finished deal its eight-letter code; a code reads back the
  day and scores, never the player; `card.ts` draws its card in SVG with the site's font (`multiplayer/assets/fonts`,
  OFL) and logo and turns it into a PNG with `@resvg/resvg-js` (exact version, approved in the ticket) — 1200×630,
  the link's preview and the picture on the result before it is sent (kept under 300 KB for WhatsApp; text is measured
  with resvg's own bounding box) — kept in memory per code. A past day's deal is played as practice from a sealed token (`free.ts` `seal`
  with its own key label), nothing stored; today's deal the same way only for a player whose deal of the day is finished
  (SKATGO-177), and a finished practice game's review (`/share/practice/review`, `reviewOf` as free play's) recorded
  nowhere. The web passes the share ops through `/api/daily/*` (`share`, `shared`, `practice-new`, `practice-act`,
  `practice-review`; the player named only for `share` and `practice-new`, by the web, never by the page), serves the card at
  `/api/card/<code>-<lang>.png`, and renders `/d/$code` (noindex; its `og:image` the card, read on the
  server by `lib/share-api.ts`) and `/d/$code/play`, the practice table.
- **The forum runs in `multiplayer/`** (SKATGO-118), as plain HTTP routes under `/forum` behind the admission
  key, its posts, comments and reports in multiplayer's PostgreSQL (`forum_posts`, `forum_comments`,
  `forum_reports`). The web's `/api/forum/*` names the viewer — the Clerk account or nobody — and whether the
  account is the official's: `FORUM_OFFICIALS`, a comma list of Clerk account ids in the web's environment. The
  rules both sides share — sections, limits, what may be indexed, the text's marks, the address — are
  `app/src/lib/forum.ts`. Only names leave the service: an author stands under their leaderboard name
  (`nameOf` in `src/daily.ts`), and whether something is the viewer's travels as `mine`. A player's picture travels
  as their `face` (SKATGO-232): null for the picture of their name, `{ seed }` for a look they drew, `{ image }` for the
  id of a picture they uploaded — never the account. `player_avatars` keeps one row a player (the seed, or the picture's
  bytes, type and id, a new random id with each upload, the old picture overwritten); the web serves a picture at
  `/api/forum/avatar/u/<id>` (immutable, a year), asking the service's `/forum/image`. The browser makes the picture
  (`lib/face-image.ts`: the middle square, 256×256 on white, WebP or else JPEG, ≤ 64 KB); the service takes only WebP or
  JPEG by their bytes (`imageTypeOf`) within that size. A post or comment's "@Name" — for each "@" the longest name an
  account holds (`mentionCandidates`), never the writer's own, at most ten players — is a row in `forum_mentions`
  (deleted with its post or comment, not shown while either is hidden). The account's own ops, signed in only: `me`
  (name, face, unread count, the latest twenty), `unread`, `seen`, `face` (`refresh` | `upload`). The header asks
  `unread` on each page but /profile (`lib/use-unread.ts`); /profile marks them seen. Nothing goes out of the site.
  What people write comes in the reader's language (SKATGO-124): list and post take the page's `lang`, and each text
  written in another carries `translated`. `multiplayer/src/translate.ts` keeps one table, `translations` (a text's
  sha256, the language, the language it was written in, the text in that language), for any text anywhere; what is
  missing is translated in the background, one at a time, by the site's model (`gpt-5.6-luna`, effort low, through
  the service's `LLM_BASE_URL` / `LLM_API_KEY`), a new post or comment as it is written, and everything the forum
  shows when the service starts (what is translated already costs a lookup); the announcement line's title too. A
  page never waits for the model, and without the keys nothing is translated.
- **The tournament's computers play their cards with SkatZero** (SKATGO-38): nine pinned ONNX models
  from github.com/Jimboom7/SkatZero `1fe5cab` (MIT), committed under `multiplayer/skatzero/` with a
  hash manifest and run by `onnxruntime-node` (exact version, human-approved 2026-10-02) — in
  `multiplayer/` only, never in `app/` or the browser. `multiplayer/src/skatzero/` is the port of
  SkatZero's feature encoder and of the measured decision procedure (one-step lookahead included).
  Since SKATGO-39 the bidding is SkatZero's too (`src/skatzero/bidding.ts`, a port of its `Bidder`
  with its eight `.npy` tables committed under `multiplayer/skatzero/bidding/`): the auction, pick-up
  or Hand, the discard and the game. Days dealt with it are `skatzero@1fe5cab`; SKATGO-38's hybrid
  days (`skatzero-play@1fe5cab+heuristic-bid`) keep the heuristics' bidding. The opponents' bids are
  never features, in bidding or card play. Since SKATGO-40 free play (`/play`) and lesson 11's game
  play the same SkatZero computers on the server, their bidding taken from a committed pool of deals
  (`multiplayer/skatzero/free-pool.json.gz`, label `skatzero@1fe5cab`). Rooms and hints keep the
  heuristics; the hints are the course's own table's and lesson 11's only — free play has its power-ups instead (SKATGO-177). Since SKATGO-79 SkatZero also reviews a finished deal (shown since SKATGO-145 as the one trick of the biggest difference): at each of the
  player's plays it values every legal card as it weighs its own choice (`Policy.ranked`), and
  `judgePlays` in `src/computers.ts` keeps the plays whose card fell below its best, furthest first
  (`DealReview.differs`). `/daily/review` and `/free/review` work it out on request and store no review;
  `/free/review` also has SkatZero play the deal in all three seats from the pool's plans and returns
  that game as the AI's (`DealReview.ai`, SKATGO-86), for free play and lesson 11 alike. When the web names the
  player with it (`/api/free/review` passes `user:<id>`, or since SKATGO-182 a guest's device `anon:<sha256>`, never a
  browser-sent player), the deal's Seeger-Fabian score and the AI's go into `play_deals`, once per game (SKATGO-128).
  No language model judges or explains play: the judgement is SkatZero's. Since SKATGO-142 the site's model voices it as
  Lina's and Noah's table talk at free play and the daily tournament: `POST /free/talk` (the game's token) and
  `POST /daily/talk` (the player, the tournament's size, the deal in progress), each with the kinds already said and the
  page's language, finds in the deal's own record the line to say now (`multiplayer/src/talk.ts`): the bidding
  just won, when it is worth a word — the player won it, bid above SkatZero's highest bid for the hand in the pool,
  passed below it, or the bid reached 30 (the tournament reads SkatZero's bid off the AI's own game of
  the deal from the player's seat: where it passed, or at least what it won at) — and then windows of the play (after a bidding line tricks 2–4 and 5–9, else
  1–2, 3–5 and 6–9): in each, the latest trick finished no more than a trick ago that is worth a word — 15 card points,
  the game decided by it, the player's card a slip (15 below SkatZero's best) or the strong one (the best by 10) — or the
  window's last; a deal claimed early gets one line on it. The speaker is fixed: the computer that won the bidding (or bid
  highest against the player), the one who took the trick (or lost most to the player). Before the game is chosen the
  model is told not to name one; tells the model only what is public — bids, the contract,
  played cards, card points taken — and answers one line by Lina or Noah, or nothing: no moment, no model, a
  6-second timeout, or 3,000 lines a day used up. The model call is `src/llm.ts`, shared with the forum's translations.
- Course libraries: `motion` (animation), `canvas-confetti`, `zustand` (progress, persisted to `localStorage`);
  `deep-chat-react` went with the assistant (SKATGO-130, approved in the ticket).

**Structure**

`app/` is a **standalone project** — its own `package.json`, lockfile and `node_modules`. The repo
root has only a private, dependency-free npm command dispatcher (SKATGO-45, human-approved
2026-10-04), not a workspace or runtime package; it also holds the `Dockerfile`, whose build context
is the repo root.
`multiplayer/` is another standalone npm project with its own lockfile and Dockerfile,
also built from the repository root. Neither project imports the other's runtime.

| Path | Owns |
|---|---|
| `app/src/lib/skat/` | the rules engine (ISkO): cards, trick-taking, game value, settlement, the whole-game state machine, and the computer players (`ai.ts`, which also writes every hint) |
| `app/src/lib/skat/lessons/` | the course: `content.ts` (lessons), `drills.ts` (randomised exercises whose answers the engine computes), `types.ts`; `concepts.ts`, each concept with the lesson that teaches it — `lessons.test.ts` holds every lesson's text to its own and earlier lessons' concepts (SKATGO-161); `auction.ts`, lesson 7's auction played out from three limits |
| `app/src/lib/skat/progress.ts` | learner progress in `localStorage` |
| `app/src/components/skat/` | every page and widget, and the product's own small UI kit (`ui.tsx`). One file per page: `entry-page.tsx` (the front page), `course-home.tsx`, `lesson-page.tsx` (around `lesson-player.tsx`), `rules-page.tsx`, `bidding-table-page.tsx`, `score-sheet-page.tsx`, `rules-summary-page.tsx`, `daily-page.tsx`, `free-play.tsx`, `legal-page.tsx` (privacy and terms; the footer is `legal-footer.tsx`, so every page does not carry their text), `forum-page.tsx` (the forum's list and a post, SKATGO-118), `about-page.tsx` (About SkatGo with the questions of `lib/faq.ts`, SKATGO-134), `compare-page.tsx` (the big Skat sites side by side, its facts in `lib/compare.ts`, SKATGO-228), `brand-page.tsx` (one page per big Skat brand, its words in `lib/brands.ts`, SKATGO-229), `not-found.tsx`; routes reach them only through `client-page.tsx`, which loads each page as its own chunk (SKATGO-107) |
| `app/src/start.ts` | Clerk's request middleware, which hands each page its session state |
| `app/src/skat-layout.tsx` | the frame around every page: the front page's header over every page but the tables (lessons included since SKATGO-47; the rail, tab bar and coloured band are gone), or the full-screen table; the legal footer. The header's pieces — links, language menu, card-colour settings, sign-in — are `components/skat/frame.tsx` |
| `app/src/routes/` | thin route files: `/` (the front page), `/course`, `/course/quick-start` ("Skat in 5 Minuten", SKATGO-89; its Paraglide pattern stands ahead of the lessons' so its address is never read as a slug), `/course/$slug` (a lesson), `/rules`, `/rules/bidding-table` (SKATGO-50), `/rules/score-sheet` and `/rules/printable` (the printables, SKATGO-53), `/daily` and `/daily/play`, `/play`, `/with-friends` and `/table/$id` (private tables, SKATGO-61), `/skat-tricks` (the exercises, SKATGO-103) and `/skat-tricks/$exercise` (one exercise, noindex; an open-card endgame's wears the table frame, `frame.tsx` `frameOf`, SKATGO-111), `/forum` and `/forum/$post` (SKATGO-118; a post's address is its number and its title, in each language of the site), `/profile` (a player's record of play, noindex, SKATGO-128), `/about` (About SkatGo, SKATGO-134), `/skat-sites-compared` (SKATGO-228), `/skat-sites-compared/{skat-palast,skatstube,euroskat,skat-online}` (a static route per brand, SKATGO-229), `/privacy`, `/terms`, `/delete-account` (deleting an account) and `/offline` (the service worker's page; both noindex, SKATGO-185); each language's address comes from the Paraglide patterns (German-first, SKATGO-44) |
| `app/src/theme/`, `app/src/styles/app.css` | styling — see `ui.md` |
| `app/brand/skatgo-logo.png` | the SkatGo logo's master image; every icon in `app/public/` (`favicon.ico`, `favicon-32.png`, `apple-touch-icon.png`, `icon-*.png`, `logo-96.png`, and `logo-mark.png`, the clear-ground logo that turns while a table loads) is cut from it by `.intentfold/tickets/SKATGO-93/icons.mjs`, about the centre of the three outer suits — regenerate them, never edit them |
| `app/brand/cards/`, `app/public/cards/` | the playing cards' pictures (SKATGO-66): the court figures of both decks, the German Daus and suit symbols, and the back, generated with Azure OpenAI `gpt-image-2` by `generate.sh` from `prompts/`, each call in `calls.txt` and each master's request beside it (`masters/*.png.json`); the masters are lossless WebP, pixel for pixel the model's PNGs, which stay out of git; `PROVENANCE.md` says how and that no commercial deck was copied. The served WebP files are cut from the masters by `app/scripts/make-card-images.mjs` — regenerate them, never edit them. |
| `app/src/lib/skat/tournament.ts` | the tournament's rules on the engine: the day's tournament's length (`DAILY_DEALS`), what seat 0 may see of a deal (`seatView`, also free play's), that view as a table, Seeger-Fabian, and a finished deal's review (`DealReview`, SKATGO-79) |
| `app/src/lib/skat/quickstart.ts`, `app/src/components/skat/quick-start-page.tsx` | Skat in 5 Minuten (SKATGO-89): the twelve rules per language as data, and the page, whose cards — points and orders — are drawn from `cards.ts` |
| `app/src/lib/skat/tricks/`, `app/src/components/skat/tricks-page.tsx`, `tricks-exercise-page.tsx` | the Skat-Tricks (SKATGO-82). Its articles are SkatGo's posts in the forum, data and not code (SKATGO-120); `lib/moved.ts` sends the first one's old address, `/skat-tricks/12-tricks`, and its deleted German post's to the English post (SKATGO-124, SKATGO-125). The exercises (SKATGO-103) in `tricks/exercises/`: the positions without words (`positions.ts`), whose exact answers are computed there from the engine and `solve.ts` (open-card search, and what the declarer is sure of without seeing the defenders' cards), the words per language (`text.{de,en}.ts`), held to the ticket by `exercises.test.ts`; SkatZero's answers are re-checked by `multiplayer/test/tricks-exercises.test.ts` (with `tricks-judge.ts`), which requires each to beat the next choice by 10 game points. The section's page lists them; one exercise's page asks it with the course's widgets (`exercises.tsx`, `once`). The open-card endgames (SKATGO-110) come first; every kind is shown (`SHOWN_TYPES` in `index.ts`; SKATGO-110 hid the others, SKATGO-119 showed them again): `open.ts` replays each stored deal through the rules (`tableOf`) and works out its whole play with `solve.ts`'s `openPoints` — at each of the learner's turns, the cards that still win and, after every card it may play, the others' best answers (`solveOpen`); `open-endgames.data.ts` stores the twenty with that play, written by `multiplayer/scripts/make-open-endgames.ts` (`--again` works the stored ones out again without dealing) and proven again by `exercises.test.ts`; the browser solves nothing. `components/skat/open-endgame.tsx` plays one on `GameTable` as an exercise, full-screen. The record (SKATGO-109): `ladder-progress.ts` keeps a guest's answers in localStorage and an account's through `/api/tricks/ladder/*` (`lib/tricks-handler.ts`) on `multiplayer`'s `ladder_answers`; `LADDER_FREE` (`ladder.ts`) puzzles need no account |
| `app/src/lib/skat/bidding/`, `app/src/components/skat/bidding-practice-page.tsx` | the bidding practice (SKATGO-149): `practice.ts` values each game from ten cards, answers by the rules of thumb (`routineOf`, `routineMisses`, SKATGO-159) and reads a question's stored contract and options (`solutionOf`, `valueOptions`); `practice.data.ts` is the questions, generated by `multiplayer/scripts/make-bidding-practice.ts` from free play's pool (each seat's SkatZero `maxBid`) and SkatZero's own game at that bid (`multiplayer/scripts/bidding-practice-games.ts`, run in parts side by side; `seatGames` in `src/skatzero/bidding.ts` — an analysis beside the port, not part of it; each question's share in `sure`, and since SKATGO-159 each game's chance to be made at every bid, `made`, stored per question as `odds`, `games` and `above`) — never edited by hand — and held to the pool and, for a sample, to SkatZero again by `multiplayer/test/bidding-practice.test.ts`. The browser runs no SkatZero; how far a browser has got is in localStorage. Since SKATGO-151 a question is two steps, the contract then the bid (`solutionOf`, `valueOptions`), run easy to hard (`difficultyOf`, the generator orders by it), with the cheat sheet's text in `cheat-sheet.{en,de}.ts`. The record (SKATGO-150; the contract and the bid since SKATGO-151; questions named `v2-deal-seat` since SKATGO-159, older rows deleted by `store.ts`'s migration and older browser keys by `record.ts` `forgetOld`): `practice.ts` `analysisOf` / `mistakesOf` over each question's first attempt; `bidding/record.ts` keeps a guest's free answers in localStorage and an account's through `/api/tricks/bidding/*` (`lib/tricks-handler.ts`) on `multiplayer`'s `src/bidding.ts` and `bidding_answers`, merging the guest's at sign-in as the ladder does |
| `app/src/lib/skat/nickname.ts` | what may stand on the public leaderboard as a nickname (SKATGO-36), and the names a player is given (SKATGO-90): the agreed word list and `pickName`, which takes the first free name in an order fixed by the player's id, a number only once every name without one is taken |
| `app/src/components/skat/profile-page.tsx`, `app/src/lib/skat/profile.ts`; `multiplayer/src/profile.ts` | a player's record of play (SKATGO-128): the page, the shared shape and sums, the recording and the reading; tested by `multiplayer/test/profile.test.ts` and `app/src/lib/profile-handler.test.ts` |
| `app/src/lib/daily-handler.ts`, `app/src/lib/session.ts` | the web's `/api/daily/*` proxy, and the Clerk session lookup the server routes share |
| `app/src/lib/league-handler.ts`, `league-api.ts`, `checkin.ts`, `app/src/lib/skat/league.ts`, `app/src/components/skat/league-page.tsx`, `league.tsx`, `league-tiers.tsx`; `multiplayer/src/league.ts` | the League (SKATGO-204): `/api/league/*`, the browser's calls, the day's check-in, the shared rules, the page, its table and the round's result (`useSeat` of `table-room.tsx`), the tiers; the service's routes, matching, scoring and reviews |
| `app/src/lib/room-handler.ts`, `room-ticket.ts`, `room-code.ts`, `room-client.ts`, `app/src/components/skat/table-room.tsx`; `multiplayer/src/room.ts`, `model.ts`, `referral.ts`, `tables.ts` | private rooms (SKATGO-61, rooms since SKATGO-163): `/api/room/ticket`, `/api/room/mine` and `/api/room/referral`, the signed admission ticket, the room's number, the browser's room client, the friends page's cards and the room's page; the room, its seats (`claimSeat`, `freeSeat`) and the service's `/rooms` routes (an account's room, a number's status, referrals); one table at a time kept by the new table (SKATGO-235): `tables.ts` registers each live table, and opening, entering, the League's Play and a League table formed call `leaveOtherTables`, each old table taking the account out through its own queue as its Leave does (`store.roomsOf`: a League seat left holds nobody) — nothing answers `already_in_room` any more; tested by `rooms.test.ts` and `league.test.ts` |
| `app/src/lib/forum.ts`, `forum-handler.ts`, `forum-api.ts`, `app/src/components/skat/forum-page.tsx`, `forum-ui.tsx`, `forum-body.tsx`, `forum-announcement.tsx`; `multiplayer/src/forum.ts` | the forum (SKATGO-118): the shared rules (sections — two since SKATGO-234, `news` the forum's own page, `talk` the players' (SKATGO-231's `guides` gone, the migration making any an announcement); the orders `FORUM_SORTS`, newest or most commented; `DAILY_LIMITS`, `postIndexable`, `slugOf`, the text's marks in `parseBody`), a list's search over a post's title and text as written and in the reader's language (the translations' sha256 keys), the web's `/api/forum/*` and `/sitemap-forum.xml`, the loaders' reads (`createIsomorphicFn`: on the server straight to the forum as the request's viewer, in the browser through `/api/forum`; the announcement cached a minute on the server), the pages and their few pieces of their own (`forum-ui.tsx`: avatar, commenters, small icon button; ui.md), the avatars — DiceBear's Avataaars of a post's title or a player's name, with the options of E on SKATGO-231's comparison sheet (`MATURE` in `forum-handler.ts`, SKATGO-233), drawn by the web at `/api/forum/avatar/<style>/<text>.svg` (`avatarPath`; the style `AVATAR_STYLE` in the address, raised with each change of style, as a browser keeps an avatar for a year) from `@dicebear/core` and `@dicebear/avataaars` (exact versions, approved in SKATGO-231), never by dicebear.com, a year in the browser's cache; the first try, `@multiavatar/multiavatar` (also approved there), is kept for now at `/api/forum/multiavatar/<text>.svg` and shown nowhere — and the service's routes; the migration moves SKATGO-186's `articles` to `talk`; tested by `lib/forum.test.ts` and `multiplayer/test/forum.test.ts` |
| `app/src/lib/test-account.ts` | local test accounts for acceptance (SKATGO-117), read only by `session.ts` and the root route |
| `app/src/components/skat/profile-me.tsx`, `app/src/lib/face-image.ts`, `app/src/lib/use-unread.ts` | an account's avatar and its forum mentions (SKATGO-232): the top of /profile (new look, upload, the mentions list, marking them seen), the browser's picture making, and the header's count; the service side is in the forum's row |
| `app/src/lib/skat/lessons/advanced.ts`, `advanced.{en,de}.ts`, `advanced.test.ts`; `app/src/routes/advanced-course.index.tsx`, `advanced-course.$slug.tsx`; `app/src/components/skat/advanced-course-page.tsx`, `lesson-page.tsx` `AdvancedLessonPage`, `lesson-player.tsx` (`advanced`) | the advanced course (SKATGO-234): its lessons in the course's lesson format and player, ids from 101 so the course's count never meets them, each language's slug, question title and description; `/advanced-course` (DE `/de/fortgeschrittenenkurs`, `paraglide.options.ts`) and its lessons in the sitemap; every answer proven by `advanced.test.ts` with the rules engine (`settle`) and the solver (`sureOf`) |
| `app/src/lib/account-handler.ts`, `app/src/components/skat/delete-account-page.tsx`; `multiplayer/src/forget.ts` | deleting an account (SKATGO-185): the web's `/api/account/delete`, the page, and the service's `/daily/forget`; tested by `multiplayer/test/forget.test.ts` |
| `app/public/friends/`, `app/src/lib/friends.ts` | About SkatGo's recommended sites (SKATGO-198): each site's own picture, cut square to 80×80 WebP from that site's own files (32karten's header jack on its banner blue, the "P" of pagat's banner wordmark on its cream, DSkV's suit icon, The Checker Maven's header checker), and their names, addresses and one-line notes |
| `app/public/sw.js`, `app/src/lib/service-worker.ts`, `app/src/components/skat/offline-page.tsx` | the service worker (SKATGO-185), its registration, and the offline page it keeps |
| `app/src/lib/web-manifest.ts`, `app/public/.well-known/assetlinks.json`, `android/` | SkatGo as an app (SKATGO-185): the web app manifest, answered by `server.ts`; the Digital Asset Links statement naming the Android app; the Android app itself |
| `app/src/components/skat/rules-page.tsx`, `bidding-table-page.tsx`, `app/src/lib/skat/rules/` | the rules reference and its text, with anchored sub-headings for topics looked up by name (`#grand`, `#null-ouvert`, `#ramsch`), the bidding table (SKATGO-50), and the printable short version (`rules-summary-page.tsx`, text in `rules/summary.{de,en}.ts`, SKATGO-53). Every number on these pages — card points, base and Null values, the bid ladder, the multiplier limits — is rendered from `value.ts` and `cards.ts` |
| `app/public/cards/backs/`, `app/src/lib/skat/backs.ts` | the card backs to choose from in the settings (SKATGO-102) besides the earlier `app/public/cards/back.webp`: four in its style, generated by `app/brand/cards/generate.sh` (kind `back2`, masters `back-*.webp`), cut to 500×700 with the logo in the middle by `.intentfold/tickets/SKATGO-102/make-backs.mjs` — regenerate them, never edit them |
| `app/public/sounds/`, `app/src/lib/skat/sounds.ts` | the table's card sounds (SKATGO-101): a riffle when a deal is dealt, a card set down for each card played, a soft slide when a trick is gathered in — the lightest of six sets the human tried — played through Web Audio and on by default, with a switch in the settings ("Töne"). The files are Kenney's Casino Audio (CC0, its licence beside them), trimmed and levelled to MP3 by `.intentfold/tickets/SKATGO-101/make-sounds.sh` — regenerate them, never edit them |
| `app/src/components/skat/score-sheet-page.tsx`, `print-links.tsx`, `app/src/lib/printables.ts`, `app/public/downloads/` | the printables (SKATGO-53): the score sheet (its Seeger-Fabian bonuses are `SEEGER_FABIAN` in `tournament.ts`); the download button and the links to the printables; which PDF belongs to which page; the committed PDFs, made by `app/scripts/make-printables.mjs` (Tools). Each PDF is served with a canonical Link header naming its page, set in `app/vite.config.ts` from `lib/printables.ts` and `lib/origin.ts` |
| `app/src/components/skat/daily-page.tsx`, `daily-table.tsx`, `daily-comparison.tsx` | `/daily` with the tournament's button, result, board and table; `/daily/play` is its full-screen page. `daily-comparison.tsx` holds `ScoreSheet`, `VsAiTable` (one collapsible row per finished deal with the player's and the computer's score, opening to the deal's review, and the tournament's score sheet — SKATGO-42, SKATGO-48, SKATGO-79, SKATGO-81) and a deal's review against the AI (`VsAiReview`: the bidding and the trick of the biggest difference, SKATGO-145), which every result against the AI uses too |
| `app/src/lib/free-handler.ts`, `app/src/lib/free-api.ts`, `app/src/components/skat/server-table.tsx` | free play on the server (SKATGO-40): the web's `/api/free/*` proxy (`new`, `act`, `resume`, `review`) and its per-address limits, the browser's calls and the game carried across a change of language (SKATGO-79), and the table free play and lesson 11 use (`GameTable` with a `server` source; hints for lesson 11 only; free play's power-ups, SKATGO-177); free play's round of six deals — its progress, its finished deals with the AI's, the next deal's dealer asked of `/free/new`, and its result (SKATGO-88) |
| `multiplayer/` | room transport, admission, persistence, recovery, backend verification and deployment; `src/daily.ts` the daily tournament; `src/free.ts` free play; `src/computers.ts` the SkatZero computer turns both share; `scripts/make-free-pool.ts` the one-off generator of free play's pool; `src/challenge.ts` hard hands (SKATGO-248) — its pool `skatzero/challenge-pool.json`, made by `scripts/make-challenge-pool.ts` (find, `--write`, `--check`; the found deals in the git-ignored `skatzero/challenge-found.jsonl`), checked as it loads, the game's rules in `app/src/lib/skat/challenge.ts`; each kind's progress (SKATGO-249) the table `challenge_passes`, written at the review for the account the web names and behind `/challenge-record/*`, a guest's in the browser (`app/src/lib/skat/challenge-progress.ts`) |

**Key decisions**

- **The rules engine is the only judge.** Exercises are generated from random cards and judged by
  `lib/skat`; there are no hand-typed answer keys, so an exercise cannot teach something the game at
  the end contradicts. Hand-written exercises are checked against the engine by
  `lessons/lessons.test.ts`.
- **Public titles, explanations and navigation render on the server** through
  `components/skat/client-page.tsx`. Random exercises, game tables and personal tournament state are
  browser-only, behind `client-part.tsx`; progress is applied after mount. A crawler must not need
  hydration to read an indexable page. The SSR bundle import check protects against the historical
  Nitro/rolldown undefined-binding failure (PARROT-42), not a prohibition on static page content.
- **German-first public addresses** (SKATGO-44): one German root, a permanent redirect from
  the old German homepage, and independent English pages. The root itself sends a visitor whose saved
  or browser language is not German to `/en` (`lib/locale.ts` `rootLocale`, answered in `server.ts`
  before the middleware; SKATGO-113); a request that names no language gets the German root. Paraglide patterns own translated
  addresses; canonical, page-specific hreflang, internal links and sitemap agree with them.
  `lib/indexability.ts` owns exclusion of personal execution pages; those routes declare noindex. A forum post
  (SKATGO-118, `DATA_PAGES`) comes from the forum's database, in whatever language its author wrote, at an address
  in each language of the site (the page's own words translated); it is indexable only when `postIndexable` says
  so, and the indexable ones are in `/sitemap-forum.xml` (announced in `robots.txt`), with the same alternates as
  the pages in `/sitemap.xml`, which is built from the source alone.
- **The tournament's cards and scores are the server's** (SKATGO-35). The browser receives only seat
  0's view of the current deal (`seatView`): its own hand, what has been played, the skat only once it
  may know it, an Ouvert declarer's hand. A deal is stored as its deck and dealer plus the human's
  moves and replayed through the engine; the score is what that replay settles, never a number the
  browser sends.
- **A computer is asked once per move, and the answer is kept** (SKATGO-38). Days dealt with SkatZero
  store every move of a deal — the human's and the computers' — and replay them as recorded; a
  computer decides only when it is its turn and never again for that move. A computer decides from
  what its seat may see (`viewOf`), and every move it proposes passes the engine. If it cannot decide,
  the request fails and nothing is stored: no other player stands in for it. Days dealt before keep
  `computer = heuristic` and replay as they always did.
- **A day's computer bidding is worked out when the day is dealt, not when it is played**
  (SKATGO-39). One computer's bidding simulates all 231 possible skats (≈ 1 s per computer per deal
  locally), so the leader deals today's and tomorrow's tournaments ahead, each on its own (`prepareDays`:
  at start, then hourly; one preparation at a time, abandoned after an hour — SKATGO-77),
  computing in slices that yield to the event loop, and stores each computer's highest bid and its
  pick-up/Hand tables inside the deal (`daily_deals.deals`). Requests never deal: a day not yet
  prepared answers `503 day_preparing`. Only today's day is ever played or reviewed by a route; the
  leaderboard reads today's or one of the six days before (`BOARD_DAYS`, SKATGO-80). The skats are tried in
  an order fixed by day, deal and seat; the stored result is what
  play uses, on every platform.
- **The computer's result of each deal is worked out when the day is dealt** (SKATGO-42). SkatZero
  plays the deal in all three seats: the player's seat gets its own bidding, prepared like the
  computers' (its skats tried in the deal's fixed order for seat 0), and the other two play from the
  same plans they use against the player. The summary — contract, declarer, score — and every move are
  stored with the deal (`benchmark`). A deal the computers cannot finish fails its tournament's preparation.
  A route returns a deal's result only once the player has finished that deal, shown as "AI" in the
  player's seat. The one exception is the leaderboard (SKATGO-80, the human): it shows everyone the AI's
  total over the tournament, today's too — the total only, never a deal. Days dealt before have none.
- **A private room's way in names the account** (SKATGO-117; SKATGO-163). `/api/room/ticket` signs a ticket only for a
  signed-in account and names it (`user:<id>`): `open` a new room, whose number (six digits, the room's id and the
  table's primary key) is drawn by the service; `join` the room with this number, after asking the service
  (`/rooms/<number>`) whether the account may come in — wrong numbers are counted per account, ten a minute. A human seat is
  the account's (snapshot schema 3): coming back is joining again, from any device; the browser stores nothing. A room
  waits with nothing dealt (`deals` 0) — an empty seat is one with no account and no computer — until the host starts
  it (`computer`, `start`). Once it plays, the computers move one move a beat, free play's 850 ms (`AI_DELAY_MS`), and the page puts each change
  to the game on the table a beat after the one before, as free play shows its steps; the seat's own move counts as on
  its way until the state carrying it arrives, not its receipt (SKATGO-164). `next` asks for the next deal (`nextBy`), dealt once
  every person online has asked; leaving, being taken out or dropping asks again (`dealIfReady`). Every scored deal goes
  into `history` (summary and who sat where) for the statistics (SKATGO-165). A newcomer's seat waits for the next deal (`joinsAt`), the computer finishing the one being played; with nobody online
  the computers do not play. The tables of before (schema 2, seats held by browser tokens) are deleted at start.
  Tickets are issued only while the multiplayer service answers `/readyz`. Where an old and a new
  process overlap at a deploy, the health check that stops the old one must be `/healthz`: the new process becomes ready
  only after the old one hands over the rooms, so a readiness check there would deadlock. The browser keeps trying to come
  back for two minutes (a seat still open elsewhere for 20 s), the table on screen under a
  reconnecting line — and never hangs on a connection that neither opens nor closes, as a phone woken from its lock
  leaves (SKATGO-238, the human: 「手机锁屏，再打开，就会显示在连接中，其实就时卡死了……不要卡死」): an entry not done in 12 s is
  tried again, the SDK's own reconnection has 8 s before the seat is entered afresh, and on coming back to the page a seat
  still reconnecting is entered afresh at once and one that looks connected must answer a ping in 3 s (`useSeat`). A move is stale only if the game changed after its revision (`played`), not
  when someone drops or returns; a room admits six connections for three seats so a reconnection
  reservation never locks it. A newcomer who signed up to come into a room is recorded in `account_referrals`
  (multiplayer's PostgreSQL) through `/api/room/referral`, only for an account made within the hour, its seat in the
  room the proof, first room only.
- **Local test accounts** (SKATGO-117): acceptance acts as a signed-in learner without Clerk, whose
  sign-in an automated check may not perform. `lib/test-account.ts` signs a request in as
  `test_<name>` from the cookie `skatgo_test_account=<name>.<created ms>` only when the server's
  environment has `SKATGO_TEST_ACCOUNTS=1` **and** the request's own host is `localhost` or
  `127.0.0.1`; `session.ts` asks it first, and the root route hands it to the page
  (`use-account.ts`). `room-handler.test.ts` proves both guards. Production's environment never
  carries the variable (operations.md).
- **A finished deal's summary carries its whole result** (SKATGO-48). `DealSummary.detail`
  (`lib/skat/tournament.ts`, `detailOf`) holds the game value, both sides' card points, and whether
  it was overbid, Schneider or Schwarz; it is written when the deal ends, for the player's deals and
  the computer's alike, and read as stored. There is no replay to fill it in for older records: the
  human ruled out compatibility code, and production's earlier days were deleted and re-dealt.
- **Free play's power-ups** (SKATGO-177) are worked out where they cost least. The win chances are SkatZero's
  `seatGames(...).made` for the player's seat of every pool deal — about a second of CPU a hand, so never on request — made
  once by `multiplayer/scripts/make-free-odds.ts` into `multiplayer/skatzero/free-odds.json.gz` (per deal, C S H D G: whole
  percent per `BIDS` entry), its manifest entry `freeOdds` naming the pool's SHA-256 it belongs to; `loadPool` checks it like the
  pool, so a changed pool stops the service until its odds are made again. `POST /free/odds` (the game's token) returns the
  deal's row and records nothing; once the player has picked up, it answers instead the chances with their twelve cards,
  worked out on the spot (`pickupChances` in `skatzero/bidding.ts`: one score per game, the skat found, the two put away,
  the two the page names as picked (`discard`, two of the twelve), or else each game's best two — the same values and tables as `seatGames`' `made`). The card counter is the
  browser's, from the seat's view (`components/skat/power-ups.tsx`); the AI's put-away is never asked for or shown (the
  human: 「不留看ai的扣法」).
- **A free-play game is a deal from a committed pool, and its state travels with the page**
  (SKATGO-40).
  - The pool holds 1,000 deals (seed `skatgo-free-pool/1`). For every seat (since SKATGO-61) it stores
    the highest bid and the pick-up/Hand choice at every SkatZero bid value.
  - It is generated once by `scripts/make-free-pool.ts` and committed with its size, SHA-256 and
    count in the manifest. Readiness waits for it; an altered pool stops the service at start.
    Running the generator with a larger count extends the pool; earlier deals stay identical.
  - The server keeps nothing per game but the finished deal's two scores in `play_deals`, an account's (SKATGO-128,
    below) or a guest device's (SKATGO-182). The game is an AES-256-GCM token (key derived by HKDF from
    the admission key, label `skatgo-free/1`, 24 h lifetime) holding the deal's index, the pool
    version, the start time and every move, the computers' included.
  - Replay runs the engine only; a computer is asked only for new moves. The game needs no cookie; a guest's review
    sets the device's (SKATGO-182). The
    browser keeps the token and the round's finished deals in `localStorage` (`skatgo.free.v1`,
    SKATGO-96), so a reload or a later visit takes the game up through `/free/resume`; when the round
    is over it is forgotten, and a token past its day starts a new round.
  - A round of six deals (SKATGO-88) is the page's: `/free/new` takes the dealer of the round's next
    deal and draws a pool deal with that dealer (`poolDealIndex` in `src/free.ts`, which private tables
    use too); the first deal's dealer is drawn at random.
  - A change of language reloads the page, so the token goes with it in the URL fragment
    (`#game=…`, with the round's finished deals as `&round=…` since SKATGO-88; never sent to a server),
    leaves the address at once, and `/free/resume` takes the game up from it (SKATGO-79).
  - The pool is in the public repository, so its decks are readable. This is accepted because free
    play is unranked.
- **Split from Parrottoon on 2026-09-21**, as byte copies of its course code, theme and styles. The
  two codebases are **not synchronised**: a change in either does not reach the other.
- **Two build details are load-bearing and commented where they live**: the CSS layer order in
  `app/src/styles/app.css`, and the lightningcss targets in `app/vite.config.ts` that keep
  `light-dark()` native.
- **SkatGo for Android is the site in a Trusted Web Activity** (SKATGO-185): `android/` is the shell Bubblewrap generates
  from `android/twa-manifest.json` — package `com.skatgo.app`, starting at `https://skatgo.com/?src=android` — with no
  copy of the product; Chrome on the phone shows the site full-screen once `/.well-known/assetlinks.json` names the app's
  signing certificate. The shell depends on `androidbrowserhelper` (human-approved in SKATGO-185). Whatever the site does,
  the app does; the shell is rebuilt only for its own settings and Google Play's yearly Android target.
- **The service worker** (SKATGO-185, `app/public/sw.js`, hand-written) answers only two things: a page the network
  cannot bring becomes the kept offline page of its language (`/en/offline`, `/de/offline`, a redirect naming the page
  asked for, so the router hydrates the page it renders), and the site's pictures, sounds and fonts come from the device
  and are refreshed behind. It never touches `/api`, `/hx`, other origins or pages that load. It is registered on a
  production build as `/sw.js?v=<build id>` (`VITE_BUILD_ID`, defined in `vite.config.ts`), so each build keeps its own
  offline pages; the offline page is bundled with `client-page.tsx` rather than lazily, since no chunk can be fetched when
  it shows.
- **The web app manifest** is `lib/web-manifest.ts`, answered at `/site.webmanifest`: `standalone`, its colours
  `constants.ts`'s `themeColor`, as the `theme-color` meta takes it.

## Tools

**Multiplayer development entry**

[Multiplayer backend guide](../../multiplayer/README.md) is the primary integration
reference. It covers local startup and environment
variables, SDK room creation/joining/recovery, public and private state, commands
and receipts, disconnect/AI takeover, persistence, verification, and
release/rollback. Start there when integrating or extending multiplayer; ticket
handoffs record delivery evidence, not the current usage contract.

**Mechanical defence**

Run once before the handoff. Each part catches a different class of defect:

```bash
npm --prefix app run typecheck && npm --prefix app run build && npm --prefix app run test && \
  node app/scripts/check-client-bundle.mjs && node app/scripts/check-design-tokens.mjs && \
  test "$(git grep -nE 'className=|style=\{\{|#[0-9a-fA-F]{6}' -- app/src ':(exclude)app/src/theme/**' | wc -l | tr -d ' ')" = 0 && \
  node -e "import('$PWD/app/.output/server/_ssr/ssr.mjs').catch((e) => { console.error('server bundle does not link:', e.message); process.exit(1) })" && \
  npm run check:seo -- --built && npm run test:seo
```

- **`typecheck`** — Vite compiles without typechecking; a prop or token that does not exist builds and
  ships silently otherwise.
- **`build`** — StyleX compiles at build time, so a bad style fails here.
- **`test`** — the rules engine, including 300 whole games between three computer players, and every
  lesson's exercises against the engine.
- **`check-client-bundle.mjs`** — a server-only reference (`Buffer.from`, `process.env`) that reached a
  browser chunk and would kill hydration.
- **`check-design-tokens.mjs`** — `ui.md`'s token check: a colour, size, weight, duration, breakpoint
  or other design value written in product code instead of named from a registry under
  `app/src/theme/` (SKATGO-19). It parses the source with `@babel/parser` (a devDependency for this
  check alone) and fails on finding no files, so it cannot pass vacuously.
- **the git grep** — `ui.md`'s literal check over tracked product source, excluding only the theme
  registries. No hit is correct: even the `theme-color` meta takes its colour from
  `app/src/theme/constants.ts`. Using `git grep` keeps ignored Paraglide-generated documentation out
  of the result.
- **the import** — links the built server's SSR chunk. It is what catches the 500-everywhere build
  described under Key decisions; it was made to go red against the defective PARROT-42 build before
  it was written here.
- **`check:seo -- --built`** — inspects the current checkout's production build from the preceding
  `build`, in an owned loopback preview with JavaScript disabled. No existing listener is reused.
  `test:seo` proves representative HTTP-response regressions fail and process ownership is respected.
  Every indexable page needs 200 characters of visible SSR text and two contextual links, except the game pages
  `/daily` and `/with-friends` (SKATGO-134, the human: 「我要求干净，去掉垃圾文字」, choosing to change the check) and the
  front page, free play's search entry (SKATGO-135, its subtitle removed: 「这个副标题删了」): a line beyond their H1 and no
  links of their own. Its negative controls keep both limits failing where they apply.

**Search surface**

From the repository root or `app/`, inspect current code without starting a server manually:

```bash
npm run check:seo
```

Playwright is pinned in app devDependencies. Install Chromium as Operations Tools says.
`HEADED=1` opens Chromium visibly. The default builds current code, starts only its own production
server, waits for readiness, checks it, and cleans up on completion/failure/interruption. It uses the
recorded ticket/main web port or a free port in the configured web block, never an existing listener.
`--built` is only for callers that just built this checkout, such as the defence above.

```bash
npm run check:seo -- <origin>
```

Explicit-origin mode is read-only and does not build, start, stop or deploy that server. It still
compares against the current source inventory, so production acceptance requires Operations' exact
release-identity guard first. Routes, sitemap registry, lesson guides, indexability and language
patterns derive coverage without a second hand-written page list. The checker verifies visible
SSR content, reciprocal alternates, self-canonical URLs, Googlebot/Bingbot robots, unique metadata,
JSON-LD, assets, internal links, the root's language rule (SKATGO-113), proxy-safe redirects, noindex personal pages and
404s, and every post in `/sitemap-forum.xml` (SKATGO-118; where the forum does not answer, off the published site,
it says so and checks the rest). A file a page links to, such as a printable's PDF, must instead name a sitemap page as its
canonical in a Link header (SKATGO-53). Empty or incomplete derivation fails. `npm run test:seo`
exercises actual broken HTTP responses, not only validator objects. See
[SEO check usage](../../app/scripts/README.md).

Passing proves the rendered contract, not actual indexing, Google-selected canonical, rankings,
traffic, console configuration or DNS ownership; the command never submits indexing requests.

Multiplayer defence (requires an isolated local PostgreSQL; see Operations Tools):

```bash
npm --prefix multiplayer run check
```

It includes `test/skatzero.test.ts`: the committed models match `multiplayer/skatzero/manifest.json`,
an altered model is refused, and the encoder, values and choices equal SkatZero's Python driver on
the committed fixture (`test/fixtures/skatzero-parity.json`, produced by that driver).

**Generated, never hand-edited**

- `app/src/routeTree.gen.ts` — TanStack Start writes it from `app/src/routes/` on build or dev.
- `app/src/paraglide/` — Paraglide compiles it from `app/messages/` on build, dev and typecheck; it is never committed (it ignores itself).
- `app/src/theme/parrottoon.{css,js,d.ts}` — rebuilt from `app/src/theme/parrottoonTheme.ts`; the
  command is in `ui.md`.
- `app/public/og/*.png` — the link-preview pictures, one per page and language, drawn from each page's
  h1: `node .intentfold/tickets/SKATGO-50/og.mjs <running origin> <page path>…` (Playwright from app's
  devDependencies). Redraw a page's picture when its h1 changes.
- `app/public/compare/*-{de,en}.webp` — SkatGo's own screens on the comparison page (SKATGO-228), taken from a local
  build with web and multiplayer running by `node app/scripts/make-compare-shots.mjs http://localhost:<web-port>` (Playwright
  from app's devDependencies, `cwebp`; it refuses any non-local origin). Retake them when those screens change.
- `app/public/compare/brands/*.webp` — each brand's public start page as we took it (SKATGO-230): `cloak-fetch --screenshot`
  of the page, its top cut and scaled to 960 wide with `ffmpeg`, and `cwebp -q 78`; the cuts leave out anything about money
  play. Retake them, never edit them; a brand page's caption names the site and the month.
- `app/public/quick-start-table-{de,en}.webp` — the table on "Skat in 5 Minuten" (SKATGO-89), caught in a
  real free game by `node .intentfold/tickets/SKATGO-89/table-shot.mjs <running origin>` (web and
  multiplayer running, Playwright from app's devDependencies, `cwebp`). Redraw it when the table's look
  changes.
- `app/public/downloads/*.pdf` — the printables (SKATGO-53), printed from their pages. Rerun after the
  printables' text, the rules engine's numbers or the print styles change, and commit the PDFs:

```bash
npm --prefix app run build
(cd app && set -a && . ./.env && set +a && PORT=<port> node .output/server/index.mjs) &
node app/scripts/make-printables.mjs http://127.0.0.1:<port>
```

- `app/public/cards/*.webp` — the playing cards' served pictures (SKATGO-66), cut from
  `app/brand/cards/masters/` by `node app/scripts/make-card-images.mjs` (needs `cwebp`). Rerun after a
  master changes.
- `app/public/forum-images/<lang>/*.svg` — the pictures of SkatGo's forum posts (SKATGO-129), drawn per language from
  the owner's own record by `node .intentfold/tickets/SKATGO-129/charts.mjs` (its header says how to export the rows it reads).
- `android/` but `twa-manifest.json` — the Android shell (SKATGO-185), generated by Bubblewrap from `twa-manifest.json`;
  operations.md's Tools say how. Edit `twa-manifest.json` and regenerate, never the project's files.
- `app/src/components/skat/card-glyphs.ts` — the cards' corner-index outlines, extracted from Bebas Neue
  (OFL, `github.com/google/fonts` `ofl/bebasneue`) by `python3 app/scripts/extract-card-glyphs.py
  <BebasNeue-Regular.ttf> > app/src/components/skat/card-glyphs.ts` (needs fontTools, not an app
  dependency).

**Dependencies**

npm, with `app/package-lock.json` as the source of truth: `npm --prefix app install`.

**Landing changes**

Through a **pull request** to `main`, squash-merged. There is no CI; the mechanical defence is run
locally before the handoff.

```bash
gh pr list --head <branch> --state all
gh pr create --base main --head <branch> --title "<title>" --body "<body>"
gh pr checks <number>
gh pr merge <number> --squash
```

The ticket branch is deleted at close, not by the merge command: `--delete-branch` fails from a
linked worktree after the merge has already landed.

## Guidance

**No gratuitous dependencies.** If the existing stack can meet the requirement, do not add, remove,
or change a library. A dependency change is admissible only when the stack genuinely cannot meet the
requirement and the ticket records the human's decision.

**Reuse before inventing.** Existing helpers, config paths, schemas, components, and sources of truth
come first. A second way to do something that already has a way is a defect.

**Respect ownership boundaries.** Put behavior in the module that owns it. Do not reach through a
public interface into another module's private implementation for convenience.

**No fake progress.** No TEMP markers, degradation branches, or mocks standing in for a failed
external dependency. A failed premise is a stop and a report.

**Surgical changes.** Touch what the ticket needs. Do not reformat unrelated files or fold adjacent
cleanup into the same change.

**Uncertainty surfaces.** Ask rather than invent a fallback, compatibility layer, data meaning, or
cross-module contract.

**Complexity hotspots**

- **`app/src/lib/skat/value.ts` and `game.ts` are the rules.** A change there changes what every
  exercise and every hint says. Change the rule, then let the tests say which exercises moved; never
  adjust an exercise to agree with a rule that is wrong.
- **`app/src/lib/skat/ai.ts` is both the opponents and the hint.** Making a computer player stronger
  also changes what the learner is told to do and why; the reason strings are part of the teaching.
- **Course randomness runs in the browser only.** Drills use `Math.random`; rendering one on the
  server would hand the browser a different question from the one it hydrates. Multiplayer deals are
  server-owned and cryptographically shuffled, and free play's deal is drawn from the server's pool
  (SKATGO-40); none of them is SSR content.
- **A tournament deal in progress is replayed from its moves** (SKATGO-35). On a `heuristic` day,
  changing `ai.ts` or `game.ts` changes how an unfinished deal of that day replays; on a recorded day
  (SKATGO-38) only `game.ts` matters, since the computers' moves are stored. Finished deals keep the
  summary and score written when they ended.
- **`multiplayer/src/skatzero/encode.ts` must stay equal to SkatZero's Python encoder**, quirks
  included: the models were trained on exactly those features. A change there is checked against the
  Python driver, not against intuition.
- **Progress lives in `localStorage` under one versioned key** (`progress.ts`). Changing its shape
  without a new key or a migration silently loses every learner's progress.

## Redlines

1. **Committing credentials, tokens, connection strings, or hidden account data** — forbidden
   outright, including source, fixtures, ticket artifacts, and commits.
2. **Discarding or reverting a change already present in a dirty worktree** — forbidden outright.
3. **Adding, removing, or changing a dependency** — not without the human's explicit approval and a
   ticket carrying that decision.
4. **A route file under `app/src/routes/` importing a course page other than through
   `~/components/skat/client-page`** — forbidden outright. Detectable from the
   imports of the route files. It is the shape that produced the 500-everywhere build.
5. **Hand-editing `app/src/routeTree.gen.ts` or `app/src/theme/parrottoon.{css,js,d.ts}`** — forbidden
   outright. They are generated.
6. **A server-only reference in a browser chunk** — forbidden outright. Detectable by
   `app/scripts/check-client-bundle.mjs`.
7. **Weakening a check to make it pass** — forbidden outright: deleting an
   assertion, loosening the grep, or skipping a test. The check failing is the check working.

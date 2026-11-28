# SKATGO-252 handoff

## What changed

- **Seven tiers** — `app/src/lib/skat/league.ts`: `TIERS` gains `ruby` between `platinum` and `diamond`; `FEES` 4, 4, 5, 5,
  6, 6, 6. Pages follow the list: `league-tiers.tsx` (Ruby's names), messages EN/DE (`league_tier_ruby` Ruby / Rubin,
  `league_name_ruby` Ruby League / Rubin-Liga; "six" → "seven" in the League's search description, the tiers bullet and
  the comparison page's two lines, `lib/compare.ts` and `compare_more_3`).
- **One tuning table** — `multiplayer/src/league-tuning.ts` (new): per tier `strongest` (50, 47, 44, 41, 39, 37, 30 %) and
  `errorsKept` (100, 85, 70, 55, 40, 25, 0 %), keyed by tier name so a missing tier fails typecheck; `tuningOf(tier)`.
  `STRONGEST_SHARE` (league-pool.ts) and `TIER_ERRORS` (league.ts) are gone.
- **Dealing** — `chooseDeal(…, strongest, random)` takes the tier's share; `leagueDealFor(c, people, dealer, tier, now)`
  passes it; both callers in `league.ts` (forming a table, each next deal) pass the sitting's tier.
- **Persona strength** — `leaguePolicy` scales every part of a persona's card error by `errorsKept`: its error rates, its
  day's form and its Null weakness (before, form and Null weakness stayed whole, so Legend personas were not quite
  SkatZero). Seven persona bands by weakness come from `bandOf` on its own.
- **Migration** — `store.ts`: `tiers` on `league_players` and `league_matches` (6 for existing rows); rows on 6 at Diamond
  (4) or Legend (5) move up one, then all count in 7, new rows too; the tier CHECK is 0–6. Once only.
- **Art** — `app/public/league/v2/ruby.webp` (480×384) and `badge/ruby.webp` (96×96): Diamond's gem in ruby red, light and
  dark of its facets kept, on a deep wine ground (rgb 74, 23, 43), sparkles white. Made by the ticket's `tmp/ruby.mjs` from
  the shipped Diamond pictures with SKATGO-213's `art.mjs`.
- **Tests** — app `league.test.ts` (seven tiers, fees, Ruby's lines); multiplayer `league-tuning.test.ts` (new: every tier in
  the table; Legend personas play SkatZero's card every time, Bronze personas exactly their own play), `league-pool.test.ts`
  (share per tier for one, two and three people, 8000 draws a case), `league.test.ts` (the migration, run twice).
- **Charter** — product.md League paragraph (seven tiers, Ruby, fees, persona errors by tier, strongest-hand share by tier,
  the migration moving nobody); ui.md (carousel, Ruby's picture and badge, fees); engineering.md League entry (`tiers`
  column, bands, the tuning table). The personas skill's `references/rooms.md` points at the table.

## AC results

1. **Seven tiers on /league** — PASS. `tmp/ac.mts`, headed Chromium on the ticket build (web 55252, multiplayer 56252),
   EN and DE, 1280×820 and 375×812, a Ruby test account: the carousel's order bronze…legend with ruby fifth; Ruby's picture
   loads (480 px), fee 6, name Ruby / Rubin, "You" on it; the League card "Ruby League" / "Rubin-Liga"; the tiers bullet
   "Seven tiers" / "Sieben Ligen"; the board's Ruby row with `badge/ruby.webp` loaded, ranked Legend, Diamond, Ruby,
   Platinum…; the home page's XP board shows the ruby badge.
2. **Existing players keep tier and points** — PASS. `league.test.ts`: six accounts and six sittings on `tiers` 6 at 0–5;
   after the migration 0–3 unchanged, 4 → 5, 5 → 6, points and coins equal, all `tiers` 7; a second run changes nothing.
3. **Strongest-hand share per tier** — PASS. `league-pool.test.ts`, 8000 draws a case: one person within ±4 points of each
   tier's share; two and three people each within ±4 of min(share, 1/people), at most 4 apart. Over ten other seeds the
   worst deviation was 2.7 points.
4. **Persona errors per tier** — PASS. `league-tuning.test.ts`: ten of the weakest personas × 50 seeds × 4 views — at Legend
   every card is SkatZero's; in Bronze each choice equals the persona's own unscaled policy, and each errs at least once.
5. **Ruby's lines** — PASS. App `league.test.ts`: Platinum 1950 + 86 → Ruby 1000; Ruby 1950 + 86 → Diamond 1000; Ruby 40 −
   43 → Platinum 1000; Diamond 40 − 43 → Ruby 1000.
6. **Retuning is one number** — PASS. Diamond's `strongest` set to 0.45 in a scratch run: 8000 draws gave Diamond 43.8 %, every
   other tier as before (Bronze 49.5, Silver 47.6, Gold 43.8, Platinum 39.8, Ruby 39.5, Legend 30.3); restored to 0.37:
   Diamond 35.5 %. The file is back as committed.

Mechanical defence: app typecheck, build, test, client bundle, design tokens, git grep, SSR link, `check:seo -- --built`,
`test:seo` — pass. `npm --prefix multiplayer run check` — typecheck, build, 83 tests; the one failure on the first run (the
share test at 2000 draws: Ruby with two people 40.3 % and 36.3 %, 4.05 apart) was sampling noise across seven tiers' cases;
at 8000 draws it passes, rerun on its own.

## Deviations

- The tuning table is server-side (`multiplayer/src/league-tuning.ts`), not in the shared `app/src/lib/skat/league.ts` the
  Proposed solution named: there the two numbers would ship in every browser's League chunk, and nothing a player sees may
  speak of the dealing (SKATGO-251). It is still the one place to change them.
- Persona form and Null weakness now scale with `errorsKept` too (not in the plan): without it Legend's 0 % still left the
  personas a few errors, and AC4 could not hold.
- AC3 samples through `chooseDeal` with the table's share rather than through `leagueDealFor` 2000 times; `leagueDealFor`
  passes `tuningOf(tier).strongest`, and its own tests deal with a tier.

## Environment

- Ports: web 55252, multiplayer 56252, database 57252 (`skatgo-multiplayer-db-57252` on Colima `skatgo`).
- No env key added, changed or removed. The worktree's own `app/.env` MULTIPLAYER_URL and `multiplayer/.env` DATABASE_URL
  point at the ticket ports locally; not to be synced back.

## Residual

- A live League sitting's snapshot keeps its tier number: deploy multiplayer when no Diamond or Legend sitting is live (one
  Diamond player today), or that player is stood up at the next deal and sits down again — nothing lost.
- The per-tier numbers are estimates from SkatZero playing the seat (bidding all SkatZero's); after a week or two of real
  play, retune `league-tuning.ts` from the climb speeds observed.

## Check

1. http://localhost:55252/en/league — Ruby's card between Platinum and Diamond in the "Tiers" row: the diamond's gem in ruby
   red on a deep wine card, white sparkles. The reviewer's one doubt: the wine is darker and duller than the teal, blue and
   purple beside it.
2. Same page, desktop, as a Ruby player — the row cannot scroll Ruby all the way to the left edge (three cards from Ruby to
   Legend are narrower than the row), so a sliver of Platinum shows at the left, as Diamond's and Legend's rows already did.
   Left as it is.
3. Same page, "League ranking" — Ruby's badge, the small red gem, beside Diamond's blue one.

## Decided for you

- The two numbers live in one server-side table, not in the rules the browser loads.
- Ruby's picture is Diamond's gem recoloured — one shape for two tiers, as Bronze, Silver and Gold share the medal.
- The tier pictures stay in `league/v2`: Ruby's are new files, so no device has an old copy.
- Persona form and Null weakness scale with the kept errors, so Legend is exactly the AI.
- Existing rows move by a once-only migration; live sittings are left alone and the deploy waits for no Diamond/Legend table.
- Ruby costs 6 coins; persona bands become seven; only the four "six tiers" lines changed.

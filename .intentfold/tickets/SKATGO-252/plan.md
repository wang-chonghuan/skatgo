# SKATGO-252 plan

## What the code says that the ticket does not

- The tier list (`TIERS`, `FEES`, `LEGEND`) lives in `app/src/lib/skat/league.ts`, shared with the pages; the strongest-hand
  share (`STRONGEST_SHARE = 1/2`) is in `multiplayer/src/league-pool.ts`, the persona error factor (`TIER_ERRORS`) in
  `multiplayer/src/league.ts`. Personas are cut into `TIERS.length` equal bands by weakness (`bandOf`), so a seventh
  tier gives seven bands by itself.
- A tier is stored as an index in three places: `league_players.tier` (CHECK 0–5), `league_matches.tier`, and a live
  sitting's snapshot (`snapshot.league.tier`). Inserting Ruby at index 4 moves Diamond 4→5 and Legend 5→6. The XP board's
  badges read `league_players.tier`; personas have no row there (Bronze), unchanged.
- `chooseDeal` takes no tier today; `leagueDealFor` is called when a table forms and for each next deal, both knowing
  the sitting's tier.
- The tier art: each card a 480×384 flat WebP (an emblem top right with sparkles on one ground colour), each badge 96×96;
  SKATGO-212/213 cut the emblems off the cards and recoloured them (`.intentfold/tmp/SKATGO-213/art.mjs`). The three
  medals share one drawing in three metals — the human's own choice (「金银铜都要铜牌的那个样式，就是颜色变了」).
- Copy naming "six" tiers: `league_meta_description`, `league_about_tiers`, `compare_more_3` (EN/DE) and the comparison
  page's matrix cell (`lib/compare.ts`).

## Route

1. **One tuning table, server-side** — `multiplayer/src/league-tuning.ts`: per tier, by name (`Record<Tier, …>`, so a
   missing tier fails typecheck), `strongest` (share of deals a person alone holds the strongest hand) and `errorsKept`
   (share of a persona's own card errors kept). Departure from the Proposed solution (one table in the shared
   `app/src/lib/skat/league.ts`): the two numbers would then ship in every browser's League chunk, and the human wants no
   word about the dealing anywhere a player can see; the server-side table is still the one place to retune.
   `TIER_ERRORS` and `STRONGEST_SHARE` go.
2. **Seven tiers** — `TIERS` gains `ruby` between `platinum` and `diamond`; `FEES` 4, 4, 5, 5, 6, 6, 6.
3. **Dealing** — `chooseDeal(rows, people, dealer, random, share)`; `leagueDealFor(c, people, dealer, tier, now)` passes
   `min(strongest[tier], 1/people)`.
4. **Persona strength** — `leaguePolicy` scales errors by `errorsKept[tier]`.
5. **Migration** (`store.ts`, once, the `scale` pattern): a `tiers` column on `league_players` and `league_matches`
   (default 6 for existing rows); rows on 6 with tier ≥ 4 move up one, then all to 7; CHECK 0–6. Live sittings' snapshots
   are not rewritten: deploy when no Diamond/Legend sitting is live (checked at deploy; one such player today).
6. **Copy** — `league_tier_ruby` / `league_name_ruby` (Ruby, Ruby League / Rubin, Rubin-Liga); "six" → "seven" in the
   four places above. No other words.
7. **Art** — `app/public/league/v2/ruby.webp` and `badge/ruby.webp`: the diamond card's emblem recoloured ruby red (its
   facets' light and dark kept), on a deep wine ground, sparkles as drawn; the badge from the same emblem. New files, so
   the service worker's kept copies are not an issue and `v2` stays.
8. **Tests** — app `league.test.ts` (seven tiers, fees); multiplayer `league-pool.test.ts` (share per tier sampled from
   the table, two and three people capped), a tuning test (every tier, numbers in range, Legend errors 0), persona
   policy at errorsKept 0 equals SkatZero's choices.
9. **Charter** — product.md League paragraph; ui.md tiers and fees; engineering.md League entry; operations.md nothing.

Estimates behind the numbers: this session's SkatZero runs in the main checkout's `.intentfold/tmp/league-sim/`.

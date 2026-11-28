# SKATGO-252 acceptance checks

1. **Seven tiers on /league** — Playwright, headed, ticket build on 55252 with the ticket's multiplayer on 56252, EN and
   DE, 1280×820 and 375×812: `[data-testid=league-tier]` in order bronze, silver, gold, platinum, ruby, diamond, legend;
   ruby's picture loads (naturalWidth > 0), its fee reads 6 coins, its name Ruby / Rubin; the "what is the League" bullet
   says seven. A board row of a Ruby account shows the ruby badge.
2. **Existing players keep tier and points** — the ticket database seeded with the production rows' shape (accounts in
   every old tier, on `tiers` 6) before the new service starts; after start: old 0–3 unchanged, old 4 → 5 (Diamond), old
   5 → 6 (Legend), points equal; `league_matches` likewise; a second start changes nothing.
3. **Strongest-hand share per tier** — `league-pool.test.ts`: per tier, 2000 draws through `leagueDealFor` for one
   person within ±4 points of 50/47/44/41/39/37/30 %; two and three people each ≤ the tier's value + 4 and ≤ 1/people + 4.
4. **Persona errors per tier** — unit test: for a persona with a strength policy, `errorsKept` 0 (Legend) chooses SkatZero's
   card on every sampled view; Bronze keeps the persona's own error rates (the policy is built with them unscaled).
5. **Ruby's lines** — `league.test.ts`: Platinum at 2000 → Ruby at 1000; Ruby at 2000 → Diamond; Ruby at 0 → Platinum;
   Diamond at 0 → Ruby.
6. **Retuning is one number** — change one tier's `strongest` in `league-tuning.ts` in a scratch run, the per-tier sample
   for that tier follows, the others unchanged; restored afterwards (not committed).

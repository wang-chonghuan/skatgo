# SKATGO-253 rework

## Round 1 — c573a89

**Ask:** 「endgame都放到2号卡片，不要单独拆开，还是题目grid的形式。然后最后一张卡片，也加个颜色。」

**Changed:**
- The three open-card endgames asked as questions (`endspiel-1…3`) left the Quiz's "Play" group and joined card 2's grid
  as puzzles 21–23: one grid of 23, "0 of 23 solved", one record — the browser's and the ladder service's (`ladder.ts`
  `STEPS`), numbered 21–23 on their own pages, a guest locked from the third as in the rest of the grid; `#endspiel` (the
  12 tricks post's link) opens card 2. The Skat Quiz holds the other 33 in its five groups.
- The Skat Quiz card in the course's `tileOrange`, its words white, as cards 1 (navy) and 2 (green) wear theirs.
- Charter product.md and ui.md follow.

**Rechecked:** `tmp/ac.mts` in full (EN/DE, 1280 and 375): four cards; the Quiz orange, 33, five groups, old addresses; card
2's grid 23 with the three last and counting 23; `#endspiel` opens card 2; the other six kinds' anchors land on their kind;
"back" lands. An account's answer to `endspiel-1` is recorded and read back by the ladder service. App defence (377
tests, SEO) and multiplayer check (83 tests) pass.

**Net against the handoff:** the Quiz is 33 exercises, not 36; card 2 is 23; the Quiz is orange, not white.

## Data, at the same ask — not in the branch

「联盟里那个gruner应该当前位于红宝场。改。」 Production `league_players`: Grüner Wolf from Diamond (5) to Ruby (4), points 1468
and coins 0 kept; no League table of his was live.

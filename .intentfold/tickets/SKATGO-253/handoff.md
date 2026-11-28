# SKATGO-253 handoff

## What changed

- **Kinds** — `app/src/lib/skat/tricks/exercises/index.ts`: `QUIZ_GROUPS`, the twelve kinds of three in five groups by a
  deal's stages — bidding (Bid or pass?, Which game?), the skat (Putting away), play (Leading as declarer, Can I still lose?,
  Leading as a defender, Following and smearing, Endgames with open cards), counting (Counting, Probabilities), Null
  (Cracking a Null ouvert, How safe is the Null?) — and `QUIZ_TYPES` in that order, with `isQuizType`; `SHOWN_TYPES` is the
  open-card endgames, Lock in the win, then those twelve, and the shown exercises follow that order, so an exercise's "next"
  walks the Quiz as it stands on the page.
- **Page** — `tricks-page.tsx`: the bidding practice, the open-card endgames and Lock in the win as before (cards 1–3); then
  one white card, number 4, "Skat Quiz" / "Skat-Quiz", its line and "36 puzzles" (on a phone too); opened, five groups, each
  its name on a quiet band, then its exercises at their old addresses, each under its kind's title in place of "Puzzle n". A
  kind's name in the address opens the Quiz and stops at that kind's first exercise under the header (the forum's 12 tricks
  links, an exercise's "back"); `#quiz` opens it. The exercise lines are one small `Tasks` component now (the list's ladder
  marks were never reached outside the endgames' levels and are gone).
- **Copy** — the groups' names (`tricks_quiz_bidding` … `tricks_quiz_null`: Bidding, The skat, Play, Counting, Null / Reizen,
  Skat, Spielen, Mitzählen, Null), `tricks_quiz_title`, `tricks_quiz_blurb` (EN: "Short questions on every part of a deal: bidding, the skat,
  play, counting and Null." DE: "Kurze Fragen zu jedem Teil eines Spiels: Reizen, Skat, Spielen, Mitzählen und Null.").
- **Test** — `exercises.test.ts`: every kind still shown; the Quiz's twelve, three each, in five groups, in the page's
  order; "next" from a Quiz kind's third exercise to the next kind's first.
- **Charter** — product.md Skat-Tricks paragraph; ui.md Skat-Tricks page.

## AC results

`tmp/ac.mts`, headed Chromium on the ticket build (web 55253), EN and DE, 1280×820 and 375×812 — all pass:

1. **One Skat Quiz card** — PASS. Cards in order bidding, offenes-endspiel, sieg-sichern, quiz; the Quiz's head "4 Skat Quiz
   … 36 puzzles" / "4 Skat-Quiz … 36 Aufgaben", on the phone too; two kind cards left.
2. **All 36 inside, grouped** — PASS. Five groups, Bidding · The skat · Play · Counting · Null (Reizen · Skat · Spielen ·
   Mitzählen · Null); 36 links in the kinds' order at `/skat-tricks/<kind>-1…3`; `druecken-1` opened from the Quiz shows
   that exercise.
3. **Old anchors** — PASS. The forum post's eight links (reizen twice, druecken, endspiel, verlierbar, mitzaehlen,
   anspielen, schmieren), each on a fresh page: the Quiz open, that kind's first exercise at 64 px, under the header; the
   exercise's "back" the same.
4. **Search** — PASS. The server HTML (no JavaScript) of `/en/skat-tricks` and `/de/skat-tricks` holds all 36 of the
   Quiz's exercise links and names the Quiz.

Mechanical defence: typecheck, build, test (377), client bundle, design tokens, git grep, SSR link, `check:seo -- --built`
(68 pages), `test:seo` — pass. No multiplayer code changed.

## Deviations

- First built as twelve groups (a kind each); the look through the human's eyes before handoff found that still the
  fragmentation the request wanted gone, and the Request's own grouping (叫牌、扣牌、打牌、记牌、Null) replaced it: five groups,
  each line naming its kind instead of "Puzzle 1–3". AC rerun on the result.

## Environment

- Port: web 55253 (no multiplayer or database needed for this page).
- No env key added, changed or removed.

## Residual

- None.

## Check

1. http://localhost:55253/en/skat-tricks — the fourth card, "Skat Quiz", opened: five groups, each line's small kind name
   over its title. Under "Play", three lines read "Endgames with open cards", the same name as card 2 (both stood on this
   page before as well).
2. http://localhost:55253/en/skat-tricks#druecken — an old link from the 12 tricks post: the Quiz opens at "Putting away",
   its group's "The skat" just above, out of view.

## Decided for you

- Five groups by a deal's stages, as in the Request; endgames under Play.
- Each line names its kind instead of a number; an old anchor lands on its kind's first line; "next" follows the page.
- The Quiz shows its count on a phone (the AC asks it); Lock in the win still hides its count there, as before.
- A plain white card, number 4, one new line of copy; not coloured like the bidding practice and the endgames.
- The endgames kind's lines keep its title, "Endgames with open cards", though card 2 has the same name.

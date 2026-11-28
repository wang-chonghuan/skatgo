# SKATGO-253 plan

## What the code says that the ticket does not

- `/skat-tricks` (`tricks-page.tsx`) renders the bidding practice, then every kind in `SHOWN_TYPES` (= `EXERCISE_TYPES`) as a
  numbered `<details>` card: the open-card endgames (20, levels), Lock in the win (30), then the twelve kinds of three. A
  kind's `<li>` has the kind as its id; a hash naming a kind opens that card on load.
- The exercise page's "back" link goes to `/skat-tricks#<kind>`; its "next" (`nextExercise`) walks the shown exercises in
  `EXERCISE_TYPES` order — the next of its kind, then the first of the next kind.
- Exercise pages number within their kind ("Puzzle 2"), as the page's list does.
- The forum's 12-tricks post links 7 kinds by hash, 8 links: druecken, endspiel, reizen, anspielen, schmieren, mitzaehlen,
  verlierbar.
- A closed `<details>` keeps its content in the server HTML (SKATGO-103's search entry).

## Route

1. `lib/skat/tricks/exercises/index.ts`: `QUIZ_TYPES` — the twelve kinds of three in a deal's order (bidding: Bid or pass?,
   Which game?; the skat: Putting away; declarer: Leading as declarer, Can I still lose?; defence: Leading as a defender,
   Following and smearing; counting: Counting, Probabilities; Endgames; Null: Cracking a Null ouvert, How safe is the Null?).
   `SHOWN_TYPES` = the endgames, Lock in the win, then `QUIZ_TYPES`; `shown` ordered by it, so "next" walks the Quiz in
   the order it is shown.
2. `tricks-page.tsx`: the two big kinds as now; then one card "Skat Quiz" (number 4, `<li id="quiz">`), its count 36, its
   one line; opened, twelve groups, each headed by its kind's own title, its `<li id={kind}>` an anchor, its three
   exercises numbered 1–3 as now. A hash naming a quiz kind opens the Quiz and scrolls to that group under the header;
   `#quiz` opens it at the top. Open state keyed by card, not kind.
3. Messages EN/DE: `tricks_quiz_title` (Skat Quiz / Skat-Quiz), `tricks_quiz_blurb` (one line).
4. Test: `exercises.test.ts` — every kind shown, `QUIZ_TYPES` the twelve of three, page order.
5. Charter: product.md Skat-Tricks paragraph; ui.md Skat-Tricks page.

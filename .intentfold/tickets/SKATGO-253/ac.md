# SKATGO-253 acceptance checks

Headed Playwright on the ticket build (web 55253), EN and DE, 1280×820 and 375×812, `tmp/ac.mts`.

1. **One Skat Quiz card** — `/skat-tricks`: the cards in order bidding practice, open-card endgames, Lock in the win, Skat
   Quiz (Skat-Quiz), four in all; the Quiz says 36; no other card holds three exercises.
2. **All 36 inside, grouped** — opening the Quiz shows twelve group headings (the kinds' titles) and 36 exercise links, three
   under each; every link's address is `/skat-tricks/<kind>-<n>` as before; one opened from it shows that exercise.
3. **Old anchors** — each of the forum post's seven hashes (`/skat-tricks#druecken` …): the Quiz is open and that group's
   heading is in view under the header; also an exercise page's "back" link lands on its group.
4. **Search** — the server HTML of `/skat-tricks` (no JavaScript) holds all 36 exercise titles; the app's mechanical
   defence (with `check:seo -- --built`) passes.

# UI Requirements

Binding on every UI change. **UI work follows this file strictly** — the agent does not invent
alternatives to what is written here. Section shape is fixed by `.intentfold/readme.md`.

> Seeded 2026-09-21 by intentfold cap1 from the repository, and accepted by the human as written.
> The design system below was extracted from the running code on 2026-09-27 (SKATGO-18) as the
> binding reference for large-scale development (「当前的风格就可以」), and turned into tokens the same
> day (SKATGO-19, 「把一切都token化」): every design value now lives in a registry under
> `app/src/theme/`, and product code names it. The lobby design (SKATGO-26) replaced that look; this
> file was brought up to date with the code on 2026-10-05 (SKATGO-47, the human: 「都在这个工单里一起
> 改掉」).

## Contract

**Styling stack — Astryx + StyleX**

Every style is a StyleX rule in the file that owns the element, compiled at build time through
Astryx's build integration. Astryx supplies the reset, the theme's prose defaults and the CSS layer
order underneath. There is no utility-CSS framework and no hand-written component CSS.

**Where components live**

`app/src/components/skat/`. The product has **its own small kit** in `ui.tsx` and renders on native
elements styled with StyleX; it uses no Astryx components. The Astryx theme's mode and the palette follow the same
day or night (below). A new widget reuses the kit first.

One third-party component draws its own markup and styles, approved by the human: **Clerk**'s sign-in window and
account menu (SKATGO-12); deep-chat went with the assistant (SKATGO-130).
What the product controls is what it hands it — tokens only, in `lib/clerk-appearance.ts` — and the
shell around it, which is the kit. Clerk's windows stay in English; the human
chose not to add its translation package. Icons are **lucide-react** outline icons at the sizes in
`icon` (`constants.ts`): the header's menu and settings controls, the table's side panel and
edge tabs, an exercise's controls, the comparison's open/close chevrons, and the
download button. Suits are the text glyphs ♣ ♠ ♥ ♦, never icons.

**Token registries — the only place a design value is written**

Product code outside `app/src/theme/` names tokens and never writes a colour, size, weight, duration or
breakpoint of its own; `check-design-tokens.mjs` (Tools) fails the build otherwise. The registries:

| File | Exports | Owns |
|---|---|---|
| `color.stylex.ts` | `color` | the palette (`defineVars`) |
| `suits.stylex.ts` | `suit` | the suits' colours: the French deck's four-colour tournament colouring (SKATGO-27, SKATGO-66) |
| `breakpoints.stylex.ts` | `bp` | media-query keys (`defineConsts` — a media query cannot read a variable) |
| `scale.stylex.ts` | `space`, `border`, `opacity`, `layer` | spacing, border widths, opacity, stacking |
| `shape.stylex.ts` | `radii`, `dims` | corner radii; component dimensions and geometry |
| `elevation.stylex.ts` | `elev`, `fill`, `pose`, `veil` | shadows, fills (the felt, filters — among them the gold cup's glow, `fill.trophyGlow`, SKATGO-221), transforms of the card art and the table, a tile's veil |
| `effects.stylex.ts` | `move`, `timing`, `layerHint`, `shine`, `twinkle` | where a thing rests, is pressed or rises; CSS transition and animation timing; the compositing hint for things that move (SKATGO-41); the gold cup's passing light and its sparkles (SKATGO-221) |
| `table.stylex.ts` | `tableBand`, `stageUnit`, `stage` | the card table's stage, measured in one unit that follows the felt's room (SKATGO-34), including the trick's steps (SKATGO-68) and Lina's and Noah's faces (`face`, `faceTop`, `faceInset`, SKATGO-147); the board's foot in portrait (`tableBand.boardFoot`, SKATGO-158) |
| `type.stylex.ts` | `family`, `fontSize`, `weight`, `leading` | typography primitives — used only by `type.ts` |
| `type.ts` | `typography` | the typography roles product code picks from |
| `constants.ts` | `phoneQuery`, `pinnedQuery`, `themeColor`, `themeColorDark`, `icon`, `stepSlide`, `deal`, `cardIndex`, `playIn`, `trick`, `finish`, `shake`, `drawer`, `confettiBurst`, `goldTrophy` | values for code that cannot read a CSS variable: `matchMedia`, the `theme-color` meta, lucide sizes, SVG attributes, `motion` and `canvas-confetti` |
| `flags.tsx`, `icons.tsx` | `FlagEN` (the United States and the United Kingdom halved on the diagonal, SKATGO-104), `FlagDE`; the Astryx icon registry | the language switch's flags; the icons the Astryx theme is built with |
| `parrottoonTheme.ts` | the Astryx theme, compiled to `parrottoon.{css,js,d.ts}` | the reset and prose defaults underneath (the name is historical) |

The registry holds the value and a comment saying what it is for; this file holds the rules for
choosing. Read the registry for any value.

**The look: the lobby design** (SKATGO-26, after Funbridge; measured in
`.intentfold/tickets/SKATGO-26/reference.md`)

A light grey page with white surfaces, navy titles and slate secondary text; one action green; the
sections as colour tiles; and the card table as a dark green felt at any hour.

**Day and night** (SKATGO-184, the human: 「需要夜间模式，因为夜间太刺眼……实现精美的夜间模式」, 「不要做的丑陋」):

- **Two palettes in one.** A colour that differs at night is written in `color.stylex.ts` as its day value, plus
  `light-dark(<day>, <night>)` behind `@supports`. A browser without `light-dark()` keeps the day and is not offered the
  night.
- **Which one shows is the page's `color-scheme`.**
  - With no choice, it follows the device.
  - "Light" or "Dark" in the settings (the section after the profile's button in the site's settings dialog) puts `data-theme` on `<html>`.
  - The choice lives in the `skatgo_theme` cookie, so the server renders the first paint in it (`lib/appearance.ts`).
  - Paper is always day.
- **The night look,** measured at Lichess and Chess.com (Funbridge has none):
  - a dark page tinted with the brand's navy, never pure black;
  - cards and panels one step lighter, edged by a hairline (`color.edge` in their `elev`);
  - body text a soft grey, titles near white;
  - links and the AI blue lifted;
  - a picture with a white ground multiplied with `color.imageDim`.
- **What stays the same day and night:** the action colours, the section tiles (the navy one lifted so it shows), and
  the card table and its board.
- **The playing cards dim at night without new art:** `cardFace` turns a soft grey-white, and the card's drawing is
  multiplied with it.

| Surface | What it is | Built from | Text on it |
|---|---|---|---|
| **Page** | every sub-page's background; the front page's is white | `color.page` (front page `color.surface`) | `color.text`, titles `color.navy`, secondary `color.slate` |
| **Header** | the public site's white bar over every page but the tables | `color.surface`, `elev.landingHeader` | `color.navy`, links `color.slate` |
| **Option card** | a white card on the page: a lesson, the course's progress, the tournament's board and results, a panel | `color.surface`, `radii.option`, `elev.option` (the featured one `elev.optionFeatured`) | `color.navy` / `color.slate` |
| **Colour tile** | a section on the front page: the deal of the day (`tileGreen`), free play (`tileRed`; a private table's before), ♣ the course (`tileOrange`), the League (`tileNavy`, SKATGO-204; the bidding practice's, SKATGO-149, before) | its `color.tile*`, `radii.tile`, its own `elev.tile*`, its card art under `veil.tile` | `color.onColor` |
| **Felt** | where cards lie: the table, a drill's hand | `fill.felt` (`feltInner` → `feltOuter`, with a fine grain) | `color.onColor`; highlights `color.gold` / `color.amber` |
| **Board and plates** | the table's info board, the seat plates, dark pills | `color.board` with `color.boardLine`; `color.plate` | `color.onColor`, quieter `color.onColorSoft`; the player's own numbers — their score, their side's card points — in `color.amber` (SKATGO-79) |
| **Footer** | the legal links under every header page (SKATGO-46), the Skat-Tricks and the forum (SKATGO-118), then About SkatGo and the rules (SKATGO-134), last the comparison of Skat sites (SKATGO-228) | `color.surface` with a `hairline` rule | links in `color.info` |

**Colour roles** (`color`)

| Tokens | Role |
|---|---|
| `page`, `surface`, `hairline` | the page, white surfaces, rules and borders |
| `text`, `navy`, `slate`, `slateDeep`, `slateStrong`, `onColor` | body text, titles and links, secondary text, a darker slate that stays day and night (the slate button, the quieter line on a contract's tint), a darker slate as text on a surface (the side panel's tabs, a card row's caption), text on colour or felt |
| `go` | the one call to action, and the current state — the public site's landing buttons too (SKATGO-97, the human: 「改成我们按钮的标准绿色」); `goLanding` and `elev.btnGoLanding`, its former own green, are no longer used |
| `info` | links in text, the hint button, the focus ring, and the "AI" tag wherever the AI is named — a score sheet, a deal's bidding and trick, the leaderboard (SKATGO-79, SKATGO-80, the human: 「AI标志都用app里那个蓝色的Ai标志」) |
| `stop` | leaving the table, and the yes to a deletion (a forum post's, an account's, SKATGO-185); the "Hot" ribbon on the front page's League tile (SKATGO-206; "Neu" until SKATGO-221) |
| `tileGreen`, `tileOrange`, `tileNavy`, `tileRed` | the front page's section tiles: the deal of the day, ♣ the course, the League (the bidding practice before SKATGO-204), free play |
| `feltInner`, `feltOuter`, `gold`, `amber`, `plate`, `hintTab`, `board`, `boardLine`, `onColorSoft`, `roleTag`, `auctionHead`, `tabActive` | the card table |
| `good` / `goodSoft`, `bad` / `badSoft` | right and wrong: an answer's border / fill and its verdict; a refusal or an error (`bad` text, `badSoft` behind a failed message); a deal's result box (SKATGO-145, SKATGO-166), `goodSoft` when the player's side won and `badSoft` when it lost. `goodSoft` is also the fill of what is chosen or one's own: a switch or pill that is on, the chosen deck, the player's own row on the leaderboard, a finished lesson |
| `tintClubs` … `tintNull` | one tint per contract, from the reference's bid boxes |
| `cardFace`, `cardLine`, `tapLine` | a playing card's face and its back's frame (white by day, a soft grey-white at night, which the card's drawing is multiplied with), the court frame's hairline, the outline of the hand that asks for a tap |
| `edge` | a card's or panel's hairline at night, carried first in its `elev`; none by day |
| `imageDim` | what a picture with a white ground is multiplied with: white by day, a soft grey at night |
| `scrim` | the dim behind a dialog |

The browser's toolbar colour on phones is `themeColor` (`constants.ts`), the header's white; at night `themeColorDark`.

**Suit colours** (`suits.stylex.ts`, SKATGO-27, SKATGO-66)

One colouring, the four-colour tournament colouring of the French-suited deck: ♣ black, ♠ green, ♥ red,
♦ gold. There is no choice of colours (SKATGO-66). `suit.card*` colours a card face's pips and corner
index; `suit.text*` colours a suit glyph in running text, where a black suit takes the text's own
colour so it stays legible on white and on felt.

**Typography** (`type.stylex.ts`, `type.ts`)

Product code picks a **role** from `typography` and never sets `fontFamily`, `fontSize`, `fontWeight`
or `lineHeight` itself. A role fixes family, size (and its phone size), weight and, where the design
sets one, leading. Colour is not part of a role — the surface decides it.

- **Families**: one geometric sans, **Red Hat Display** (`family.body`), for everything; **Bebas Neue**
  (`family.numeral`) only for Reizen values, "Passe" and the table's numbers. It has a single weight.
- **Weights** (SKATGO-47; one step heavier since SKATGO-148, the human: 「整个的字体，都太细了，大部分都太细了……加粗」):
  two by purpose — `weight.text` (600) for reading text: paragraphs, explanations, leads, table rows; `weight.ui`
  (700) for controls, navigation, links, labels and meta: buttons, pills, the table's names and small lines. Titles,
  emphasis and the large numbers keep `bold` (800) to `black` (900); `extrabold` is 900 too. `regular` (400) is only Bebas Neue's. **Every role that sets text
  states its weight** (glyph roles and `control` inherit theirs): the Astryx theme sets `<p>` and
  `<small>` to 400 itself, so a weight a role leaves out is 400, not the frame's. The frame's default is
  `weight.text`.
- **Sizes** are named by their px (`f12` … `f72`, with the reference's measured sizes such as `f19_6`);
  **leadings** `glyph`, `tight`, `control`, `compact`, `reading`, `ui`.
- **Roles**, by where they are used:
  - the public site: `landingHeroLead`, `landingBrand`, `landingHeading` (the h1 of
    every sub-page and of the front page, and the front page's section headings), `landingBody`, `landingNav`, `landingBtn`,
    `landingCta`;
  - the app's pages: `appText`, `appBtn`, `appBtnStrong`, `appLink`, `optionTitle`, `optionDesc`,
    `tileTitle`, `tileSub`, `dialogTitle`;
  - the course and its exercises: `prompt`, `body`, `bodySmall`, `note`, `context`, `loading`,
    `emphasis` (**bold** in course text), `link`, `small`, `meta`, `smallBold`, `label`, `micro`,
    `badge`, `ribbon` (the League tile's "Hot", SKATGO-221), `toggle`, `option`, `control`, `stars`, `verdictMark`;
  - the card table: `tabLabel` (the side panel's tabs), `plateName`, `roleTag`, `tricksLabel`,
    `auctionHead`, `panelLabel`, `bidChip`, `contractTile`, `infoLabel`, `infoValue`, `infoNumber`,
    `infoSub`;
  - `frame`: the family and default weight everything inside inherits.

  A new combination is a new role in `type.ts`, never an inline style.

**Shape** (`radii`, `border`)

`radii.pill` for the app's buttons and pills, `landingBtn` for the public site's buttons, `tile` for
colour tiles, `option` for option cards, `dialog` for dialogs, `panel` for the table's side panel, its
tabs and block buttons, `column` for an auction column, `tag` for a seat's role tag, `card` / `cardSm` /
`cardXs` for playing cards, `round` for round things. Borders: `border.hair` for panels and inputs,
`border.tile` for interactive tiles, `border.frame` for a card back's frame; the focus ring is
`border.focus` offset `border.focusOffset` (`focusSm` on small header controls).

**Spacing and dimensions** (`space`, `dims`)

Spacing steps are named by their px (`space.x2` … `x80`, with the reference's `x15`, `x27`, `x32`,
`x48`, `x72`; `x36` since SKATGO-162: a page column ends 72px above the footer, 36px on a phone, the human:
「72和36吧」). Component dimensions — the header, the reading column (`dims.readingColumn`) and the
wider page column (`dims.pageColumn`), controls, card sizes and slots, the table's panel and drawer,
grid templates, the printable score sheet's handwriting row (`dims.scoreRow`, 6 mm) — are named in
`dims`; the table's stage in `stage` (`table.stylex.ts`).

**Elevation and motion** (`elev`, `fill`, `pose`, `move`, `timing`, `layer`, `layerHint`)

- Every coloured surface casts a shadow in its own colour (`elev.tile*`, `elev.btn*`); white cards
  `elev.option` / `optionFeatured`; floating panels `elev.panel`; playing cards `elev.card`, a raised
  one `elev.cardRaised`, a glowing (hinted or winning) one `elev.cardGlow`, a judged one
  `elev.verdictGood` / `verdictBad`.
- A tile rises `pose.lift` on hover; a clickable card `move.cardHover`, a selected one `move.cardRaised`;
  a pressed button `move.press`.
- **Things that move over the felt** (SKATGO-41): a flying card carries `layerHint.moving` while it
  moves, so the browser moves a finished bitmap instead of repainting the felt under it; a card at rest
  in the trick sits on `move.ownLayer`, drawn at its final size and sharp. The felt's own backdrop is a
  separate element at `layer.backdrop` inside an isolated felt, so nothing that moves repaints it.
- **Transitions** (`timing`): `press`, `tile`, `card`, `progress`, eased `easeOut`; under
  `bp.reducedMotion` every transition is `timing.instant`, and animations follow motion's
  `MotionConfig reducedMotion="user"` (SKATGO-29).
- **Animations** (`constants.ts`, for `motion`): a lesson step slides by `stepSlide`; cards are dealt by
  `deal`; a drill's played card rises by `playIn`; a played card flies onto the table by `trick`; the
  side panel's drawer rises by `drawer`; the finish emoji springs in by `finish`; a wrong answer shakes
  by `shake`.
- **The gold cup's shine** (SKATGO-221, CSS keyframes like the loading logo's turn): on the front page's League tile a band
  of light crosses the cup once every `timing.shine` and two sparkles beside it twinkle by `timing.twinkle`, out of step;
  under `bp.reducedMotion` neither moves.
- **Celebration** (`confettiBurst`): on finishing a lesson and on winning a game — nowhere else.
- Stacking: `layer.launcher` for the header and the table's round buttons, `layer.window` for menus and dialogs.

**Components — the kit (`ui.tsx`)**

| Component | Variants | Use it for |
|---|---|---|
| `Btn` | tone `go` (the one main action), `quiet` (white: secondary), `info` (hints), `stop` (leaving the table), `slate`; shape `pill` (the app's buttons), `block` (the table's full-width buttons), `landing` (the public site's, heavier type); size `sm` / `md` / `lg`; `grow`; `disabled` | every action |
| `linkLook(tone, size, shape)` | the same tones, sizes and shapes as `Btn`, for a router `<Link>` | navigation that looks like a button: an action is a `Btn`, navigation is a link |
| `Panel` / `Tip` | tone `card` (white), `tip` (white with an amber border), `good`, `bad`; `pad` | tips, feedback on an answer, a refusal, a settlement |
| `Pill` | tone `quiet`, `go`, `good`, `dark`, `amber` | short facts, never actions |
| `ProgressBar` | `value`, `label` | progress through a lesson |
| `Stars` | `n` of 3 | a lesson's result |
| `Rich` | — | every piece of course text: renders `**bold**` and each suit glyph in its suit's colour |
| `Toggle` / `toggleLook(pressed)` | pressed or not; a button, or the same pill on a router `<Link>` | a choice that is on or off: the forum's order, newest or most active (SKATGO-231) |
| `Modal` | `title`, `onClose`; `tight` (less room above and under the title: the lightbulb's dialog, SKATGO-177) | every dialog over the page (SKATGO-140; the settings' since SKATGO-66): its title and an X in its head, a tap on the dim around it or Escape closing it too, the page behind locked and inert, focus moved into it and back. Its body scrolls, never the box: the scroll bar stands 8px in from the dialog's edge, clear of its rounded corner, the content 24px in — so too the table's own dialog in `game-table.tsx` (SKATGO-156, the human: 「所有的弹窗，都要让滚动条在弹窗内部，而不是贴道外部」; SKATGO-157: 「滚动条右侧多了一个空白条，不能接受」) |
| `TextField` / `TextArea` | one line (Enter submits) / several: `size` `post` starts about six lines tall, `comment` about three (`dims.textPost`, `textComment`; SKATGO-119), both growing with the text | a name, a forum post's title and text, a comment, a reason |

**Components — the course's and the table's widgets**

| Widget | File | What it is |
|---|---|---|
| `PlayingCard` | `playing-card.tsx` | one card, by default of the Turnierblatt (the German Skat association's tournament deck: French suits in German colours, SKATGO-66), drawn as one SVG: the corner index top left and turned bottom right — the rank as Bebas Neue outlines (`card-glyphs.ts`, never text, which a search engine would read), in every language official Skat's B / D / K / A, or J / Q / K / A when the learner chose that deck in the settings, over the suit's pip; the pips of 7–10 in their traditional places; the ace's one large pip; a court's double-headed figure in a frame notched for the index. Pips and index take the suit's colour. The settings also offer the Deutsches Blatt: the same layout with the German suit symbols (pictures) as pips, its own courts (Unter, Ober, König) and Daus pictures, and K / O / U / A. The court figures, Daus and German symbols are skatgo's own pictures (`app/brand/cards`, served from `/cards`). Sizes `xs`, `sm`, `md`, `lg`, `table`, `trick`, `fill`; states `selected`, `dimmed` (`fill.dimmed`), `glow`, `verdict` good/bad, `faceDown`: the back chosen in the settings, "Kartenrücken" (SKATGO-102), in the card's white frame — by default the charcoal and white ornament (SKATGO-66), or one of four in its style, less dense, with the SkatGo logo small in the middle in the back's own colour |
| `Fan` / `CardRowView` | `card-row.tsx` | a hand held as a fan (two rows of a long hand on a phone; `data-answer` / `data-order` for scripted checks), and a labelled row of cards for reading |
| `Shake` / `Feedback` | `exercises.tsx` | the wordless "no" after a wrong answer, and the good/bad panel that explains it |
| `Sum` / `Deal` / `Bid` | `exercises.tsx` | SKATGO-161's hands-on steps: three cards making a number of card points (a `Fan` on the felt and an `info` check); dealing the deck in packets to Lina, Noah, the skat and the learner — each place a `gold` frame on the felt, `amber` to hover, with its count and a face-down card, the learner's ten turned up at the end; an auction as a list of calls (name and seat `smallBold` slate, the call `body` navy, `hairline` rules) with the learner's two buttons under it, `info` to go on and `quiet` to pass, in the table's own bidding words |
| `TitleWithDownload` / `PdfLink` | `print-links.tsx` | every download (SKATGO-53): the page's h1 with, beside it, the page's one `go` button — lucide's `Download` icon at `icon.inline` and "PDF herunterladen" / "Download PDF" — which moves under the title on a phone and is left off paper |
| `PrintLinks` | `print-links.tsx` | the "Zum Ausdrucken" links to the score sheet and the short rules, on the rules page, the bidding table and the course; left off paper |
| `ScoreSheet` | `daily-comparison.tsx` | a score sheet (SKATGO-79): the three seats' Seeger-Fabian scores of a tournament so far, the player's line, tagged "Du" in `navy`, over the AI's, tagged "AI" in `info`; no other number beside them (SKATGO-81). The AI's line is left out for days dealt before it played them. Under `VsAiTable`'s rows only; a single deal has none since SKATGO-145 |
| `VsAiTable` | `daily-comparison.tsx` | the daily tournament's comparison with the computer (SKATGO-48, SKATGO-79): one row per finished deal — the deal's number, the player's and the AI's Seeger-Fabian score each with its role under the heading "Punkte", signed, never `good` / `bad` (SKATGO-81) — that opens to the deal's `VsAiReview` (a row without a review to open does not fold); under the rows, the tournament's `ScoreSheet`. Rows collapse instead of scrolling sideways; the newest opens after a deal and on `/daily` mid-day. On `/daily` while the day runs (`DayDeals`, "Die Spiele von heute", also rendered on the server; SKATGO-63) every deal of the tournament has a row: the ones not finished follow by number, "läuft" for the one being played and "offen" for the rest, with nothing of their cards; the total appears once a deal is finished. Free play's round result, "Deine Runde", is the same table over its six deals (SKATGO-88), each row opening to the review kept with the round (SKATGO-145) |
| `VsAiReview` | `daily-comparison.tsx` | a finished deal against the AI (SKATGO-145), after a daily deal, a free game and lesson 11's game, and on a `VsAiTable` row; no button, nothing folded. "Bidding": the player's line over the AI's in three shared columns — the `Who` tag(s), what was said (`appBtnStrong`) over how the deal went with the card points (`appText`, `slate`), the score (`appBtnStrong`) — each row's tag(s) and score on the baseline of its first line (SKATGO-148, 「you 和AI的两个结果的行都没对齐」), one line with both tags side by side when the two read the same. Under a fine `hairline` rule, "Biggest difference from the AI" (no judgement in the name, the human: 「为啥说ai打得更好呢」): "Trick n: the AI would play X", then, each label at the left of its cards (on the line of "You led" when the player led, SKATGO-148), the cards already on the table and the player's hand before the trick as `xs` cards 8px apart, their card ringed `navy` with a "You" tag under it and the AI's ringed `info` with an "AI" tag, then who took the trick and its points. A deal where every card was the AI's choice: one line; a passed-in deal: no trick. Words `appText`, headings and numbers `appBtnStrong` (SKATGO-146). Last, under the trick, a folded card (SKATGO-153): a `hairline` box, `radii.panel`, "Every trick vs. the AI" (`appBtnStrong`, navy) and a chevron as the line to tap; opened, SKATGO-79's play record as it was — a table of the ten tricks, each card under its player's name, the player's bold, the AI's card with its tag under the player's where it differs, the trick of the biggest difference on `badSoft`, who took each with its points, a tapped trick's hand under it, the skat under the table — in the dialog's four levels (SKATGO-166): cards and lines `appText`, the player's cards `appBtnStrong`, names and column heads `smallBold`. After a deal (`after`, SKATGO-166, 「信息不重复」), under the deal's own result: instead of "Bidding", "If the AI had played your cards" (`appBtnStrong`; 「如果AI打你的牌……这样别人就看懂这啥意思了」), then its deal told as the result tells the player's (「你那个+86是什么意思？然后70 50什么意思，然后为啥不写ai打的时候，最后每个人得几分呢」): a row a side (`Who` tag, `appText`) only where the AI bid otherwise — what each said, "Passed after 24" / "Bid 35", the game left to the next line; one line of who won or lost which game and why ("AI won Clubs ♣ · 70 : 50 card points"); and the result's score table with the AI in the player's column, its deal's row alone; each of the three a part of the dialog under its heading (`ResultPart`), "Trick n: the AI would play X" under "Biggest difference from the AI" in `appText`; the record without the skat, which the result shows, its heading the line to tap |
| `ForumBody` | `forum-body.tsx` | a forum post's or comment's text (SKATGO-118): paragraphs, `##` headings, lists, `**bold**` and suits through `Rich`, links in `info` (a player's `ugc nofollow`), and a line `[♠A ♠10 ♥K]` as a `CardRowView`; in SkatGo's posts a line `![what it shows](name.svg)` as the site's picture in the page's language, the column's width on white with a `hairline` border and `radii.panel` (SKATGO-129), in a player's post that line stays text; built as elements, never as HTML |
| `AnnouncementLine` | `forum-announcement.tsx` | SkatGo's newest forum post of the last two weeks as one line (an announcement's until SKATGO-247) — a `good` "Neu" `Pill` and its title as an underlined `info` link — on `/daily` (SKATGO-118; the front page's line went with SKATGO-131); nothing when there is none |
| `GameTable` | `game-table.tsx` | the whole-game table: the felt and its stage, the info board, the seat plates, the trick, the learner's hand, the edge tabs, and the side panel — pinned beside the felt at `bp.pinned`, a drawer otherwise (SKATGO-34). The trick's cards, the skat and Lina's and Noah's cards are as big as the hand's — theirs sideways at the felt's edges, half of each on the felt (54u of 134u on a phone, clear of the seat plate; SKATGO-148, the human: 「ai的牌的尺寸应该和玩家的牌的尺寸，桌面的牌的尺寸一样，只不过ai的牌只显示半截而已」); the trick's overlap, each toward who played it and one step higher than the card to its left (`stage.trickFirst`, `trickSecond`, `trickThird`), the three centred in the frame's height, the later on top, so every card's top-left number and suit stay in the open whatever was played last (SKATGO-68). The frame and its seat plates are only the table's backdrop: the skat and the trick's cards lie over the plates (SKATGO-158, 「出的牌会被方框上的标签挡住，这个也不应该」). What Lina and Noah last said in the auction, the bid chips in the frame's top corners, lies over everything in the frame, the skat included (SKATGO-166, 「不要让牌遮住叫分，叫牌的字层级最高」). An open hand at the side — an Ouvert declarer's, or the cards laid open when a deal is decided early — is spread at `stage.stackStepOpen`, wider than a closed one, so every card reads (SKATGO-79). As an exercise's table (`exercise`, SKATGO-110/111) every hand is open, the side hands at the learner's card size, and the exercise supplies the board at the top and the dialog at the end; there is no side panel, hint tab or settlement |

Recurring patterns — reuse them rather than inventing a neighbour:

- **Option card** — a white `radii.option` card with `elev.option`, `optionTitle` over `optionDesc`;
  a lesson card's states: `next` (a `go` border), `done` (`goodSoft`), open.
- **Choice tile** — a white tile with a `border.tile` in `hairline` that turns `go` on hover; chosen,
  right and wrong as the `go`, `good` and `bad` tokens say. Answer options, contracts and the settings'
  decks are this.

**Frames and pages**

- **The frame** (`skat-layout.tsx`, `components/skat/frame.tsx`): every page but the tables — an open-card
  endgame's page among them (SKATGO-111) — wears the
  public site's header (SKATGO-43; lessons too since SKATGO-47), 64px high and 56px on a phone (SKATGO-161, the human:
  「改」 after 「topbar的高度是否太高？」). The header has:
  - the SkatGo mark (`dims.landingMark`) and name (`landingBrand`), "SkatGo" without ".com" (SKATGO-105), under
    at every width (SKATGO-201, the human: 「logo必须显示」, undoing SKATGO-200's mark alone under 430px), with the header's
    sign-in in the short word (German "Login", 「德文的换个短的单词」) and the right-hand controls `x8` apart on a phone; under
    `bp.oneFlag` (375px) the two flags become one, the language in use with a chevron, opening a menu of both languages
    (flag and own name, the one in use ringed) on a `panel` surface (「实在放不下时，国旗合并成一个，可以下来的，否则就还是两个」),
    so nothing runs sideways;
  - no section links (SKATGO-144, the human: 「topbar上的那些菜单都删了吧，不需要了」): the front page's cards are the way in;
  - on the right, the language switch — both flags side by side, bare, one tap switching; the language in
    use in full colour ringed in `color.go`, the other in its own colours faded (`opacity.flagOff`, never
    grey; SKATGO-104) — the settings gear (first the big button to the profile, for everyone, SKATGO-232 — then the appearance, "Like this
    device", "Light" or "Dark" with a monitor, sun or moon icon, as the deck's rows (SKATGO-184; not offered by a
    browser that cannot show the night), then the
    choice of deck: the Turnierblatt by default, the Deutsches Blatt, or the Turnierblatt with English
    letters J / Q / K / A — SKATGO-66), and sign-in
    or the account. At its picture's corner, a little outside it (`dims.mentionBadgeOffset`), the count of the forum's
    mentions not yet seen (SKATGO-232): white `label` digits on `stop`, round, `dims.mentionBadge` high, ringed in
    `surface`, "9+" past nine, nothing at none; it does not take the tap. The account's menu (Clerk's, under its picture) starts with the account's record of play,
    "Dein Skat-Profil", with lucide's `ChartLine` (SKATGO-128, the human: 「应该是点profile头像就能看到入口」); the
    settings open with the same page as their first and big button, "Dein Skat-Profil", `go`, `lg`, `block`, the
    dialog's width (SKATGO-232, the human: 「一个profile页面，放在setting的第一个大按钮」); the nickname and "Konto löschen"
    (SKATGO-185) moved to the profile.

  A phone's header is the same, with no menu: the flags, the gear and sign-in or the avatar beside the mark. Under the
  page sits the legal footer. The header is the same on every page.
- **The front page** (`entry-page.tsx`), on white (SKATGO-135, after the human's two pictures: 「topbar下，先显示slogan，然后
  显示下面的四个卡片，按我发你的两个响应式版本……长卡片做两个，一个是my progress……一个是 elo ranking」):
  - the slogan alone as the H1 (`landingHeading`, the sub-pages' H1, navy, at the column's left; `entry_title`: "Free Skat play and progress",
    German "Skat kostenlos spielen und besser werden", SKATGO-132 — never reworded otherwise; 16px under the top bar and above the cards: SKATGO-175, 「我觉得这个标题有点大，而且top margin偏大」, then 「改成这个字token如何？下面的margin要改」) — no lead
    (「这个副标题删了」), no buttons, no picture (SKATGO-120), never felt (Redline 4); the illustration stays only in the link
    previews (`og.mjs`);
  - then the ways in (`dims.homeWays`): on the left four colour cards two by two, each one link, `dims.homeCard` in shape — the shape, never the title, sets the height
    (SKATGO-151, 「和左边的learn卡片，上下没对齐」) —
    a white icon at the top (`icon.tile`) and its title at the bottom (`homeTileTitle`, bold, 36px, 28px on a phone — the
    human: 「卡片上的字，应该用这种尺寸和粗的字」, then 「四个卡片上的字还是太小」; the other cards' titles `homeCardTitle`, bold, 28px), its card art cropped at the
    corner under its colour, rising on hover. In reading order, the same for everyone: "1 Spiel heute" top left (green),
    "Freies Spiel" (red), "Lernen" (orange), "Ranglistenspiel" bottom right (navy), warm and cool across the diagonals
    (SKATGO-224, the human: 「我觉得目前太复杂了要不然还是最初的布局吧，也不用变了，就是1deal，free play，lesson，锦标赛。颜色也和最初的一样。
    都别改了」; SKATGO-221 and SKATGO-222 had put "Ranglistenspiel" first for a day, and SKATGO-223's two orders by sign-in were
    dropped before any code) — "1 Spiel heute" (`tileGreen`, `CalendarDays`, to `/daily`; the same words once played,
    「这个按钮文字不变」), "Freies Spiel" (`tileRed`, lucide's `Swords`, crossed — the human: 「不要用机器人」, then 「用两个交错的剑吧，x形的」 — to
    `/play`), "Lernen" (`tileOrange`,
    `GraduationCap`, the course) and "Ranglistenspiel" / "Ranked match" (SKATGO-210, broken at the line's end with a hyphen as German is — soft hyphens
    at its syllables, "Ranglis-tenspiel" on a phone, "Ranglisten-spiel" on PC, the human: 「标准做法是行末加连字符断开。同意」; the human: 「这个liga的卡片名字不能叫league，没人来点，你现在改这个名字为 ranked match」; "Liga" before) (`tileNavy`, a gold cup in place of an outline icon — `GoldTrophy`, `goldTrophy` drawn in lucide's box at `goldTrophy.size` (44px, a step above the other tiles' 36px `icon.tile`), filled `trophyLight` → `trophyGold` → `trophyDeep` with a lit rim, an engraved star and a highlight down its left, glowing `fill.trophyGlow`, its light passing and its sparkles twinkling (SKATGO-221, the human: 「奖杯改成金色带高光的还会闪的，这个是提高留存的重要途径」; lucide's `Trophy` before) — its art ♣A ♣10 ♣K, to `/league`; SKATGO-204, the human:
    「你看看那个practice是不是没人点，打算把liga放那里如何」 then 「同意」 — the bidding practice's "Reizen" with `Gavel` stood there since
    SKATGO-149, and the exercises' "Üben" with its `Puzzle` before it; a red "Hot" ribbon across its top right corner — `ribbon`
    type (16px bold), white on `stop`, `dims.ribbonWidth` long (148px since SKATGO-221, so the band thickened by its larger words still
    has both ends cut off — the human: 「彩带的上面漏出来一个直角，不行」), turned `pose.ribbon` (45°) and standing `dims.ribbonRight` past the
    tile's edge, so the tile cuts off both its ends (SKATGO-206, the human: 「home的联赛卡片上面加个红色的斜着的小tag，New，
    吸引人登录」, then 「不好看，应该像彩带一样斜着，在右上角」; "Hot" since SKATGO-221, the human: 「把首页卡片的ranked match的new横幅改成Hot」,
    then 「彩带上的Hot字体稍微大一点」 — "Neu" in `badge` type before, "Hot" in both languages); on the right two long white cards, each
    a row tall — the XP board on top, then the progress (SKATGO-172, 「你建议？」): "Verlauf & Analyse" (SKATGO-182, 「卡片名称 my progress改为my history and analyse」; until then "Mein Fortschritt") (`homeCardTitle` with lucide's `ChartLine` in `info`), for an account a link to the record of play:
    over the latest 30 deals, fewer while there are fewer (`standingOf`, SKATGO-169, the human: 「home页面上，显示胜率的曲线？或者更好的数值？」),
    the win rate and the average per deal against the AI (`homeCardTitle`, each over a `meta` label), beside the curve and
    over it on a phone, and that average day by day as the curve (`rollingOf`), "Immer über die letzten 30 Spiele" in the dates' row, no win-rate curve — on real records a day's win
    rate jumps between 0 and 100 and thirty deals' is alike across players of different results — without scale, as one
    smooth line — a monotone cubic through the days' points, never above or below two days between them — 5px (`progressCurve`, SKATGO-136: 「我希望平缓的，粗一点的」, SKATGO-137: 「再粗一点」,
    SKATGO-138: 「线稍微细一点」), in `info` blue (SKATGO-139, the human: 「不如原来的蓝色好看，你马上给我改回来」; SKATGO-138 had
    made it navy) and with no AI tag (SKATGO-138, 「不要AI标签因为看起来都是蓝色的，用户觉得好像是ai的表现」), a single day as its dot; framed lightly, no larger: the first
    and the last day under it (`meta`, slate) (「最好上面带一些日期……不要扩大，一两个即可」); for a guest "Melde dich an und verfolge, wie du besser wirst – mit der
    Analyse der KI." (「最好能提现出进步，提高的意思，但是还是要简洁」) and the large `go` "Anmelden" in the middle of the card (「progress如果用户没登录，就要显示登录后
    保存你的表现记录以及ai分析，中间放个登录按钮」) — whoever has played, account or guest, sees instead their games (SKATGO-182, 「每一行显示用户拿到了啥牌，以及和ai差几分，不管是否
    登录，这个my progress卡片都显示这个，想点击，必须登录」), newest first, the record's rows (below) a step smaller: the game
    (`panelLabel`), the sign, the cards (`meta`, a thin space apart) and the difference, one line a game everywhere and no day
    (SKATGO-193, 「home页面的历史条目，不要显示日期了，尽量显示到一行，如果内容太长，可以阶段手牌」 — the cards cut with an ellipsis) — since SKATGO-189 (「不要出现别人的名字。首页的卡片里的列表和真实
    列表，都要改。我认为只限显示 BA10这三张，然后日期，是否坐庄，合约是啥」) no other player's name, no result in words and no ten cards —
    over a `hairline`, scrolling as the XP board's list. An account's card is the link to the record; a guest's games open Clerk's sign-in first, then the record,
    and the same `go` "Anmelden" stands beside the title. (SKATGO-169's win rate, average and curve are gone from the card.)
    And the XP
    board (`xp-board.tsx`, SKATGO-172, in the Elo board's place, size and behaviour: 「这个卡片大小规格行为，还和当前的elo卡片一样」) —
    its title with a circled question mark (`info`) opening how XP is earned in a `Modal` (`XpHow`: one line, the five
    tiers in a table, one line on the own game's +2, one line on the win rate); the title "XP & win rate" / "XP & Gewinnquote", naming
    both (SKATGO-179, the human: 「把weekly去掉，不要每周刷新一次」; until then "Weekly XP & win rate"), and no line under it (「Every deal earns XP · starts again in 3 days 这句去掉」, 「用weekly XP 是否更好，哪个更短，德语呢」,
    「steak也要放上去吧」, SKATGO-178); every account with XP, over all their deals from 2 November 2026 on —
    rank, the League tier's badge (the League board's, SKATGO-210: the person's own League tier, Bronze without one — SKATGO-211,
    the human: 「那些人都没玩，应该都是铜吧」) by the name, the win rate in `slate` (a whole percent, "–" while no deal had a declarer; SKATGO-178, in place of
    the days in a row: 「不连续登录了有内疚感。可以把胜率放上去，替换steak那个列」), the XP
    (`appBtnStrong`) — the player's own row on `goodSoft`, no "You" tag (SKATGO-208, the human: 「XP & win rate 榜单上，那个You这个标签不要显示了」), close rows at `appText`, one column, the list
    scrolling inside the card, which is never taller than the cards beside it — it takes the row's height and never
    sets it (SKATGO-144, the human: 「高度不能超过它相邻卡片的高度，所以可以滚动，要一致」); wherever the page is one column
    (`bp.cards`, phones and narrow screens alike) the list itself, the first five rows (`dims.xpListNarrow`) and the
    rest scrolling, nothing folded and nothing running sideways (「手机上显示前5名，然后可以滚动，不要横向滚动了」). Under `bp.cards` the four stay two by two
    (`dims.homeWaysNarrow`) and the long cards follow, the whole width;
  - under them, in the same columns, white picture cards (the human: 「私人牌桌和论坛，用卡片的形式，继续放到下面」, after a
    picture of event cards): the picture to the card's edges at the top (`dims.homePicture`), then the title
    (`optionTitle`, navy) and one line (`optionDesc`, slate) — "Privater Tisch" with the illustration the hero once had
    (`hero-table.webp`, SKATGO-33) to `/with-friends`, and "Forum" with the human's picture of friends at a card table
    (`forum-card.webp`, cropped to the card's shape, no icon; 「论坛的卡片图片用这个图片，剪裁成合适的，不要加图标」) and "News
    and articles about Skat." (SKATGO-186) to `/forum`, then "Skat Tricks" (in both languages, SKATGO-234; "Üben" before) with cover B of
    three drawn for it (`practice-card.webp`, a grandfather and a girl over cards, a puzzle piece above, in the forum picture's flat style;
    SKATGO-149, the human: 「把practice放到forum下面」, 「选B」) and "Endspiel-Rätsel, Reizen und mehr – für alle, die die Regeln schon kennen."
    to `/skat-tricks`, and "Schwere Blätter" (SKATGO-248, in the place of SKATGO-234's advanced course card, which the course's
    page now leads to: 「我想把高级课程也放到learn里面」, 「各一张卡」) with its own picture in the same flat style, not at a table
    (`hard-hands-card.webp`, as the advanced course's was: 「别搞的跟其他的一样，都是个桌子」) and "Schwer zu spielende Blätter, das Spiel
    schon festgelegt – danach siehst du, wie die KI sie gespielt hat." to `/hard-hands` — the two on PC side by side in
    the wide third column (`homeWaysNarrow`), each about as wide as a colour card, under `bp.cards` the next free places. The rules are the footer's; the questions people ask are on About SkatGo (SKATGO-134).
    The page's new tokens — `dims.homeWays`, `homeWaysNarrow`, `homeCard`, the long cards' placement, `homeCurve`,
    `homePicture`, `icon.tile`, `progressCurve` (SKATGO-136) and the roles `homeCardTitle` and `homeTileTitle` — came with the human's pictures, which were the approval (Redline 1).
- **A sub-page** (the course, a lesson, Skat in 5 Minuten, the rules, the bidding table, the score sheet,
  the short rules, the daily tournament, the Skat-Tricks' page and their article, the bidding practice, the advanced course and its lessons,
  a private table's page, About SkatGo,
  the comparison of Skat sites, the legal pages; an open-card endgame is a table, below), on the grey page: its title is the column's first element, an
  `<h1>` in `landingHeading`, `color.navy`; then its content — white option cards where it offers
  choices (the course's lessons, the tournament's board), reading text and tables elsewhere. The daily
  tournament's page has no lead under its title (SKATGO-132, the human: 「你显示着一坨垃圾干什么啊」), then the forum's
  announcement line when there is one (SKATGO-118), then a
  pair of the app's standard buttons (`linkLook`, `md`; the chosen one `go`, the other `quiet` — SKATGO-156, the human:
  「1 deal today和 tournament 6 deals按钮的字太小，应该用app里的标准按钮风格」), "1 Spiel heute" | "Turnier · 6 Spiele"
  (SKATGO-131; SKATGO-77's 6 | 12 once stood there): the deal of the day by default, the tournament with `?t=6`. The deal of the day's side: before it is played
  its one `go` button to its table (`/daily/play?size=1`, where after the last card the deal's result stays, its foot
  "Share with friends" (`go`, the same share as below) over "Replay this deal" (`quiet`, to `/daily/replay`, SKATGO-177:
  「每天1deal的，应该也能复盘」), its close the round X in the dialog's top right corner, back here (SKATGO-177: 「close还放在
  右上角，不要下面那个close按钮了」) — and nothing goes by itself: SKATGO-168, 「打完弹出结果页面，很快就闪了」); `/daily/replay`
  is the same table played again as free play's replay is (its pill, its result's heading, the review against the AI), its
  foot "Replay this deal" (`quiet`), its close the same X; until the player has played it, today's board shows who has played
  but no score and no AI score, the AI's row last (SKATGO-194, 「否则透露叫牌方向了。打完可以显示」) — the service sends none
  then, its board marked `hidden` (SKATGO-195), and the board shows what it is sent; on both boards each player's
  row has their avatar between rank and name (SKATGO-236, the human: 「每日1deal和6deal的榜单上，名字的左边，显示头像」) — the
  forum's `Avatar`, round, `dims.badge`: their picture or look, a guest's or a persona's the picture of the name; the AI's
  row keeps its own mark; once played, a white card that says it is done and what sharing is for — "Du hast das Spiel von heute
  gespielt" (`dialogTitle`) over "Deine Freunde bekommen dieselben Karten – schau, wie viele Punkte sie holen." — and no
  scores, no place: the card below carries them (SKATGO-132, 「我不懂你显示这些垃圾干什么……你完成了same one deal today,
  分享给朋友，看看他们能打几分」, 「1 played today · you're #1 这个不要显示」) — "Mit Freunden teilen" as the one `go`
  with lucide's `Share2` (the phone's share sheet with the line and the link, the clipboard elsewhere; no card or
  contract in it), under it `quiet` small buttons, each with its icon (「全部都要图标」) — the platforms' own marks in their brand
  colours (`brand-icon.tsx`, Simple Icons, CC0) and names, WhatsApp, Facebook, Telegram, X, then lucide's `Link` and
  "Link kopieren" (SKATGO-132; no Instagram, no picture download), then the card itself as it goes out (the link's
  preview, at most 600px, a `hairline` border: 「最好让用户看到待显示的卡片，再可以点发送……下面是待分享的卡片」), the time
  until the next deal; then its board as the tournament's, the
  AI's row on it (a guest who has not played sees it too, under the `go` "Jetzt spielen · 2 Min."); then, folded, how
  the AI played the deal (`VsAiTable`); then the link "Replay this deal" (SKATGO-177) and a link to free play — and
  nothing more on either side: the page's
  explanations and its link row went to About SkatGo (SKATGO-134).
  The tournament's side (six deals; SKATGO-77's twelve gone, SKATGO-119): its one
  `go` button, its deals, its result and its board. The board names its day beside its title — "Heute",
  "Gestern", or the weekday and date — and steps through the last seven days with two round arrow
  buttons at the right, earlier on the left, the one at the end of the range spent (SKATGO-80). The
  board has no name line and no renaming (SKATGO-126, the human: 「禁止改名了」): the nickname is set on the profile;
  there is no form to join the board.
  A guest finds, in the way in's place, a `go` "Anmelden und mitspielen" opening Clerk's sign-in, the lead above
  saying it is played with a free account (SKATGO-123); a guest who reaches the table is sent back to the page.
  A printable has its download beside the title (`TitleWithDownload`). Skat in 5 Minuten
  (`quick-start-page.tsx`, SKATGO-89) is one reading column: its H1 and one-line lead, a small picture of
  the table in a real game in the page's language — no wider than the front page's picture (`dims.heroArt`),
  with a caption naming what is where (the human: 「不要占空间太大，主要是让读者产生直觉」) — the twelve rules
  numbered, each a line of text, the ones that name points or an order with that row of cards under them
  (`CardRowView`, the points as captions), then a `tip` panel with the `go` button to free play, and links
  to the course and the rules. Its ways in: a `quiet` button under the rules' lead, "Neu beim Skat? Der
  5-Minuten-Crashkurs" (SKATGO-120, the human: 「5分钟的按钮，放到规则页面的一个按钮中」), and on the course page under its
  one-sentence lead — no facts pills, no "no rulebook" line (SKATGO-127) — a large `quiet` landing button, "5-Minuten-Schnellstart, dann spielen" (SKATGO-127, the human:
  「学习页面里，要有明显的按钮，5分钟快速入门开始打牌」) — not the front page. The Skat-Tricks' page (`tricks-page.tsx`,
  SKATGO-103) is its H1 — no lead under it (SKATGO-134) — then every kind of exercise as an option card, numbered, each a `<details>`
  closed at first (one named in the address, as `#offenes-endspiel` names the first, opens by
  itself and stops under the header): first the bidding practice (SKATGO-234, the human: 「bidding practice应该放到最高，然后
  bidding和endgame应该高亮，用主题色系列来显示，因为它们内容最多最重要」), a card of the same look that opens its page, "Reizen
  üben" and its one line, its head `tileNavy`; then the open-card endgames (SKATGO-119, the human: 「这个要可折叠，像其他题
  一样，它作为第一类练习题」), their head `tileGreen` and the card ringed in it, their count solved in the head, opening to levels (SKATGO-111) — a grid of numbered
  square tiles, solved `good` with a check, gone wrong `bad` with a cross and the number of wrong answers in its
  corner, the next one ringed `go`, and for a guest a lock from the third, and under it one `go` button to the
  next ("Aufgabe n spielen"); then the other kinds of SKATGO-103 (hidden by SKATGO-110, shown again by SKATGO-119): "Sieg
  sichern" a card opening to its exercises, and since SKATGO-253 the other kinds of three (the open-card endgames' three are the levels' 21 to 23) as one card in the course's
  `tileOrange`, "Skat Quiz" /
  "Skat-Quiz" with its one line and its count (on a phone too), opening to five groups — Reizen, Skat, Spielen, Mitzählen,
  Null — each name (`panelLabel`, slate) on a `page` band under a `hairline`, then its exercises as the other cards' lines,
  each under its kind's title in `meta` rather than a number; a kind's name in the address opens the Quiz and stops at that
  kind's first line under the header. The three coloured heads' words are `onColor`, their line and count `onColorSoft`, their
  number white with the colour's digit. Under the cards, small `info` links to the rules. The bidding practice
  (`bidding-practice-page.tsx`, SKATGO-149) is a Skat-Tricks exercise's page without the way back: the H1 with the place
  in the run beside it, "1/600" in the same type in slate (SKATGO-150, 「上面那个单列进度的行不要」), and beside that the
  header's round white button with lucide's `LayoutGrid` (SKATGO-156) opening "All questions" in the cheat sheet's `Modal`:
  every question as the Skat-Tricks levels' tiles, the one shown ringed `go`, a mistake not yet put right on `badSoft` in
  `bad`, the ones not reached yet slate and shut — the questions run in order from the first, any before can be opened
  again (「最好不要让用户能选择后面的题，要从1题开始按顺序做，但是能回到之前的题」); then the white card —
  "You sit in middlehand" in the question's type (`prompt`, navy; SKATGO-150: 「不要小字，要和how high do you bid同一字体」) with
  the cheat sheet's link at the line's right, on the same line on a phone too, no icon (`appLink`, `info`, "Bidding cheat
  sheet" / "Reiz-Spickzettel", on a phone "Cheat sheet" / "Spickzettel" so the line holds; SKATGO-151, SKATGO-156: 「bidding cheat sheet前面的图标去掉，要和you sit in forehand在同一行」), the ten cards as big as the hand at the table, in one row (`Fan`, `lg`, `row`; SKATGO-109 「最好和手牌一样大」)
  over a `hairline` rule; then the two steps of SKATGO-151, each a `Choice` that marks right and wrong at once: "What do you
  play?" with ♣ ♠ ♥ ♦ Grand Null two by two, on a phone too, and "Pass" last, alone on its row; and, unless the AI passes, over a `hairline`
  rule "The AI plays Diamonds ♦. How high can you bid?" with three numbers (four for a Null), two by two. Once both are answered, the
  verdict `Panel` as an exercise's — "Right!" with its check / "Not quite." with no red cross (SKATGO-151, 「不要红叉那个图标」), then a
  paragraph per step: the contract (trumps per suit and the
  cheat sheet's rule), the bid ("**Up to 18:** Without 1 (♣B not in your hand), plus 1 for game = 2, × 9 = **18**."), and when
  wrong, the contract chosen and the number chosen, a paragraph each — and "Next question" as the one `go`. The cheat sheet is the site's `Modal`:
  its seven sections one under another, each heading `appBtnStrong` navy over `appText`, the point count a plain table of
  `hairline` rows. A guest's third question is the ladder's gate in the card's place (SKATGO-112: no lock), its line the
  reason to sign in and nothing more, "Save your mistakes and get better." (SKATGO-150). Once anything is answered, a second
  white card under it: "Your stats" (chess.com's and Funbridge's word; 「your biding这个词不好」; `prompt`, navy) with
  "n answered" (`appText`, slate) at the right, then three rows, one per outcome of the two steps (SKATGO-154, the human: 「问题是item太多了，名字莫名其妙，百分比倒没啥」) —
  "Right", "Wrong contract" (step 1), "Wrong bid" (step 2) — each over a `hairline` rule, the name and its share
  (`appBtnStrong`) at the two ends, the three adding up to 100% (the folded "Mistakes" of SKATGO-150 is gone: the mistakes are
  red in "All questions", SKATGO-156). No bar, no colour of its own (SKATGO-150: 「不要花哨，不要垃圾重复文字」).
  Under it, as under the Skat-Tricks, small `info` links to the bidding table and the rules, and under them one small slate
  line saying what the page is, for its search entry — at the foot, never a lead under the title (SKATGO-135, 「这个副标题删了」). An open-card
  endgame's page (`tricks-exercise-page.tsx`, `open-endgame.tsx`) is the game's full-screen table (SKATGO-111,
  the human: 「打牌界面那种效果，各种尺寸屏幕都刚好全屏」): no site header, every hand open, the opponents' cards
  as big as the learner's (`stage.openStack*`); at the top, in the info board's place and make, a board with
  the puzzle's place ("Aufgabe 1 von 20"), the H1 ("Karo · du bist Alleinspieler") and the learner's side's
  points against its goal as a `ProgressBar`; the settings in the felt's top left corner and the way out at
  the top right, both white round buttons; no side panel, hint or words line. Once the game is
  decided, a white dialog over the table: "Gelöst!" with the key card, or "Nicht gelöst" with the mistake and
  the card that would have won; "Nächste Aufgabe" (`go`), "Warum?" (the reason, only when asked) and "Noch
  mal" (`quiet`). For a guest from the third puzzle the table waits under the sign-in dialog, an invitation
  with no lock (SKATGO-112). An
  article of the Skat-Tricks is SkatGo's post in the forum and reads as any post: its headings, short
  paragraphs and links, each trick a numbered sub-heading, the ways into the daily tournament and to the
  exercises as links; nothing outside the forum links it (SKATGO-120, the human: 「就放论坛里」). The course lists the advanced course
  and the exercises as option cards under the lessons (SKATGO-234). Hard hands (`challenge-page.tsx`, SKATGO-248) is the
  advanced course's column: the H1 and a lead, then its six kinds (SKATGO-249: five until then) as cards with a stage
  (SKATGO-249, the human: 「这个页面不要全部白色……大胆设计，要美观」, and not the front page's colour tiles: 「和home页面的四个卡片太像
  了」): the card's top in one of the table's six contract tints, a kind each, and on it a typical hand of the kind (SKATGO-250,
  the human: 「每个图片，用德国传统花色，直接显示一手典型的牌。也不用曲线排列，就像游戏里手牌那样横向排列即可」): ten cards in the
  German-suited deck whatever the settings say (`deck` on `PlayingCard`), sorted for the kind's game, in one row with each
  card a step past the one before and only their upper halves showing above the stage's edge (`handPicture*`, the human:
  「其实显示上半部分即可」, 「给我看看半张的」) — centred with the tint at its sides, on a phone from the left and running past
  the right edge — the one Unter among the trumps, a Null's gap, Schneider's four Unter; under it the title (`optionTitle`), the line (`optionDesc`) and at its foot the progress, "12 of 30 passed"
  (`meta`, slate) over a `ProgressBar` — each opening its first deal not passed at `/hard-hands/play`, then links to the Skat Tricks and the advanced course. Its table
  is the whole screen, free play's table — the bid 18 on the board, the deal "n of 30", no auction in the panel: over the skat
  step one line, "Dein Spiel: …" (the Schneider kind's "Dein Spiel: …, Ziel Schneider", SKATGO-249), and only "Skat aufnehmen", then the discard; the result with the AI's run of the same cards, its foot — for the Schneider kind first one line, "Schneider geschafft: 94 Augen" or "Kein Schneider: 72 Augen, 90 nötig" (SKATGO-249) — "Nächstes Spiel" (`go`) and "Dasselbe Blatt noch mal"
  (`quiet`). The advanced course's page (`advanced-course-page.tsx`) is the
  course's in small: its H1, one line on whom it is for, and its lessons as the course's option cards (title, promise, minutes,
  stars once done); an advanced lesson's page is a course lesson's (`lesson-page.tsx` `AdvancedLessonPage`): the H1, a kicker
  "Fortgeschrittenenkurs, etwa 4 Min.", the promise, the player, the ways on ("Alle Lektionen des Fortgeschrittenenkurses") and
  the folded whole text; its end screen leads to the next advanced lesson or back to the advanced course. The header and the footer link the Skat-Tricks' page, and the table's rules panel links it in a new tab, so a game is never left
  behind. A lesson starts playing at once: under its title only a
  one-line kicker and the lesson's promise, then the lesson, which keeps its "back / continue" bar
  sticky at the bottom of the screen; then its ways on: the next lesson, its section of the rules, and
  all lessons. No open text stands under the lesson (SKATGO-161, the human: 「让教程页面下面的大段垃圾文字去掉」 —
  SKATGO-52's "Kurz erklärt" / "In short" is gone): the server renders the lesson's first teaching card in
  the player's own frame (`lesson-frame.tsx`); under the links, last and closed, a native `<details>` "Read the whole
  lesson" / "Die ganze Lektion zum Nachlesen" (its summary the links' `appBtnStrong`, `info`) holds the lesson's own
  words step by step — a teaching step's title and paragraphs, an exercise's question and the explanation of its
  answer, no cards — which is what a search engine reads of the rest (SKATGO-199, the human: 「即使补，我希望也是能折叠的」). A lesson's last
  exercise is its final challenge, "Abschlussaufgabe" / "Final challenge" (`panelLabel`, slate) over it,
  and its done screen says what the learner can now do, "Jetzt kannst du: …" (`appText`, navy), over the
  stars' line.
- **A private table's page** (`friends-page.tsx`, `/with-friends`, SKATGO-61): its H1, one line (`landingBody`), and
  the cards of SKATGO-163 — option cards, `optionTitle` over `optionDesc`: "Neuer Raum" with its `go` button, and "Raum
  beitreten" with a six-digit field (the phone's number pad) and a `quiet` button; while the account is in a room, the
  one card "Raum 482 917" with its `go` way back. A guest's tap opens Clerk's window, and what was tapped goes on once
  signed in. How a room goes and its rules are on About SkatGo (SKATGO-134). A room's own page (`/table/<number>`):
  its waiting page, the table, or one line — signing in first, or why the room cannot be entered — with its ways on.
  The waiting page is one white panel on the felt: "Warten auf Mitspieler" (`optionTitle`), "Raumnummer" (`infoLabel`)
  over the number (`landingHeading`) and "Link kopieren" (`quiet`, "Link kopiert" for a moment), one line to share it;
  the three seats, one grey row each — "Du", a name, "Lina (KI)", or "Wartet auf einen Spieler …" (slate) — the
  host's marked "Gastgeber" (`Pill`), and for the host a small `quiet` button per seat: "KI spielen lassen", "KI
  entfernen", "Entfernen"; then the host's "Spiel starten" (`go`, block, large), disabled with one slate line until
  every seat is taken, or for the others "Warte, bis <Name> das Spiel startet"; and "Raum verlassen" (`quiet`, block).
  At the table, the top right button is the table's — the people at it (lucide `Users`; lucide's tables are
  spreadsheets, and not a card, SKATGO-165), where other tables have the way out (SKATGO-163) — and its menu holds the room: under "Weiterspielen", "Raum 482 917 · Link kopieren" (`quiet`), which
  copies the room's link and reads "Link kopiert" for a moment; for the host, "<Name> entfernen" (`quiet`) per person;
  and "Raum verlassen" (`stop`) — removing and leaving each asked once more; under the number, "Statistik" (`quiet`,
  SKATGO-165) opens a dialog over the table — "Statistik" (`dialogTitle`) over a score sheet (`small`): the names once,
  in the board's order (left, "Du", right), then one row a finished deal under a hairline — its number, the game ("Pik ♠
  Hand", "Eingepasst"), each seat's points, the declarer's bold, pale where someone else sat that deal — then "Gesamt"
  (`smallBold`) under a heavier line, and "Weiterspielen" (`go`, full width) at its foot. The
  board's deal line reads "Spiel 3", where free play reads "Spiel 3 von 6". At a deal's
  end, the way on, once pressed, reads "Warten auf <Namen>" and takes no tap. Nothing of the room stands on the felt. A newcomer waiting for their first deal reads one line over the felt: "Du spielst ab dem nächsten Spiel mit".
- **The big Skat sites side by side** (`compare-page.tsx`, `/skat-sites-compared`, SKATGO-228): a column as wide as the
  front page's (`dims.landingColumn`) — the H1 and a lead; a `color.surface` box with a `hairline` border, its title and line
  beside one large `go` button to the front page (stacked on a phone), at the top, after SkatGo's screens and near the end; the matrix, a
  `<table>` in a bordered box that slides sideways only on a phone, the provider's name column staying in view, SkatGo's row on
  `goodSoft`; SkatGo's four screens in a row of four (two on a phone) with a bold title and a line under each, then a list; a
  guide of four short parts and the providers' portraits, each in two columns (one on a phone), a portrait a bordered box with
  its name, operator, a paragraph, each criterion it states as a line with its name in bold, and a list — no link away to
  the provider; the questions; last two `note` lines in `slate`, the second ending in a link to the imprint. No other provider's
  picture or logo.
- **A Skat brand's page** (`brand-page.tsx`, `/skat-sites-compared/<brand>`, SKATGO-229): the reading column — a plain `info`
  link back to the comparison above the H1, the H1; the brand in a paragraph beside the screenshot of its start page in a
  `hairline` frame with its source in `note` under it (two columns, one on a phone, SKATGO-230); a `goodSoft` box "Bei SkatGo:
  Seite öffnen und losspielen" with SkatGo's free-play table as it opens, full width, three numbered steps, a bold line and
  one large `go` button to the front page;
  what the brand offers as bordered `color.surface` boxes, two to a row (one on a phone); a three-column `<table>` of the
  criteria, the brand's column then SkatGo's on `goodSoft`; its questions; the box again, the link back, and the two `note`
  lines. Each portrait on the comparison ends in an `info` link to its brand's page. The side-by-side table opens with
  playing without signing up. No other picture of the brand, no link away to it.
- **About SkatGo** (`about-page.tsx`, `/about`, SKATGO-134, the human: 「所有seo的都专门做seo页面」): one reading column —
  the H1, then three sections under `optionTitle` headings: the questions people ask (`lib/faq.ts`, also the page's
  FAQPage), each question bold over its answer; "Tägliches Skat", how the deal of the day and the six deals are played,
  scored and ranked; "Private Tische", how a table is opened and played. Each section ends in plain `info` links to
  where it is played or learnt. Last "Empfohlene Seiten" / "Recommended sites" (SKATGO-198, the human: 「不要写朋友」;
  on this page, not in every page's footer): 32karten, pagat.com, DSkV, The Checker Maven, each its own picture in a
  24px square (`dims.badge`, `radii.tag`, `hairline`, on `imageDim`), then its bold `info` name, opening in a new tab,
  and one line on what it is. Last "Featured on" / "Bekannt aus" (SKATGO-203, the human: 「about页加上featured on英国这个协会……home页不动」),
  in the same shape: the British Skat Association, with the Union Jack as its picture (it has no logo), opening its list
  of Skat servers, SkatGo first (weddslist.com/skat/servers.html). The front page carries no outside link.
- **The record of play** (`profile-page.tsx`, SKATGO-128) is a sub-page on the grey page in the reading column,
  noindex: its H1, "Dein Skat-Profil", and one-line lead; for an account then its own (`profile-me.tsx`, SKATGO-232): its
  avatar, round, `dims.avatarProfile`, beside one line on what it is ("Dein Bild im Forum.", `meta`, slate) and two
  `quiet` buttons, "Neuer Avatar" and "Bild hochladen" (the file chooser, JPG, PNG or WebP), a refused file or a failure
  one `small` `bad` line under them, a new look after an upload the browser's own question first; under it the nickname
  as the settings had it (its `small` slate capitals label, the field and a `block` "Speichern", a refusal in `bad`);
  then, when there are any, "Erwähnungen" (`optionTitle`) and the latest twenty as lines under `hairline`s, each a
  link to the comment (or post) it is in, `space.x12` in from both sides: the writer's avatar (`dims.badge`; SkatGo's logo for SkatGo), "Anna hat dich in
  „Titel“ erwähnt" (`smallBold`), one line of the text (`note`, slate) and the day and time (`meta`, slate), led by "Neu"
  (`smallBold`, `stop`) while unseen, each line cut with an ellipsis. Then, for a guest who has not played a `go` "Anmelden und Profil
  ansehen" opening Clerk's sign-in; with no deal yet a white card saying so, with `go` to the tournament and `quiet` to
  free play. Then every game (SKATGO-182, 「历史可以放在打开的页面的顶部，默认折叠（不登录时，那就不折叠，因为就这一个）」) in a white
  card: headed "Deine Spiele (412)" (`optionTitle`): for an account folded, the heading the line to tap with a chevron, as the
  earlier weeks open; for a guest open, followed by one line on what signing in keeps and the `go` "Anmelden". A row a game,
  newest first, over a `hairline` (SKATGO-189): the game in words, a suit game without its sign ("Herz", "Grand Hand", `appBtnStrong`, navy; 「这里不要再显示红心等符号了」), or
  "Eingepasst" in slate; their part as one against two (SKATGO-191, 「同意你的推荐。那就不要显示列头，也不要显示declearer，defender这些字样了」):
  where they declared — alone against two — lucide's `Crown`, outlined in navy at the header icons' size (「可以，那就只做庄家，
  防就不做了」, 「你还是他妈的用拍卖锤子图标吧，别太大，透明就行」, then 「还是用刚才那个王冠吧」; a letter would read as a card's, D the
  Dame); nothing where they defended or all passed — no word in the table, "Alleinspieler" only for a screen reader; their jacks, then aces, then tens, each by suit (♣♠♥♦), as text with each suit in its colour
  (`appText`, navy), the three kinds a little apart, a dash for none and nothing where the deal's cards are not kept; the day
  ("12. Nov.", `meta`, slate); "Nochmal" (`link`, `info`, underlined), which plays it again — for a guest opening Clerk's
  sign-in first (「想点此处的复牌，必须登录」), the game going on once signed in; and the score less the AI's (`appBtnStrong`),
  signed, never `good` / `bad`. Where there is room the rows are a table, one line a game in that order but "Nochmal" last, after the difference
  (「详情表里，replay放在最后一列」), its columns lined up
  the signs in a column of their own, in its middle, under a `meta` head ("Spiel" — "Contract" in English, as at the table —
  and "vs. KI"; the signs' and the cards' columns without one — 「第三列的列头很sb，删掉」); on a phone a game is two lines (SKATGO-192, 「合约，庄，手牌，放第一行，要溢出就放三个点截断手牌。第二行放日期，差分，replay」):
  the game, its sign and the cards, cut with an ellipsis when they do not fit; then the day at the left and the difference and
  "Nochmal" at the right, under a head of "Spiel" and "vs. KI". Twenty rows, then a `quiet` "Mehr zeigen" for twenty more.
  `/replay` plays the game again as `/daily/replay` does: the full-screen table, counted nowhere, its result's foot "Dieses
  Spiel nochmal spielen", its close back to the profile; a free deal with free play's power-ups.
  Otherwise, for an account, a line of how many deals on how many days, and under it the last day against the days before ("Zuletzt
  −22 pro Spiel gegen die KI, davor −31: ↑ besser als zuvor", → or ↓, in navy, never `good` / `bad`); then a white card,
  "Du gegen die AI" (SKATGO-169, the human: 「profile里应该显示你这个表格，然后对手就是AI」): under the You and AI tags, for the same
  cards, the win rate, as declarer, how often declarer and as defender, each a whole percent (`appBtnStrong`) over what it
  counts (`meta`, slate), and the points per deal; a `meta` note that all-passed deals are left out of the percentages; under it,
  "Woher der Unterschied kommt" (`gapOf`): in the same game as the AI, the player's card points against its, per deal, and how much of the
  gap comes from not playing the same game — bidding and choice of game — each row left out where it says nothing; then a white
  card, "Dein Niveau gegen die KI" (SKATGO-182, the human: 「这里的day by day去掉，然后曲线还换成那个平滑曲线」, 「应该是每个deal是
  一个点，就像本来显示在首页卡片上的那个chart一样」): a point a deal, the average per deal against the AI over the latest 30 deals
  up to it, each averaged again with the seven either side (`rollingByDeal`; 「平滑点」), drawn as the home card's line was —
  one smooth monotone cubic (`smooth-path.ts`) through at most 40 of them, `progressCurve` thick, in `info`, a single deal as
  its dot — over an axis (「纵轴也要有」): the highest, middle and lowest value at the left (`meta`, slate), each with a
  `hairline` across, the zero line `slate`; the first and the last day under it and "Immer über die letzten 30 Spiele" between
  them (`meta`, slate), and one `meta` line on how to read it (「必须一针见血」): "Über 0 warst du auf denselben Karten besser als
  die KI, darunter schlechter." (no per-day list, SKATGO-169: 「Per day 这个不用显示」; no weeks' analyses since SKATGO-232). For an
  account, last, "Konto löschen" (`link`, slate). The line of the last day against before stands under a finished tournament's heading, with the link to the profile.
- **A shared result** (`shared-page.tsx`, SKATGO-132), `/d/<code>`: the H1 "Kannst du das schlagen?", a line of its
  day, a white card with the table's three scores — the shared one ("Zu schlagen") marked `goodSoft`, the declarer's
  name followed by an `amber` pill ("Alleinspieler") — and the one `go`, "Dieses Spiel spielen · 2 Min.", with a line that it is practice and a link to today's; its practice
  table is a full-screen table, and at its end a white card with the player's score and the shared one.
  The card picture (`multiplayer/src/card.ts`) is the same on white: the logo with "SkatGo.com" (「logo文字后面加上.com」), "1 deal today · 2 min" as the site's green button with the day beside it (「1 deal today 这个字应该强调……否则看到的人不知道能要打几副」), the score large, the three
  scores with the declarer's yellow badge, "Same cards – what will you score?" (German "Gleiche Karten – wie viele Punkte holst du?", the human: 「不要说can you beat me，应该说试试你能得几分」).
- **The forum** (`forum-page.tsx`, SKATGO-118) is since SKATGO-231 plain lines — one list since SKATGO-247, two from SKATGO-234 — in the lobby design, in its colours
  (the human: 「我希望极简形式的……列表不要做成卡片」, then 「颜色要丰富一下，还要用skatgo的设计系统……不够彩色和鲜艳」): a sub-page on the
  grey page in the reading column. A list: the h1 "Forum" (`landingHeading`, navy) with the one `go` button at its right —
  "Sign in" for a guest, "New post" for a player, which opens the composer in a white `option` panel (the title, the
  text, "Publish" `go` and "Cancel" `quiet`; no section to choose since SKATGO-247); for the official, the open reports in
  the same panel; no tabs (the lists' tabs, "Announcements" and "Discussion", went with SKATGO-247); then the search field (`TextField`) and, beside it,
  "Newest" and "Most active" as `toggleLook` pills; then the posts in one white `option` panel as lines under `hairline`s,
  never cards of their own — the post's own picture (`dims.avatar`, round: DiceBear's Avataaars of its title as written, as E
  on SKATGO-231's comparison sheet — its hair colours, beards and glasses now and then, only calm mouths, eyes and brows,
  every skin tone (SKATGO-233, the human: 「人是哭的，嘴里流绿水的……就用你现在给我看的图片的这一套，肤色也不限制」) — on soft tints of the site's colours, `avatarGrounds` in `constants.ts` — the human: 「每个帖子都根据标题自动生成一个
  这样的图片」, 「我觉得E比较好」, then 「风格改的太沉稳了，你就用E的标准默认风格吧」; no logo, 「我发的帖子，都用skatgo的logo，不好看，太重复了」), the title
  (`appBtnStrong`, navy, `info` under the pointer, the link covering the line), the author (navy, SkatGo in `go`) and day
  (`meta`, slate), one line of its text (`note`), and at the right the players who commented — up to three of their
  avatars, the same as their author lines, `dims.badge`, each over the one before by `dims.avatarOverlap` in a
  white ring — and the comments' count with
  lucide's `MessageSquare`, `info` once there are any; nothing found, one line; at the foot the line on what the forum is for (`note`, slate). A
  post: the breadcrumb "Home › Forum" (`info` links, as the structured breadcrumb; "Forum › Discussion" with the list's mark until SKATGO-247); the post in a white card — the
  title (`landingHeading`), the author's line (a player's avatar — their uploaded picture, the look they drew, or else the picture of their name
  (SKATGO-232) — `dims.badge`, or for SkatGo its mark — lucide's `Megaphone` white on `tileNavy` in a `dims.badge`
  square with `radii.tag`, the announcements' mark until SKATGO-247; name, day), the
  text and pictures (`ForumBody`), and its actions: "Reply" (lucide's `Reply`, `info`) and small bare icon buttons
  (lucide's icon in `slate`, `navy` under the pointer, no circle or line, a `dims.iconButtonSm` hit area and a `page` ground
  while what it opens is open; SKATGO-234, the human: 「举报和屏蔽的按钮太大了，很丑」) — report (`Flag`; the human: 「举报按钮一定要小，目前太大」), delete (`Trash2`), the
  official's hide and show (`EyeOff`, `Eye`) — and "Let search engines index it" (`quiet`), a choice opening its reason
  or question under them; then the comments' count (`optionTitle`) and
  one white card of the comments under `hairline`s, each with the same author line, text and actions, the comment box
  last, into which "Reply" writes "@Name " and puts the cursor (the human: 「点回复时自动at即可」). The translation's small
  line and its "Show original" stay as SKATGO-124 has them. Dates are the day in UTC, the same on the server and in the
  browser.
- **The League** (`league-page.tsx`, `league.tsx`, `/league`, SKATGO-204): a sub-page on the grey page in the reading column,
  noindex: its H1 "Ranglistenspiel" / "Ranked match" and its tab title "Skat-Ranglistenspiel – von Bronze bis Legende" (SKATGO-210, the human: 「页面标题也不要用league了」; "Liga" before), then for an account its League as the front page's League tile is (the human chose it from two:
  「我选A」) — `tileNavy`, `radii.tile`, `elev.tileNavy`, white words: lucide's `Trophy` at `icon.tile` and "Gold-Liga"
  (`homeTileTitle`); then two large numbers (`homeCardTitle`), the coins first with lucide's `Coins` (the human: 「没显示该玩家
  的总金币数」), "Münzen" and "+100 heute" beside it on the same line, and the League points without a sign with
  "Ligapunkte" beside them on theirs (SKATGO-220, the human: 「全部放在同一行……只有屏幕窄到实际放不下时才允许换行，不要横向溢出」;
  under the numbers before), and the two lines under them, "Aufstieg bei 2000 · Abstieg bei 0" (`appText`, `onColorSoft`; SKATGO-237's lines, 3000 from SKATGO-219; SKATGO-217, the human: 「你不用给分差，只用说明这个0和
  2000就行了」 — the lines, never the distance to them) — each only where there is one, none up from Legend and none down from
  Bronze; the `ProgressBar` from the relegation line to the promotion line (none in Legend); then the one `go`, "Spielen · 15
  Münzen" — "Suche Mitspieler … 5" on it while it waits, counting the five seconds down (the human: 「等待时要有个倒计时」), the number gone once they are up, disabled with one line when the coins are too few ("Zu wenig Münzen –
  morgen gibt es 100 dazu.") — or "Zurück an deinen Tisch" while its table runs. A guest's card is one line and the `go`
  "Anmelden". Above the card, right under the H1, "Was ist die Liga – und warum macht sie Spaß?" as an underlined `info`
  link line (`appLink`, lucide's chevron after it) closed until tapped (the human: 「改成一个折叠卡片，默认折叠……必须精简，要
  考虑到大部分玩家没耐心。可以用bullets」, 「用蓝色链接字就行，不用单独做大卡片」, then 「放到页面标题的下面得了，别放那个卡片里
  了」), opening four short bullets (`appText`, `navy`): the tiers, each deal's points, up and down, the coins. Under the
  card "Ligen" (`optionTitle`, on the page): the seven as a row of picture cards that scrolls sideways
  (the human: 「tiers最好做成横向滚动的carousel，然后玩家当前位于的段位在最左侧。要用彩色卡片，背景是档位的图片」) — Bronze to
  Legend, each card snapping to the left edge, the player's own scrolled there on opening and tagged "You"; a card is
  `dims.tierCard` wide (the next one showing at the edge) in `homeCard`'s shape, `radii.tile`, `elev.option`, its own
  flat picture edge to edge (`public/league/v2/<tier>.webp`, its sparkles and its own deep colour, and the same emblem as
  the tier's badge — SKATGO-213, the human: 「tiers的卡片上的图标你忘了改了」: the medal three times — Gold's ribbon a deep crimson, both on the card and on its badge, since the red
  vanished on the orange card (「gold的不行，那个红色带子在橙色背景上看不清」) — the teal shield, Ruby's gem — the diamond's
  drawing in ruby red on a deep wine ground, its sparkles white (SKATGO-252, a shape shared as the medals share theirs) — the
  darker diamond, the glowing orange cup), the tier's name (`homeCardTitle`) and its fee (`appText`, `onColorSoft`) white at its bottom left; then, once
  anyone has played, "Liga-Rangliste" (SKATGO-206, the human: 「这个榜单就放在liga页面下方，每个人名旁边都要有一个联赛的logo，
  最右边是分数。最左边是总排名」) as the XP board's rows — the rank at the left, the tier's badge (`public/league/v2/badge/<tier>.webp` — a changed picture goes into a new folder, since the
  service worker shows a device's kept copy first, SKATGO-213 —
  `dims.badge`: the emblem alone, off its colour and without the sparkles, no corners — SKATGO-212, the human: 「金银铜都要铜牌的那个样式，
  就是颜色变了，然后传奇用奖杯，钻石稍微深一点颜色」: Bronze, Silver and Gold the bronze picture's ribboned star medal in its own
  metal, Platinum the shield in the tier's own teal with a white star (「铂金不好看，和银色也重叠了」), Ruby the diamond's gem in ruby
  red (SKATGO-252), Diamond the diamond a shade darker, Legend the gold picture's cup in orange with a shine on its bowl and a soft orange glow
  behind it, the cup at 90% to leave the glow room (「奖杯能换颜色吗，比如橙色带光的效果的？」, then 「b，稍微大点」)) by the name, the points at the right — the
  player's own row marked; the first 100, and the player's own row after a "…" when it is further down. A League table (`/league/play`) is a full-screen table as a private one,
  its board "Spiel n", its top right button the way out, whose "Tisch verlassen" leaves the table (the deal on it played out
  for the seat, and lost for the player, SKATGO-206), no Lina and Noah faces (the seats are people's); each deal's result is free play's, its first line the
  deal's League points (SKATGO-205: "Ligapunkte +86" as the XP line's pill, Seeger-Fabian against the table since SKATGO-216 — `go` on `goodSoft` won, `bad` on `badSoft` lost,
  `slate` on `page` at 0 — then why — "Dein Spiel gewonnen", "Den Alleinspieler
  geschlagen", "Dein Spiel verloren", "Der Alleinspieler hat gewonnen", "Alle haben gepasst", "Du hast den Tisch verlassen"
  (a deal not seen to its end, SKATGO-206) — and, when it moved the player,
  "Aufstieg in die Gold-Liga!" / "Abstieg in die Silber-Liga.", or when the coins are too few for the next, the coins line),
  then the XP line and the AI's game; its foot the next deal and under it "Tisch verlassen" (`quiet`, SKATGO-208, the human:
  「联盟打牌结算界面，下一局下面要有个退出按钮。然后右上角的圆形，在结算时就不要显示了」), or "Zur Liga" when the player moved or
  cannot pay; while the result shows, the top right button is not there. Leaving the table, by any of these, puts the League
  page in the table's place in the browser's history, and a table address with no table to come to — closed, left, or
  opened on another device — goes straight to the League page the same way, with no "table closed" page (SKATGO-209, the
  human: 「点返回按钮，跳到 this table has closed. 页面……特别影响体验」). The League
  card's button reads "Spielen · 5 Münzen pro Spiel" in Gold, the tiers' cards "4 / 4 / 5 / 5 / 6 / 6 / 6 Münzen pro Spiel" (SKATGO-240, Ruby's since SKATGO-252; 4 in each from SKATGO-235), the coins bullet one sentence, "Jeden Tag gibt es 100 gratis, sparen kannst du bis 200." (SKATGO-240, the human: 「文案不要啰嗦」), the bar runs from 0 to 2000 in every tier but Legend (SKATGO-237; 0 to 3000 from SKATGO-219, 0 to 2000 from SKATGO-217, −1000 to +1000 before, −20 to +30 before that), the board's points without a sign.
- **The tables** (`/play`, `/daily/play`, a private table, a League table since SKATGO-204, and an open-card endgame's page since SKATGO-111):
  the felt fills the screen and never scrolls;
  nothing to read sits below it, and none is a search entry page (noindex) — the human, SKATGO-69, for a
  standard web-app table. Free play's search entry is the front page.
- **What a table says** (SKATGO-134; the line is hidden while it has nothing to say, SKATGO-143): the course's tables — its own and lesson 11's — explain every
  step as before. A real table (free play, the daily ones, a private table, a shared deal's practice) says at most one
  short line, the buttons the rest. In the bidding it says whom the player bids with and what an answer means, as the
  course does (SKATGO-141, the human: 「叫牌时的文案删除太多，你给我恢复点」): on the speaker's turn "Du reizt Lina – sag den
  nächsten Wert oder spring höher."; asked to hold, "Lina fragt dich: „18?“" with "Ja (ich halte 18)" / "Passe"; no line
  before the skat is picked up, while putting two away or while playing; forehand alone, "Beide haben gepasst – spielst du 18?"; the
  contract picker only "Kein Spiel erreicht 18 – das Spiel ist verloren." or that the chosen game cannot be announced; a
  wrong card, "Bedienen: spiel Kreuz♣."; after a deal, the result's own words (**A deal's result** below).
- **At the table**, the speaker in the auction may jump (SKATGO-87): "Höher …" (`quiet`) opens, under it,
  one row of every higher number on the ladder in pills (`toggle`), scrolling sideways so the hand stays
  in sight on a phone; a number is picked first and named with the main button. While a move of the
  player's is on its way to the server, the table shows no move buttons, so none hangs there dead
  (SKATGO-100). After a free deal, in the result's foot, the next deal over `quiet` "Replay this deal" (SKATGO-170); a deal played
  again keeps its number, says so while it is played in a dark pill in the middle of the frame, under everything on the table (SKATGO-171, "Replay – this deal doesn't count"), and its result's first part is
  headed "Replay – not counted", without a Total row. Free play's table shows
  its round in the strip as the tournament does, "Spiel n von 6 · gesamt X"; after the sixth deal the
  round's result takes the felt's place: a white panel with its `VsAiTable`, "Neue Runde" (`go`) and
  "Tisch verlassen" (`quiet`) (SKATGO-88). Lina's and Noah's table talk (SKATGO-142) is a white speech bubble (`radii.panel`,
  `elev.option`, `appText` in `navy`, the speaker's name in `appBtnStrong`) beside the speaker's face on every screen,
  level with its top and 8px from it (`stage.talkBeside`, at most `stage.talkMax`; with the faces off, where the face
  would be) (SKATGO-157, 「泡泡要始终从头像的同水平线的位置发出去，挨着头像」). As in a comic its tail points out of its side
  at the speaker's face (SKATGO-148, 「像漫画一样，用哪种有箭头的泡泡，指向说话人」). One thing at a
  time (「按顺序来显示这些信息」): it waits while the table asks for a tap — a claim laid open, a trick to collect — or shows
  a hint or a refusal. It comes once the table has shown the moves it is about and stays
  until the next tap anywhere, which still does what it does (the human: 「最好让用户点一下屏幕再给让这个泡泡消失」); in its
  corner the blinking hand of a trick's tap (`dims.talkHand`, half of `tapHand`). A line later than seven seconds after
  its question is dropped. The daily tournament's tables, its six deals and the deal of the day, show it the
  same way (「锦标赛也加进去，1deal和6deal都加」). The settings carry the switch, "Tischgespräche" — "Lina und Noah reden am
  Tisch", on by default, as the sounds' switch.
- **Lina's and Noah's faces** (SKATGO-147, the human: 「给noah和lina的牌的上方，加两个头像，一男，一女……有点搞笑的的风格」):
  on every table where they sit — not a League or private table, which show their opponents' own pictures there (below), not an exercise's open-card board — a cartoon face above each
  one's stack at the felt's edge (`stage.face`, `faceTop`, `faceInset`) — on a wide table higher, in the felt's corner
  beside the info board and under the way out, clear of a hand laid open; on a phone a hand laid open long enough lies
  over the face, never under it (SKATGO-148, 「头像位置往上面移动一点，这样就不当着亮的牌了」) — from `app/public/faces/`, each on a square with rounded corners (`radii.panel`) as large as the picture
  (SKATGO-148), dark and see-through, the info board's `color.board` (SKATGO-155, 「白框不要了，太显眼了」,
  「暗色透明的阴影方块」): Lina a friendly woman in
  red with a light-blue scarf and brown-blond hair (SKATGO-148, 「目前的攻击性太强……衣服红色，围巾浅蓝色，头发棕黄色，皮肤白一点」),
  Noah a man in blue (「暗红和蓝……不是海军蓝」, so neither melts into the felt), in the flat sticker style
  the human chose from five. Three faces each — neutral, laughing, sulking: the bidding's winner laughs until the
  first card; a finished trick makes the side that took it laugh and the other side sulk, by
  side as Skat scores, the other way round in a Null (「null是反过来的」) (`faceOf`); at the deal's end the side that won laughs and the other sulks, the declarer against the two
  defenders (「最后谁赢了也要笑，和不高兴」); a laugh or a sulk lasts 1.5 seconds
  at most, then the face is neutral again (SKATGO-148, 「最多持续2秒……就要自动复原」). Faces 92u and 69u (「头像太小了，需要增大」, then 「头像有点大，应该小点」 and 「手机上65吧」). They take the room the table leaves
  and never move the frame where they fit (SKATGO-158, the human: 「方框只是背景板……让它垂直居中和横向居中，时为了好看，不到迫不得已，
  禁止动这个背景板」). In landscape a face stands beside the board. In portrait it stands under the board's foot
  (`tableBand.boardFoot`), 4u above a ten-card stack. Only where a face does not fit does the stage move down, by
  what the face lacks, and the table gets a little smaller so the hand still fits. The table's geometry does not
  depend on the faces switch. A League table (SKATGO-238, the human: 「联赛时，我想把对方玩家的头像显示出来，就显示在free play的那个
  对应的地方」, 「不做表情吧，就头像不变」), and a private table since SKATGO-246 (「私人桌也显示对手头像」), puts its two opponents' own pictures in the faces' places, still — the face stored
  for them when they sat down (at a private table again each time they come back), or the drawing of their name, as on the boards; a private table's
  computer the drawing of its name, Lina or Max — whatever the switch says; a drawing
  there is square, with no ground of its own, on the box's dark square as Lina and Noah are, the person at 80 % with the
  shoulders at the box's foot (SKATGO-239, the human: 「头像背景……能否改为深灰黑色，像其他头像一样」, 「联赛里头像尺寸太大，
  请调小」); an uploaded photo fills the box. The settings carry the switch,
  "Avatare" — "Avatare von Lina und Noah am Tisch", on by default (「配置里要加上一个配置……默认是开的」), under the table
  talk's; off, the table stays exactly where it is. Two more sets (SKATGO-167, the human: 「再弄两套头像，一男一女，风格不同，然后
  设置页面可以看着头像选桌上的头像，名字暂时可以不变，可以男明用女头像」, then 「画风必须一致」): four more people, two women and two men,
  in Lina's and Noah's own flat sticker style (a young Indian woman: 「wavy改为印度风格的美女」; a man with a beard; a blonde office lady of about 35: 「fringe那个改为35岁左右的金发的office lady」; an older man in a cap, redrawn in SKATGO-168 as a lively, kind grandfather in a cardigan and bow tie — 「那个老头要画得
  精神点，慈祥点……你画的太懒洋洋邋遢了」; since SKATGO-168 a shrewd white accountant in glasses and a young Japanese woman: 「加一个带眼镜的精明会计师的样子，白人。再加一个日本美少女」), made as they were (Azure `gpt-image-2`; the style sample the only reference for the
  calm face, each person's face described on its own — 「你他妈的画的脸都是一样的」 — then the calm face for the other two; three expressions each, 192px WebP, `AVATARS` in `face.ts`). Under the switch, each seat's name over rows of four of all eight
  avatars' calm pictures, the chosen one ringed `color.go` as the card back is; either seat may wear any face, the names
  stay; only a face the player chose is kept, in this browser, for every later game; a seat never chosen wears the default
  — the office lady in Lina's seat, the accountant in Noah's (SKATGO-168, 「默认是office lady和会计师，用户自己选择ai头像后，要能
  保存下来，以后再打都还是这个头像」); a seat that still held SKATGO-167's stored default counts as never chosen.
- **Free play's power-ups** (SKATGO-177, `power-ups.tsx`): the hint's tab on the felt's left edge — the lightbulb in
  `color.hintTab`, over the drawer — stands whenever a power-up serves the moment and opens that one in a `Modal` under its
  name, nothing to choose (the human: 「不要让用户去选择了」). Win chances (bidding): a table — Game (its matadors under the name,
  `meta`, one line), Value, Hand, "Win at 22", the number the player would say or hold now — then one `meta` line on what the
  numbers are. The skat picked up, until the game is chosen: the same table with the twelve cards — no Hand column, "Win at"
  the bid won — and its `meta` line saying the chances are with this skat, then with the two picked or put away (two cards
  picked on the table and the lightbulb opened again: the chances with them). Card counter (play): a table, no points (「your side 几分这个不用显示」) — Trumps and each side
  suit, the cards still out (`appText`, navy; no count) and who is void: a name, "both" — also whenever nothing of it is out —
  or "—". The dialog keeps the result
  dialog's four levels (SKATGO-146).
- **The way out of a table** (SKATGO-96, the human: 「退出按钮……放到打牌界面上」): a white round button in the
  felt's top right corner, the size the assistant's launcher had (`dims.launcher`; the assistant is gone, SKATGO-130),
  on every full-screen table (not over a League deal's result, which has its own, SKATGO-208). It opens a small white menu under it: "Weiterspielen" (`go`), on free play "Neue Runde"
  (`quiet`, which asks once more: "Ja, neue Runde" `stop`, "Nein, weiterspielen" `quiet`), and "Tisch
  verlassen" (`stop`). The side panel has no way out of its own. The button stays over the table's dialogs,
  which start below it, and keeps to the felt beside a pinned panel; an open drawer covers it (SKATGO-100).
- **The info board** (SKATGO-100): what it shows stands nowhere else on the table — the side panel repeats none of it (SKATGO-177
  removed SKATGO-26's strip of pills there, the human: 「顶部四个方块里已经有的信息，谁又在抽屉里加了一遍？」, 「在本工单里全部删掉」). A cell's content never runs past its padding. Hand and Ouvert stand on
  the small line under the contract; a long name wraps, a small line ends in an ellipsis; the three running
  totals share the cell in equal columns, smaller on a phone (`infoTotal`) and smaller again once one has four
  digits (`infoTotalLong`). The points cell shows the deal's card points only (SKATGO-127's switch to the tricks taken is gone,
  the human: 「不要数墩模式了，要么是points，要么显示个横线 - : -」). Its heading reads "Points" in English ("Augen" in German),
  and the card points are hidden until the player opens the eye on that heading's line — the heading centred as every
  cell's is, the eye against the cell's right edge, always there; lucide's `EyeOff` / `Eye` at `icon.inline`,
  `onColorSoft`, the heading's line keeping its height — a single "—" standing for them meanwhile (「就一个横线就行」), and
  the choice stays in this browser (SKATGO-218, the human: 「放一个眼睛的图标……每个用户默认隐藏，这样他打牌时需要自己算分。然后如果他点了显示，则记住，
  以后都显示」, then 「标题要换成points，然后眼睛图标放在points旁边」, 「应该有对齐，不该直接跟着points」, 「这个图标要始终显示」).
- **A deal's result** (SKATGO-166, the human: 「以常玩的用户的视角，重要的在前面。信息不重复。不要用超过4种层级的字体。一个信息只出现在一个
  地方……红框和绿框里的东西不要塞太多」) is one dialog at a private table and at every table against the AI — the tournament,
  free play, lesson 11 — the course's own table keeping its teaching settlement. It is four parts, each its heading
  (`appBtnStrong`) over what it holds, a `hairline` between them (the human: 「分四段：本deal结果 / 如果AI打你的牌 / 偏差最大的一墩牌 /
  逐墩分析。四个标题，四块」): "Result of this deal", and against the AI "If the AI had played your cards", "Biggest difference
  from the AI" and "Every trick vs. the AI", the last its record folded under its heading, which is the line to tap. A
  private table has the first alone. Against the AI, where the deal counts (not a deal played again), the dialog's first
  line is the deal's XP (`DealXp`/`XpEarned`, SKATGO-172/173, 「经验值放在打牌结果页的第一行，不要单独做一个弹窗」), one row (「丑死了」):
  "+12 XP" as a pill (`appBtnStrong`, `go` on `goodSoft`; `slate` on `page` for a guest), why beside it, "Above the AI by
  23 · +2 own game" (a guest: "Sign in to earn XP", `slate`, then "Sign in", an `appLink` in `info` that opens the sign-in;
  SKATGO-177, 「这里也要显示简单的登录按钮，可以用链接」), wrapping only in its own column, and the circled question
  mark at the row's right for the tiers; "XP …" while the review comes; no toast. The first part, top to bottom, each fact once:
  - the box, a `Panel` `good` when the player's side won and `bad` when it lost (`card` when all passed), holding only
    the title (`dialogTitle`): "Lina won Spades ♠", "You lost Grand", "All three passed" — and one line (`appText`) of
    why: "80 : 40 card points", a Null's "No trick taken" / "Took a trick", then Schneider or Schwarz, an announcement
    missed, an overbid ("overbid: worth 33, bid 36"), a deal decided early ("last 4 tricks claimed");
  - the score table: the board's names over three equal columns in the board's order (left, the player, right), the row
    names as wide as they are; "This deal" each seat's Seeger-Fabian score (`appBtnStrong`) under a `hairline`, "Total"
    the running totals (`appText`) — the board's numbers, shown only where they differ from the deal's row (not after a first deal; not in lesson 11's one
    game). Free play and lesson 11 count Seeger-Fabian on the board too: the round so far and the deal just finished. A
    long name wraps;
  - "Skat" and its two cards in symbols ("Skat ♥8 ♦A", 「skat的地方用符号，不要用牌的缩小版」); then how the score is counted in one `slate` line (SKATGO-127), without the scores —
    "Grand 24 × 3 (with 1 + game 1 + Schneider 1) = 72 · won: 72 + 50", "… · lost: −2 × 48 − 50", an overbid's
    "overbid, scored at 36" between;
  - against the AI, `VsAiReview` in its after-deal form, the other three parts; then the way on in the dialog's foot.

  The dialog speaks in four levels only (SKATGO-146, 「结果卡片上的字太小」): the title `dialogTitle` (22), headings and
  numbers `appBtnStrong` (16), words `appText` (16), and the 13 bold of the You/AI tags and the play record's small labels
  (`badge`, `smallBold`). The dialog's body is the scroll area, its scrollbar inside the dialog's box, and the way on sits
  in a foot under a `hairline` rule that stays at the dialog's bottom over the scrolled content (`Dialog`'s `foot`,
  SKATGO-146).
- **Deleting an account** (`delete-account-page.tsx`, SKATGO-185): the reading column on white — the H1
  (`landingHeading`) and a line, then "Was gelöscht wird", "Was bleibt" and "So löschst du es" (`dialogTitle`) with
  bulleted lists (`body`); signed in, "Mein Konto löschen" (`stop`, `lg`), asked once more in the kit's `Modal` ("Ja,
  löschen" `stop`, "Abbrechen" `quiet`); signed out, "Anmelden" (`quiet`, `lg`); then the line for whoever cannot sign in,
  with the operator's address as a link. After the deletion the page comes back signed out with only a `good` panel saying so and "Start"
  (`go`, `lg`) to the front page.
- **The offline page** (`offline-page.tsx`, SKATGO-185): what the service worker shows without a network — the H1
  ("Keine Verbindung"), a line, and "Noch einmal versuchen" (`go`, `lg`), in the frame like any page.
- **Public search content** (SKATGO-44): titles, explanations and contextual links remain visible
  without JavaScript, in the lobby's own tokens and typography — never hidden keyword text or new
  decorative containers.

**Responsive**

- **The phone step is `bp.phone`** (480), used throughout; `bp.cards` takes option cards to one column,
  `bp.hero` stacks the hero, `bp.contracts` wraps the contract picker, `bp.portrait` turns the table's stage upright, `bp.pinned` pins its side panel.
- **Print** (`bp.print`, SKATGO-50): on paper every page leaves out the header and the footer
  (`skat-layout.tsx`). The bidding table and the printables print only their title and their
  tables: the score sheet on one A4 page, the short rules
  on two, whose tables run across on paper and wide screens (a phone keeps them tall). Their PDFs are
  these printouts (`engineering.md` Tools).
- On a phone a hand of more than six cards is held as two rows.
- **Every UI change is checked at desktop 1280×820 and phone 375×812.**

**Design source of truth**

The registries under `app/src/theme/` hold the values, and this file holds the rules: what each
surface, token, role and component is for. `.intentfold/tickets/SKATGO-26/reference.md` is the
measured reference of the lobby design. The course began as a byte copy of parrottoon.com/skat; that
is not a reference for new work.

## Tools

The token check — part of `engineering.md`'s mechanical defence. It parses every source file under
`app/src` outside `theme/` and fails, naming file and line, on a design value written there instead of
named (the rules are in the script's header):

```bash
node app/scripts/check-design-tokens.mjs
```

The literal check — also part of the mechanical defence:

```bash
git grep -nE "className=|style=\{\{|#[0-9a-fA-F]{6}" -- app/src ':(exclude)app/src/theme/**'
```

It must return **no** tracked product line. `app/src/theme/` is excluded because literal values are
what a registry is made of; ignored generated output is not product source.

Rebuilding the Astryx theme after an approved change to `parrottoonTheme.ts`:

```bash
(cd app && npx @astryxdesign/cli theme build src/theme/parrottoonTheme.ts --out src/theme/parrottoon.css --icons-specifier ./icons)
```

## Guidance

**Build from the tokens.** A new screen is assembled from the surfaces, roles, scales, elevation forms
and components above. A value the registries do not have — a new size, radius, shadow, role, weight or
spacing step — is a question for the human (Redline 1), not a judgement call, and never an inline
value.

**Choosing components.** Reach for a custom component only when the kit genuinely has nothing that
fits — not because the existing one needs configuring, and not because writing one looks faster.

**One primary per view.** A view has at most one `go` action; the rest are `quiet`, or on the table
`block` buttons in their own tones. Hints are an `info` button.

**Choosing a token.** Use the role, not the value that looks right: `navy` for titles and strong text,
`text` for body, `slate` for secondary text, `onColor` on colour and felt, `go` for the one call to
action and the current state, `good` / `bad` (with their `Soft` fills) only for judging an answer.
State the text colour on every heading and paragraph, and give every text a role that carries its
weight: the Astryx theme colours `h*` and `p` and sets `p` and `small` to 400 itself. A missing token
is a stop, not a reason to compose one.

**Interaction states.** A wrong answer explains itself, shakes, and never advances; "continue" stays
disabled until the step is solved. An illegal card is refused with the follow-suit reason and stays in
the hand. Anything still loading shows the product's own loading line (`m.loading()`, "dealing the
cards…"). A card that cannot be played now is dimmed but still tappable, so the table can say why.
Every control shows the focus ring in `color.info`.

**Content and tone.** Direct and a little playful in every language the product speaks, written for
learners from six to ninety-nine alike (「不枯燥的」). The German words a Skat table actually uses —
Grand, Null, Hand, Schneider, Schwarz, Ouvert, Matador — stay German, because those are what the
learner will hear at a real table.

**Few words on the game pages** (SKATGO-134, the human: 「我现在特别讨厌游戏页面里那么多垃圾的文字，受够了」):

- A game page says at most one sentence per state; what a button can say is not written as a sentence.
- A thing is said once, at the moment it is needed — "the six deals need an account" when a guest reaches for them.
- Selling points — free, no sign-up, the same cards for everyone — go only in a page's title, its search description,
  About SkatGo and the comparison of Skat sites (SKATGO-228, the human: 「并介绍免费免登录玩」); the slogan is the exception.
- What explains the rules belongs to the course's tables and the content pages.

## Redlines

1. **Changing a governed token registry** — adding, renaming, removing or retuning a value — not
   without the human's explicit approval. Registries: every file under `app/src/theme/` —
   `color.stylex.ts`, `suits.stylex.ts`, `breakpoints.stylex.ts`, `scale.stylex.ts`,
   `shape.stylex.ts`, `elevation.stylex.ts`, `effects.stylex.ts`, `table.stylex.ts`,
   `type.stylex.ts`, `type.ts`, `constants.ts`, `flags.tsx`, `icons.tsx`, and `parrottoonTheme.ts`
   (with its generated `parrottoon.{css,js,d.ts}`). A missing token is a stop; reaching for a raw value instead of asking
   is the evasion this entry exists to name.
2. **Tailwind, or any utility-CSS framework** — forbidden outright. Detectable from
   `app/package.json` and from any class attribute.
3. **`className=`, `style={{…}}`, a second stylesheet, or a design value written in `app/src` outside
   `app/src/theme/`** — forbidden outright. Detectable by the token check and the literal check in
   `Tools`. `app/src/styles/app.css` is the only stylesheet.
4. **A felt surface in the front page's hero** — forbidden outright (the human, 2026-09-27:
   「hero区域禁止再用绿色卡了」). Detectable from the hero's styles in
   `app/src/components/skat/entry-page.tsx`: no `color.feltInner` / `color.feltOuter` background and
   no `fill.felt`.

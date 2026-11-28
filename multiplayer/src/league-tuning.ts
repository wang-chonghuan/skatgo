import { TIERS, type Tier } from '../../app/src/lib/skat/league'

// How hard each League tier is (SKATGO-252, the human: 「这个强牌概率和对手失误保留最好可以调整，以后我要方便调整」): the one
// place to retune it. Low tiers deal a person the strongest hand more often and seat opponents who keep more of their own
// card errors; up the tiers the hands get fairer and the opponents stronger, Legend the full AI with slightly fewer
// strongest hands than chance (about a third). Change a number here and nothing else.
//
// `strongest`: the share of deals in which a person alone at the table holds the strongest hand (SKATGO-251); with more
// people each has min(this, 1 / people). `errorsKept`: the share of a persona's own card errors it keeps at this tier's
// table — 1 all of them, 0 none: SkatZero's cards. Bidding is always SkatZero's.
//
// Estimated with SkatZero playing the seat (this session's runs, `.intentfold/tmp/league-sim/` in the main checkout), a
// player as strong as the AI earns about +55, +45, +36, +27, +19, +11 and −2 League points a deal from Bronze to Legend: a
// tier in about 18, 22, 28, 37, 52 and 90 deals, then Legend held. The numbers stay off the pages (the human, SKATGO-251:
// 「你别给我加任何文案」), so they live here, on the server, and not in the rules the browser loads.
export const TUNING: Record<Tier, { strongest: number; errorsKept: number }> = {
  bronze: { strongest: 0.5, errorsKept: 1 },
  silver: { strongest: 0.47, errorsKept: 0.85 },
  gold: { strongest: 0.44, errorsKept: 0.7 },
  platinum: { strongest: 0.41, errorsKept: 0.55 },
  ruby: { strongest: 0.39, errorsKept: 0.4 },
  diamond: { strongest: 0.37, errorsKept: 0.25 },
  legend: { strongest: 0.3, errorsKept: 0 },
}

/** A tier's numbers by its index in `TIERS`. */
export const tuningOf = (tier: number) => TUNING[TIERS[tier]]

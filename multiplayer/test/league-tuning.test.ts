import test from 'node:test'
import assert from 'node:assert/strict'
import { TIERS } from '../../app/src/lib/skat/league'
import { card } from '../src/computers'
import { bandOf, leaguePolicy } from '../src/league'
import { TUNING, tuningOf } from '../src/league-tuning'
import { strengthDecisions } from '../src/personas/decisions'
import type { Policy } from '../src/skatzero/policy'

// How hard each League tier is (SKATGO-252): one table, every tier in it, and the personas at a tier's table keeping the
// tier's share of their own card errors — all in Bronze, none in Legend, where every card is SkatZero's. No model runs:
// a fixed ranking stands in for SkatZero's.

const cards = ['CA', 'CT', 'CK', 'CQ'].map(card)
/** SkatZero's ranking of four cards, the first the best — its choice. */
const base = { ranked: async () => cards.map((c, i) => ({ card: c, value: 1 - i / 4 })), release: async () => {} } as unknown as Policy
const views = [0, 1].flatMap((me) => (['grand', 'null'] as const).map((kind) => ({ me, contract: { kind }, trace: [], hand: cards } as never)))

test('every tier is in the table, its numbers shares; Legend keeps no card error', () => {
  assert.deepEqual(Object.keys(TUNING), [...TIERS])
  for (const [tier, name] of TIERS.entries()) {
    const { strongest, errorsKept } = tuningOf(tier)
    assert(strongest > 0 && strongest <= 1, `${name} strongest ${strongest}`)
    assert(errorsKept >= 0 && errorsKept <= 1, `${name} errorsKept ${errorsKept}`)
  }
  assert.deepEqual(TIERS.map((_, tier) => tuningOf(tier).errorsKept), [1, 0.85, 0.7, 0.55, 0.4, 0.25, 0])
})

test('a persona keeps the tier\'s share of its card errors: its own in Bronze, none in Legend', async () => {
  const legend = TIERS.indexOf('legend')
  // The weakest band's personas, who make the most errors.
  for (const p of bandOf(0).slice(0, 10)) {
    let differs = 0
    for (let n = 0; n < 50; n++) {
      const seed = `t252|${p.id}|${n}`
      for (const v of views) {
        // Legend: SkatZero's card, every time.
        assert.equal(await leaguePolicy(base, p, legend, seed).choose(v), cards[0], `${p.id} at Legend`)
        // Bronze: exactly the persona's own play, errors and all.
        const bronze = await leaguePolicy(base, p, 0, seed).choose(v)
        assert.deepEqual(bronze, await strengthDecisions(base, p, seed, []).policy.choose(v), `${p.id} in Bronze`)
        if (bronze !== cards[0]) differs++
      }
    }
    assert(differs > 0, `${p.id} never erred in Bronze`)
  }
})

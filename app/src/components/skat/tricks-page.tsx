import { Link } from '@tanstack/react-router'
import * as stylex from '@stylexjs/stylex'
import { Check, ChevronDown, ChevronRight, ChevronUp, Lock, X } from 'lucide-react'
import { useEffect, useState } from 'react'

import { EXERCISE_TEXT, LADDER_EXERCISES, QUIZ_GROUPS, QUIZ_TYPES, SHOWN_TYPES, exercisesOf, isLadderType, isQuizType, type QuizGroup, type QuizType } from '~/lib/skat/tricks/exercises'
import { LADDER_FREE } from '~/lib/skat/tricks/exercises/ladder'
import type { ExerciseType } from '~/lib/skat/tricks/exercises/types'
import { useLadder } from '~/lib/skat/tricks/ladder-progress'
import { m } from '~/paraglide/messages'
import { getLocale } from '~/paraglide/runtime'
import { bp } from '../../theme/breakpoints.stylex'
import { color } from '../../theme/color.stylex'
import { icon } from '../../theme/constants'
import { timing } from '../../theme/effects.stylex'
import { elev, pose } from '../../theme/elevation.stylex'
import { border, space } from '../../theme/scale.stylex'
import { dims, radii } from '../../theme/shape.stylex'
import { typography } from '../../theme/type'
import { linkLook } from './ui'

/**
 * The Skat-Tricks section's page (SKATGO-103, before it the first article of SKATGO-82): the open-card endgames as
 * levels, then the other kinds of exercise as option cards, each opening to its exercises, and under them the way to the
 * rules. Since SKATGO-234 the bidding practice comes first, and it and the endgames stand out in the tile colours.
 * Each card is a native <details>: closed, its exercises are still in the page a search engine reads (the
 * human: 「题目页要收录……很好的引流材料」). A card named in the address opens by itself; a Quiz kind's name (#druecken, from
 * a trick of the article) opens the Quiz at that kind.
 *
 * Since SKATGO-253 the twelve kinds of three are one card, the Skat Quiz, in five groups by a deal's stages (`QUIZ_GROUPS`).
 *
 * SKATGO-110 hid every kind but the open-card endgames and SKATGO-119 brought them back (`SHOWN_TYPES`). The
 * open-card endgames are levels since SKATGO-111 (`Levels`): twenty tiles in rising order, the ones answered right checked, the ones
 * answered wrong and not yet right crossed with their wrong answers counted in the corner, and the next one marked;
 * for a guest, the steps that need an account carry a lock (SKATGO-109). The record is the account's, or for
 * a guest this browser's (ladder-progress.ts), applied after mount.
 */
/** The kinds with a card of their own: the open-card endgames (the three asked as questions in their grid since
 *  SKATGO-253) and Lock in the win; the rest are the Quiz's. */
const BIG = SHOWN_TYPES.filter((t) => !isQuizType(t) && t !== 'endspiel')
const QUIZ_COUNT = QUIZ_TYPES.reduce((n, t) => n + exercisesOf(t).length, 0)
type CardKey = ExerciseType | 'quiz'
/** The Quiz's groups' names: a deal's stages as the human took them (「叫牌、扣牌、打牌、记牌、Null」). */
const GROUP_NAME: Record<QuizGroup, () => string> = {
  bidding: m.tricks_quiz_bidding, skat: m.tricks_quiz_skat, play: m.tricks_quiz_play, counting: m.tricks_quiz_counting, null: m.tricks_quiz_null,
}

export function TricksPage() {
  const text = EXERCISE_TEXT[getLocale()]
  const [open, setOpen] = useState<ReadonlySet<CardKey>>(() => new Set())
  // A Quiz kind named in the address: its group, scrolled to once the Quiz is open.
  const [target, setTarget] = useState<QuizType | null>(null)
  const { steps, account } = useLadder()
  useEffect(() => {
    const hash = window.location.hash.slice(1)
    if (hash === 'quiz') setOpen(new Set(['quiz']))
    else if (isQuizType(hash)) {
      setOpen(new Set(['quiz']))
      setTarget(hash)
    } else if (isLadderType(hash)) setOpen(new Set(['offenes-endspiel']))
    else if ((SHOWN_TYPES as readonly string[]).includes(hash)) setOpen(new Set([hash as ExerciseType]))
  }, [])
  useEffect(() => {
    if (target) document.getElementById(target)?.scrollIntoView({ block: 'start' })
  }, [target])
  const toggle = (key: CardKey, isOpen: boolean) =>
    setOpen((s) => {
      if (s.has(key) === isOpen) return s
      const next = new Set(s)
      if (isOpen) next.add(key)
      else next.delete(key)
      return next
    })
  const quizOpen = open.has('quiz')
  const QuizChevron = quizOpen ? ChevronUp : ChevronDown
  return (
    <div data-testid="tricks" {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.column)}>
        <header {...stylex.props(styles.intro)}>
          <h1 {...stylex.props(typography.landingHeading, styles.title)}>{m.tricks_hub_h1()}</h1>
        </header>
        <ol {...stylex.props(styles.list)}>
          {/* The bidding practice, first since SKATGO-234 (the human: 「bidding融入practice，practive改名为skat tricks」, then
              「bidding practice应该放到最高，然后bidding和endgame应该高亮，用主题色系列来显示，因为它们内容最多最重要」): a line like
              the kinds', in the League's navy, opening its own page. */}
          <li id="bidding" {...stylex.props(styles.item)}>
            <Link to="/bidding-practice" data-testid="tricks-bidding" data-tone="navy" {...stylex.props(styles.card, styles.summary, styles.cardLink, styles.toneNavy)}>
              <span aria-hidden="true" {...stylex.props(typography.smallBold, styles.number, styles.numberOnNavy)}>1</span>
              <span {...stylex.props(styles.heading)}>
                <span {...stylex.props(typography.optionTitle, styles.optionTitle, styles.onTone)}>{m.bidpractice_title()}</span>
                <span {...stylex.props(typography.optionDesc, styles.optionDesc, styles.onToneSoft)}>{m.tricks_bidding_blurb()}</span>
              </span>
              <span {...stylex.props(styles.chevron, styles.onTone)}>
                <ChevronRight aria-hidden="true" size={icon.inline} strokeWidth={icon.outline} />
              </span>
            </Link>
          </li>
          {BIG.map((type, i) => {
            const isOpen = open.has(type)
            const exercises = type === 'offenes-endspiel' ? LADDER_EXERCISES : exercisesOf(type)
            // The kind with a record and the account from the third on (SKATGO-109; the open-card endgames since SKATGO-110).
            const ladder = type === 'offenes-endspiel'
            const Chevron = isOpen ? ChevronUp : ChevronDown
            return (
              <li key={type} id={type} {...stylex.props(styles.item)}>
                <details
                  open={isOpen}
                  onToggle={(e) => toggle(type, e.currentTarget.open)}
                  data-testid="tricks-type"
                  data-type={type}
                  {...stylex.props(styles.card, isOpen && styles.cardOpen, ladder && styles.cardFeatured, ladder && !isOpen && styles.toneGreen)}
                >
                  {/* The open-card endgames' head in the action green (SKATGO-234: 「bidding和endgame应该高亮，用主题色系列来显示」). */}
                  <summary data-testid="tricks-type-head" data-tone={ladder ? 'green' : undefined} {...stylex.props(styles.summary, ladder && styles.toneGreen)}>
                    <span aria-hidden="true" {...stylex.props(typography.smallBold, styles.number, ladder && styles.numberOnGreen)}>{i + 2}</span>
                    <span {...stylex.props(styles.heading)}>
                      <span {...stylex.props(typography.optionTitle, styles.optionTitle, ladder && styles.onTone)}>{text.types[type].title}</span>
                      <span {...stylex.props(typography.optionDesc, styles.optionDesc, ladder && styles.onToneSoft)}>{text.types[type].blurb}</span>
                    </span>
                    <span data-testid={ladder ? 'tricks-ladder-progress' : undefined} {...stylex.props(typography.meta, styles.count, ladder && styles.countShown, ladder && styles.onToneSoft)}>
                      {ladder ? m.tricks_ladder_progress({ n: exercises.filter((e) => steps[e.id]?.solved).length, count: exercises.length }) : m.tricks_hub_count({ n: exercises.length })}
                    </span>
                    <span {...stylex.props(styles.chevron, ladder && styles.onTone)}>
                      <Chevron aria-hidden="true" size={icon.inline} strokeWidth={icon.outline} />
                    </span>
                  </summary>
                  {/* The open-card endgames open to their levels (SKATGO-111), a card like every kind (SKATGO-119, the
                      human: 「这个要可折叠，像其他题一样，它作为第一类练习题」). */}
                  {ladder ? <Levels steps={steps} account={account} /> : <Tasks types={[type]} kicker="number" />}
                </details>
              </li>
            )
          })}
          {/* The Skat Quiz (SKATGO-253, the human: 「现在skat tricks里那些只有3道题的细碎项目我想合成一个」): the twelve kinds of three
              in one card, in five groups by a deal's stages; a kind's name in the address opens the Quiz at that kind, as
              the 12 tricks' forum post links them. Its count shows on a phone too. */}
          <li id="quiz" {...stylex.props(styles.item)}>
            <details
              open={quizOpen}
              onToggle={(e) => toggle('quiz', e.currentTarget.open)}
              data-testid="tricks-quiz"
              {...stylex.props(styles.card, styles.cardFeatured, styles.ringOrange, !quizOpen && styles.toneOrange)}
            >
              {/* In the course's orange (the human: 「最后一张卡片，也加个颜色」), as the two before it wear theirs. */}
              <summary data-testid="tricks-quiz-head" data-tone="orange" {...stylex.props(styles.summary, styles.toneOrange)}>
                <span aria-hidden="true" {...stylex.props(typography.smallBold, styles.number, styles.numberOnOrange)}>{BIG.length + 2}</span>
                <span {...stylex.props(styles.heading)}>
                  <span {...stylex.props(typography.optionTitle, styles.optionTitle, styles.onTone)}>{m.tricks_quiz_title()}</span>
                  <span {...stylex.props(typography.optionDesc, styles.optionDesc, styles.onToneSoft)}>{m.tricks_quiz_blurb()}</span>
                </span>
                <span data-testid="tricks-quiz-count" {...stylex.props(typography.meta, styles.count, styles.countShown, styles.onToneSoft)}>{m.tricks_hub_count({ n: QUIZ_COUNT })}</span>
                <span {...stylex.props(styles.chevron, styles.onTone)}>
                  <QuizChevron aria-hidden="true" size={icon.inline} strokeWidth={icon.outline} />
                </span>
              </summary>
              {QUIZ_GROUPS.map(({ group, types }) => (
                <section key={group} id={`quiz-${group}`} data-testid="tricks-quiz-group" data-group={group} aria-labelledby={`quiz-${group}-title`} {...stylex.props(styles.group)}>
                  <h2 id={`quiz-${group}-title`} {...stylex.props(typography.panelLabel, styles.groupTitle)}>{GROUP_NAME[group]()}</h2>
                  <Tasks types={types} kicker="kind" />
                </section>
              ))}
            </details>
          </li>
        </ol>
        {/* The rules and the bidding table to look a point or a value up in: small links under the cards. The 12
            tricks that were an article here (SKATGO-82) are a forum post since SKATGO-120. */}
        <nav {...stylex.props(styles.links)}>
          <Link to="/rules" data-testid="tricks-rules-link" {...stylex.props(typography.appLink, styles.articleLink)}>
            {m.tricks_rules_link()}
          </Link>
          <Link to="/rules/bidding-table" data-testid="tricks-bidding-link" {...stylex.props(typography.appLink, styles.articleLink)}>
            {m.bidding_title()}
          </Link>
        </nav>
      </div>
    </div>
  )
}

/** Kinds' exercises as lines, each opening its exercise. Over each title a small line: in a kind's own card its number
 *  within the kind, as the exercise's own page numbers it; in the Quiz its kind (SKATGO-253), so the groups do not
 *  restart "Puzzle 1, 2, 3" kind after kind — and a kind's first line carries the kind's name as its anchor, where its old
 *  address (#druecken) and an exercise's "back" arrive. */
function Tasks({ types, kicker }: { types: readonly ExerciseType[]; kicker: 'number' | 'kind' }) {
  const text = EXERCISE_TEXT[getLocale()]
  const rows = types.flatMap((type) => exercisesOf(type).map((e, k) => ({ e, k, type })))
  return (
    <ol {...stylex.props(styles.tasks)}>
      {rows.map(({ e, k, type }) => (
        <li key={e.id} id={kicker === 'kind' && k === 0 ? type : undefined} data-type={type} {...stylex.props(styles.task, styles.anchor)}>
          <Link to="/skat-tricks/$exercise" params={{ exercise: e.id }} data-testid="tricks-exercise-link" {...stylex.props(styles.taskLink)}>
            <span {...stylex.props(styles.taskText)}>
              <span {...stylex.props(typography.meta, styles.taskNumber)}>{kicker === 'kind' ? text.types[type].title : m.tricks_hub_task({ n: k + 1 })}</span>
              <span {...stylex.props(typography.appBtnStrong, styles.taskTitle)}>{text.exercises[e.id].title}</span>
            </span>
            <ChevronRight aria-hidden="true" size={icon.inline} strokeWidth={icon.outline} {...stylex.props(styles.taskArrow)} />
          </Link>
        </li>
      ))}
    </ol>
  )
}

/**
 * The open-card endgames as levels (SKATGO-111, the human: 「像那种两步杀，消消乐那种，有一种简介，直接，内聚的感觉」): a numbered
 * square per puzzle — solved, missed and not yet solved, next, or locked for a guest, with its wrong answers counted in
 * its corner (SKATGO-109: 「要记下来哪题错了」) — and one button to the next.
 */
function Levels({ steps, account }: { steps: ReturnType<typeof useLadder>['steps']; account: string | null | undefined }) {
  const exercises = LADDER_EXERCISES
  const next = exercises.find((e) => !steps[e.id]?.solved) ?? exercises[0]
  return (
    <div data-testid="tricks-levels" {...stylex.props(styles.levels)}>
      <ol {...stylex.props(styles.grid)}>
        {exercises.map((e, k) => {
          const record = steps[e.id]
          const misses = record?.misses ?? 0
          const mark = record?.solved ? 'solved' : misses ? 'missed' : account === null && k >= LADDER_FREE ? 'locked' : undefined
          const isNext = e.id === next.id && !record?.solved
          const said = [
            m.tricks_hub_task({ n: k + 1 }),
            mark === 'solved' ? m.tricks_ladder_solved() : mark === 'missed' ? m.tricks_ladder_missed() : mark === 'locked' ? m.tricks_ladder_locked() : null,
            misses ? m.tricks_ladder_misses({ n: misses }) : null,
          ].filter(Boolean)
          return (
            <li key={e.id} {...stylex.props(styles.level)}>
              <Link
                to="/skat-tricks/$exercise"
                params={{ exercise: e.id }}
                data-testid="tricks-exercise-link"
                data-mark={mark}
                data-misses={misses}
                data-next={isNext ? 'true' : undefined}
                aria-label={said.join(' · ')}
                title={said.join(' · ')}
                {...stylex.props(styles.levelLink, mark === 'solved' && styles.levelSolved, mark === 'missed' && styles.levelMissed, mark === 'locked' && styles.levelLocked, isNext && styles.levelNext)}
              >
                {mark === 'solved' ? (
                  <Check aria-hidden="true" size={icon.inline} strokeWidth={icon.outline} />
                ) : mark === 'missed' ? (
                  <X aria-hidden="true" size={icon.inline} strokeWidth={icon.outline} />
                ) : mark === 'locked' ? (
                  <Lock aria-hidden="true" size={icon.inline} strokeWidth={icon.outline} />
                ) : (
                  <span aria-hidden="true" {...stylex.props(typography.smallBold)}>{k + 1}</span>
                )}
                {misses ? (
                  <span aria-hidden="true" data-testid="tricks-level-misses" {...stylex.props(typography.micro, styles.levelMisses)}>
                    {misses}
                  </span>
                ) : null}
              </Link>
            </li>
          )
        })}
      </ol>
      <Link to="/skat-tricks/$exercise" params={{ exercise: next.id }} data-testid="tricks-level-play" {...linkLook('go', 'lg')}>
        {m.tricks_open_play({ n: exercises.indexOf(next) + 1 })}
      </Link>
    </div>
  )
}

const focus = {
  outlineStyle: { default: 'none', ':focus-visible': 'solid' },
  outlineWidth: border.focus,
  outlineColor: color.info,
  outlineOffset: border.focusOffset,
} as const

// The course's page column and option cards (course-home.tsx), one card to a row.
const styles = stylex.create({
  root: { display: 'flex', flexDirection: 'column' },
  column: {
    display: 'flex',
    flexDirection: 'column',
    gap: space.x24,
    width: '100%',
    maxWidth: dims.readingColumn,
    marginInline: 'auto',
    boxSizing: 'border-box',
    paddingTop: { default: space.x48, [bp.phone]: space.x24 },
    paddingBottom: { default: space.x72, [bp.phone]: space.x36 },
    paddingInline: { default: space.x24, [bp.phone]: space.x12 },
  },
  intro: { display: 'flex', flexDirection: 'column', gap: space.x12 },
  title: { margin: 0, color: color.navy },
  list: { listStyleType: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: space.x12 },
  // A card opened from the address (#reizen, #offenes-endspiel) stops under the sticky header, not behind it.
  item: { margin: 0, scrollMarginTop: dims.landingHeader },
  card: {
    borderRadius: radii.option,
    borderWidth: border.tile,
    borderStyle: 'solid',
    borderColor: 'transparent',
    backgroundColor: color.surface,
    boxShadow: elev.option,
    overflow: 'hidden',
  },
  cardOpen: { borderColor: color.go },
  cardLink: { display: 'flex', textDecoration: 'none' },
  // The ladder (SKATGO-108): the featured card's deeper shadow, ringed in its head's green (SKATGO-234).
  cardFeatured: { borderColor: color.tileGreen, boxShadow: elev.optionFeatured },
  summary: {
    display: 'flex',
    alignItems: 'center',
    gap: space.x16,
    padding: { default: space.x20, [bp.phone]: space.x16 },
    cursor: 'pointer',
    listStyleType: 'none',
    color: color.navy,
    '::-webkit-details-marker': { display: 'none' },
    transform: { default: pose.rest, ':hover': pose.lift },
    transitionProperty: 'transform',
    transitionDuration: { default: timing.tile, [bp.reducedMotion]: timing.instant },
    ...focus,
  },
  number: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    width: dims.control,
    height: dims.control,
    borderRadius: radii.round,
    backgroundColor: color.page,
    color: color.navy,
  },
  heading: { display: 'flex', flexDirection: 'column', gap: space.x4, flexGrow: 1, minWidth: 0 },
  optionTitle: { margin: 0, color: color.navy },
  optionDesc: { margin: 0, color: color.slate },
  count: { flexShrink: 0, color: color.slate, whiteSpace: 'nowrap', display: { default: 'block', [bp.phone]: 'none' } },
  chevron: { display: 'flex', flexShrink: 0, color: color.slate },
  // The two with the most in them, in the front page's tile colours (SKATGO-234): the bidding practice in the League's
  // navy, the open-card endgames in the action green; their words white, their number white with the colour's digit.
  toneNavy: { backgroundColor: color.tileNavy },
  toneGreen: { backgroundColor: color.tileGreen },
  // The Skat Quiz in the course's orange (SKATGO-253).
  toneOrange: { backgroundColor: color.tileOrange },
  ringOrange: { borderColor: color.tileOrange },
  numberOnOrange: { backgroundColor: color.surface, color: color.tileOrange },
  onTone: { color: color.onColor },
  onToneSoft: { color: color.onColorSoft },
  numberOnNavy: { backgroundColor: color.surface, color: color.tileNavy },
  numberOnGreen: { backgroundColor: color.surface, color: color.tileGreen },
  // The ladder's progress shows on a phone too.
  countShown: { display: 'block' },
  // A Quiz group (SKATGO-253): its title on a quiet band under a hairline, its lines under it; it and a kind's first
  // line are anchors that stop under the sticky header.
  group: { margin: 0, scrollMarginTop: dims.landingHeader },
  anchor: { scrollMarginTop: dims.landingHeader },
  groupTitle: {
    margin: 0,
    color: color.slate,
    backgroundColor: color.page,
    paddingBlock: space.x8,
    paddingInline: { default: space.x20, [bp.phone]: space.x16 },
    borderTopWidth: border.hair,
    borderTopStyle: 'solid',
    borderTopColor: color.hairline,
  },
  tasks: {
    listStyleType: 'none',
    margin: 0,
    padding: 0,
    borderTopWidth: border.hair,
    borderTopStyle: 'solid',
    borderTopColor: color.hairline,
  },
  task: {
    margin: 0,
    borderBottomWidth: { default: border.hair, ':last-child': 0 },
    borderBottomStyle: 'solid',
    borderBottomColor: color.hairline,
  },
  taskLink: {
    display: 'flex',
    alignItems: 'center',
    gap: space.x12,
    paddingBlock: space.x16,
    paddingInline: { default: space.x20, [bp.phone]: space.x16 },
    color: color.navy,
    textDecoration: 'none',
    backgroundColor: { default: color.surface, ':hover': color.page },
    ...focus,
  },
  taskText: { display: 'flex', flexDirection: 'column', gap: space.x2, flexGrow: 1, minWidth: 0 },
  taskNumber: { color: color.slate },
  taskTitle: { color: color.navy },
  taskArrow: { flexShrink: 0, color: color.go },
  // The levels (SKATGO-111): the settings' grid of choices, a square per puzzle as tall as an icon button.
  // Opened like a kind's list: under the same hairline (SKATGO-119).
  levels: {
    display: 'flex',
    flexDirection: 'column',
    gap: space.x16,
    padding: { default: space.x20, [bp.phone]: space.x16 },
    borderTopWidth: border.hair,
    borderTopStyle: 'solid',
    borderTopColor: color.hairline,
  },
  grid: { listStyleType: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: dims.backChoices, gap: space.x8 },
  level: { margin: 0 },
  levelLink: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: dims.iconButton,
    boxSizing: 'border-box',
    borderRadius: radii.panel,
    borderWidth: border.tile,
    borderStyle: 'solid',
    borderColor: { default: color.hairline, ':hover': color.go },
    backgroundColor: color.page,
    color: color.navy,
    textDecoration: 'none',
    ...focus,
  },
  levelSolved: { backgroundColor: color.goodSoft, borderColor: color.goodSoft, color: color.good },
  levelMissed: { backgroundColor: color.badSoft, borderColor: color.badSoft, color: color.bad },
  levelLocked: { color: color.slate },
  levelNext: { borderColor: color.go },
  levelMisses: { position: 'absolute', top: space.x2, right: space.x4, color: color.bad },
  links: { display: 'flex', flexWrap: 'wrap', gap: space.x16 },
  articleLink: {
    color: color.info,
    textDecoration: { default: 'none', ':hover': 'underline' },
    ...focus,
  },
})

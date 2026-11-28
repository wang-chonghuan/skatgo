import type { Locale } from '~/paraglide/runtime'
import { EXERCISES } from './positions'
import { EXERCISES_DE } from './text.de'
import { EXERCISES_EN } from './text.en'
import { EXERCISE_TYPES, type Exercise, type ExerciseType, type ExercisesText } from './types'

export { EXERCISES, EXERCISE_TYPES }

/** The exercises' words in each language (SKATGO-103). */
export const EXERCISE_TEXT: Record<Locale, ExercisesText> = { en: EXERCISES_EN, de: EXERCISES_DE }

/** The kinds of three exercises, one card since SKATGO-253 — the Skat Quiz (the human: 「现在skat tricks里那些只有3道题
 *  的细碎项目我想合成一个」) — in five groups, a deal's stages as the human took them (「按一副牌的顺序分组（叫牌、扣牌、打牌、
 *  记牌、Null）」): bidding, the skat, play, counting, Null. */
export const QUIZ_GROUPS = [
  { group: 'bidding', types: ['reizen', 'spielwahl'] },
  { group: 'skat', types: ['druecken'] },
  { group: 'play', types: ['ausspielen', 'verlierbar', 'anspielen', 'schmieren'] },
  { group: 'counting', types: ['mitzaehlen', 'wahrscheinlichkeit'] },
  { group: 'null', types: ['null-ouvert', 'null-risiko'] },
] as const satisfies readonly { group: string; types: readonly ExerciseType[] }[]
export type QuizGroup = (typeof QUIZ_GROUPS)[number]['group']
/** The Quiz's kinds in the page's order. */
export const QUIZ_TYPES = QUIZ_GROUPS.flatMap((g) => g.types)
export type QuizType = (typeof QUIZ_TYPES)[number]
export const isQuizType = (t: string): t is QuizType => (QUIZ_TYPES as readonly string[]).includes(t)

/** The open-card endgames' card: its twenty played on the table, then the three open-card endgames asked as questions
 *  (SKATGO-253, the human: 「endgame都放到2号卡片，不要单独拆开，还是题目grid的形式」) — one grid of 23, one record. */
export const LADDER_TYPES = ['offenes-endspiel', 'endspiel'] as const satisfies readonly ExerciseType[]
export const isLadderType = (t: string) => (LADDER_TYPES as readonly string[]).includes(t)

/** The kinds the site shows, in the page's order: all of them — the open-card endgames' card, Lock in the win, then the
 *  Skat Quiz's eleven (SKATGO-253). SKATGO-110 hid every kind but the open-card endgames (the human: 「以前的所有练习，都隐藏掉，
 *  先不删」); SKATGO-119 brought them back (the human: 「恢复以前删掉的那些专题练习题」). */
export const SHOWN_TYPES: readonly ExerciseType[] = [...LADDER_TYPES, 'sieg-sichern', ...QUIZ_TYPES]

/** The exercises shown, in the page's order, so "next" walks them as they stand on the page. */
const shown = SHOWN_TYPES.flatMap((type) => EXERCISES.filter((e) => e.type === type))

/** An exercise the site shows; a hidden one is not found. */
export const exerciseById = (id: string): Exercise | undefined => shown.find((e) => e.id === id)

/** A type's exercises, in order. */
export const exercisesOf = (type: ExerciseType): Exercise[] => EXERCISES.filter((e) => e.type === type)

/** The exercise after this one among those shown: the next of its type, then the first of the next type in the page's
 *  order; none after the last. */
export function nextExercise(id: string): Exercise | undefined {
  const i = shown.findIndex((e) => e.id === id)
  return i < 0 ? undefined : shown[i + 1]
}

/** The open-card endgames' card's exercises, in its grid's order: the steps of its record. */
export const LADDER_EXERCISES: Exercise[] = LADDER_TYPES.flatMap((t) => exercisesOf(t))

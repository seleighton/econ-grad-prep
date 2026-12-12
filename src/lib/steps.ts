import type { Problem } from '../content/schema'

/** A step in a shape both derivations and proofs can share in the UI. */
export interface PlayableStep {
  id: string
  goal: string
  hints: string[]
  /** Rich text shown when the step is revealed. */
  reveal: string
  /** Secondary line under the reveal (proof justification). */
  because?: string
  insight?: string
}

export function playableSteps(problem: Problem): PlayableStep[] {
  if (problem.kind === 'derivation') {
    return problem.steps.map((s) => ({ id: s.id, goal: s.goal, hints: s.hints, reveal: s.result, insight: s.insight }))
  }
  return problem.steps.map((s) => ({ id: s.id, goal: s.goal, hints: s.hints, reveal: s.claim, because: s.justification }))
}

export const STRATEGY_LABEL: Record<string, string> = {
  direct: 'Direct proof',
  contrapositive: 'Contrapositive',
  contradiction: 'Contradiction',
  'epsilon-delta': 'ε–δ argument',
  'epsilon-N': 'ε–N argument',
  induction: 'Induction',
  construction: 'Explicit construction',
}

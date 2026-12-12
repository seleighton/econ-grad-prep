/**
 * Curriculum content schema.
 *
 * Every module is pure data that satisfies these types, so adding Module 2
 * means writing a new data file and registering it in content/index.ts.
 *
 * Text fields are "rich text": paragraphs separated by blank lines, inline math
 * in $...$, display math in $$...$$, **bold**, *italic*, and "- " bullet lines.
 */

export type RichText = string

/** A pointer to a standard text the learner should check the content against. */
export interface VerifyRef {
  /** e.g. "Rudin, Principles of Mathematical Analysis, Thm 2.41" */
  source: string
  note?: string
}

/** One step of a guided derivation. Work it on paper, then reveal. */
export interface DerivationStep {
  id: string
  /** What to do in this step, phrased as a task. */
  goal: RichText
  /** Hints, revealed one at a time, from gentle to nearly the answer. */
  hints: RichText[]
  /** The worked result of the step. */
  result: RichText
  /** Optional commentary shown after the result (economic or physical meaning). */
  insight?: RichText
}

export interface Derivation {
  kind: 'derivation'
  id: string
  title: string
  /** The full problem statement, shown at the top. */
  prompt: RichText
  steps: DerivationStep[]
  /** Short closing takeaway. */
  takeaway?: RichText
  verify?: VerifyRef
}

export type ProofStrategy = 'direct' | 'contrapositive' | 'contradiction' | 'epsilon-delta' | 'epsilon-N' | 'induction' | 'construction'

export interface ProofStrategyOption {
  strategy: ProofStrategy
  /** Why this strategy does or does not fit this statement. */
  feedback: RichText
  correct: boolean
}

/** One line of a proof: the claim, and the reason it holds. */
export interface ProofStep {
  id: string
  /** A nudge toward what the next line of the proof should establish. */
  goal: RichText
  hints: RichText[]
  claim: RichText
  justification: RichText
}

export interface Proof {
  kind: 'proof'
  id: string
  title: string
  statement: RichText
  /** The learner picks a strategy first; at least one option must be correct. */
  strategies: ProofStrategyOption[]
  steps: ProofStep[]
  takeaway?: RichText
  verify?: VerifyRef
}

export type Problem = Derivation | Proof

export type GraphId = 'lagrange-utility'

/** A multiple-choice self-check with an explanation. Not scheduled for review. */
export interface QuickQuestion {
  prompt: RichText
  options: RichText[]
  /** Index into options. */
  answer: number
  explanation: RichText
}

export type Block =
  | { kind: 'text'; body: RichText }
  /** A physics-to-economics bridge callout. */
  | { kind: 'bridge'; title: string; body: RichText }
  /** An expandable "Math Refresher" drawer for rusty rules. */
  | { kind: 'refresher'; title: string; body: RichText; verify?: VerifyRef }
  /** A definition or theorem box. */
  | { kind: 'definition'; title: string; body: RichText; verify?: VerifyRef }
  | { kind: 'problem'; problem: Problem }
  | { kind: 'graph'; graph: GraphId; caption?: RichText }
  /** A few quick multiple-choice checks, each with instant feedback. */
  | { kind: 'quickcheck'; title?: string; questions: QuickQuestion[] }
  /** A fully worked example: a problem and its solution, revealed on tap. */
  | { kind: 'example'; title: string; problem: RichText; solution: RichText }

export interface Section {
  id: string
  title: string
  /** One-line description shown in the section list. */
  summary: string
  blocks: Block[]
}

export interface Module {
  id: string
  number: number
  title: string
  description: string
  sections: Section[]
}

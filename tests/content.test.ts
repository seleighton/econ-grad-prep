import katex from 'katex'
import { describe, expect, it } from 'vitest'
import { modules, problemIndex } from '../src/content'
import type { Block, Problem } from '../src/content/schema'
import { texStrings } from '../src/lib/richtext'
import { glossary } from '../src/content/glossary'

function richFields(block: Block): string[] {
  switch (block.kind) {
    case 'text':
      return [block.body]
    case 'bridge':
    case 'refresher':
    case 'definition':
      return [block.body]
    case 'graph':
      return block.caption ? [block.caption] : []
    case 'quickcheck':
      return block.questions.flatMap((q) => [q.prompt, q.explanation, ...q.options])
    case 'example':
      return [block.problem, block.solution]
    case 'problem':
      return problemFields(block.problem)
  }
}

function problemFields(p: Problem): string[] {
  if (p.kind === 'derivation') {
    return [p.prompt, p.takeaway ?? '', ...p.steps.flatMap((s) => [s.goal, s.result, s.insight ?? '', ...s.hints])]
  }
  return [p.statement, p.takeaway ?? '', ...p.strategies.map((s) => s.feedback), ...p.steps.flatMap((s) => [s.goal, s.claim, s.justification, ...s.hints])]
}

const allBlocks = modules.flatMap((m) => m.sections.flatMap((s) => s.blocks.map((b) => ({ where: `${m.id}/${s.id}`, b }))))

describe('curriculum content', () => {
  it('has globally unique problem ids', () => {
    const ids = allBlocks.flatMap(({ b }) => (b.kind === 'problem' ? [b.problem.id] : []))
    expect(new Set(ids).size).toBe(ids.length)
    expect(problemIndex.size).toBe(ids.length)
  })

  it('has unique section ids within each module and unique step ids within each problem', () => {
    for (const m of modules) {
      expect(new Set(m.sections.map((s) => s.id)).size).toBe(m.sections.length)
    }
    for (const { problem } of problemIndex.values()) {
      const ids = problem.steps.map((s) => s.id)
      expect(new Set(ids).size, problem.id).toBe(ids.length)
      expect(ids.length, problem.id).toBeGreaterThan(0)
    }
  })

  it('gives every step at least one hint, and every proof a correct strategy', () => {
    for (const { problem } of problemIndex.values()) {
      for (const s of problem.steps) expect(s.hints.length, `${problem.id}/${s.id}`).toBeGreaterThan(0)
      if (problem.kind === 'proof') expect(problem.strategies.some((s) => s.correct), problem.id).toBe(true)
    }
  })

  it('renders every math expression with KaTeX without errors', () => {
    let count = 0
    for (const { where, b } of allBlocks) {
      for (const field of richFields(b)) {
        // An odd number of unescaped $ signs means an unterminated math span.
        expect((field.match(/\$/g) ?? []).length % 2, `${where}: ${field.slice(0, 60)}`).toBe(0)
        for (const { tex, display } of texStrings(field)) {
          count++
          expect(() => katex.renderToString(tex, { displayMode: display, throwOnError: true, strict: 'ignore' }), `${where}: ${tex}`).not.toThrow()
        }
      }
    }
    expect(count).toBeGreaterThan(200)
  })

  it('renders every glossary symbol and description', () => {
    for (const g of glossary) {
      for (const e of g.entries) {
        expect(() => katex.renderToString(e.tex, { throwOnError: true, strict: 'ignore' }), e.name).not.toThrow()
        for (const field of [e.meaning, e.example ?? '']) {
          expect((field.match(/\$/g) ?? []).length % 2, e.name).toBe(0)
          for (const { tex, display } of texStrings(field)) {
            expect(() => katex.renderToString(tex, { displayMode: display, throwOnError: true, strict: 'ignore' }), `${e.name}: ${tex}`).not.toThrow()
          }
        }
      }
    }
  })

  it('module 0 covers the foundations, each section with a quick check and a guided problem', () => {
    const m0 = modules.find((m) => m.number === 0)!
    expect(m0.sections.map((s) => s.id)).toEqual(['algebra', 'functions', 'derivatives', 'optimization-1d', 'integrals', 'limits-series', 'partials', 'matrices', 'notation'])
    for (const s of m0.sections) {
      expect(s.blocks.some((b) => b.kind === 'problem'), `${s.id} has a problem`).toBe(true)
      if (s.id !== 'notation') expect(s.blocks.some((b) => b.kind === 'quickcheck'), `${s.id} has a quick check`).toBe(true)
    }
    for (const b of m0.sections.flatMap((s) => s.blocks)) {
      if (b.kind === 'quickcheck') for (const q of b.questions) expect(q.answer).toBeLessThan(q.options.length)
    }
  })

  it('module 1 covers the agreed outline and includes the Lagrange graph', () => {
    const m1 = modules.find((m) => m.number === 1)!
    expect(m1.sections.map((s) => s.id)).toEqual(['sets-logic', 'sequences', 'topology', 'continuity', 'convexity', 'unconstrained', 'lagrange'])
    expect(m1.sections.some((s) => s.blocks.some((b) => b.kind === 'graph' && b.graph === 'lagrange-utility'))).toBe(true)
    for (const s of m1.sections) {
      expect(s.blocks.some((b) => b.kind === 'refresher'), `${s.id} has a refresher`).toBe(true)
      expect(s.blocks.some((b) => b.kind === 'problem'), `${s.id} has a problem`).toBe(true)
    }
  })
})

describe('foundations diagnostic', async () => {
  const { diagnostic, AREAS } = await import('../src/content/diagnostic')
  const { scoreRun, IDK } = await import('../src/lib/diagnostic')

  it('has valid questions that render in KaTeX', () => {
    expect(new Set(diagnostic.map((q) => q.id)).size).toBe(diagnostic.length)
    for (const q of diagnostic) {
      expect(q.answer).toBeGreaterThanOrEqual(0)
      expect(q.answer).toBeLessThan(q.options.length)
      for (const field of [q.prompt, q.explanation, ...q.options]) {
        for (const { tex, display } of texStrings(field)) {
          expect(() => katex.renderToString(tex, { displayMode: display, throwOnError: true, strict: 'ignore' }), `${q.id}: ${tex}`).not.toThrow()
        }
      }
    }
    for (const a of AREAS) expect(diagnostic.filter((q) => q.area === a.id).length, a.id).toBeGreaterThanOrEqual(3)
  })

  it('scores runs per area', () => {
    const perfect = Object.fromEntries(diagnostic.map((q) => [q.id, q.answer]))
    expect(scoreRun(perfect).every((r) => r.level === 'solid' && r.missedTopics.length === 0)).toBe(true)
    const blank = Object.fromEntries(diagnostic.map((q) => [q.id, IDK]))
    expect(scoreRun(blank).every((r) => r.level === 'rebuild' && r.idk === r.total)).toBe(true)
  })

  it('does not always put the right answer in the same slot', () => {
    expect(new Set(diagnostic.map((q) => q.answer)).size).toBe(4)
  })
})

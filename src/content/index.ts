import type { Module, Problem, Section } from './schema'
import { module0 } from './module0'
import { module1 } from './module1'

/** Register new modules here. Everything else is derived from this list. */
export const modules: Module[] = [module0, module1]

export interface ProblemRef {
  module: Module
  section: Section
  problem: Problem
}

/** Every problem, keyed by problem id (ids are globally unique; a test enforces it). */
export const problemIndex: Map<string, ProblemRef> = new Map(
  modules.flatMap((module) =>
    module.sections.flatMap((section) =>
      section.blocks.flatMap((b) => (b.kind === 'problem' ? [[b.problem.id, { module, section, problem: b.problem }] as const] : [])),
    ),
  ),
)

export function sectionProblems(section: Section): Problem[] {
  return section.blocks.flatMap((b) => (b.kind === 'problem' ? [b.problem] : []))
}

export function stepIds(problem: Problem): string[] {
  return problem.steps.map((s) => s.id)
}

/** The key under which a step's progress and review card are stored. */
export function stepKey(problemId: string, stepId: string): string {
  return `${problemId}/${stepId}`
}

export function findModule(id: string | undefined) {
  return modules.find((m) => m.id === id)
}

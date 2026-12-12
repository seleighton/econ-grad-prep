import type { Module } from '../schema'
import { algebra } from './s1-algebra'
import { functions } from './s2-functions'
import { derivatives } from './s3-derivatives'
import { optimization1 } from './s4-optimization'
import { integrals } from './s5-integrals'
import { limits } from './s6-limits'
import { partials } from './s7-partials'
import { matrices } from './s8-matrices'
import { notation } from './s9-notation'

export const module0: Module = {
  id: 'm0-foundations',
  number: 0,
  title: 'Foundations',
  description:
    'A fast rebuild of the math underneath everything else: algebra, functions, single- and multivariable calculus, series, matrices, and the language of proofs. Every rule comes with why it holds and where economics uses it.',
  sections: [algebra, functions, derivatives, optimization1, integrals, limits, partials, matrices, notation],
}

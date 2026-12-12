import type { Module } from '../schema'
import { notation } from './s0-notation'
import { setsLogic } from './s1-sets-logic'
import { sequences } from './s2-sequences'
import { topology } from './s3-topology'
import { continuity } from './s4-continuity'
import { convexity } from './s5-convexity'
import { unconstrained } from './s6-unconstrained'
import { lagrange } from './s7-lagrange'

export const module1: Module = {
  id: 'm1-analysis-optimization',
  number: 1,
  title: 'Real Analysis & Optimization Refresher',
  description:
    'Proof technique, the topology of ℝⁿ, convexity, and optimization from first-order conditions to Lagrange multipliers, with the physics you already know as the bridge.',
  sections: [notation, setsLogic, sequences, topology, continuity, convexity, unconstrained, lagrange],
}

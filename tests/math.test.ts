import { describe, expect, it } from 'vitest'
import { angleBetween, gradU, mrs, solveCD, utility } from '../src/lib/cobbDouglas'

describe('Cobb–Douglas solution (matches the derivation in Section 7)', () => {
  const cases = [
    { alpha: 0.5, px: 2, py: 1, m: 12 },
    { alpha: 0.3, px: 1.7, py: 3.2, m: 9 },
    { alpha: 0.85, px: 4, py: 1, m: 20 },
  ]

  for (const c of cases) {
    it(`solves ${JSON.stringify(c)}`, () => {
      const s = solveCD(c)
      expect(c.px * s.x + c.py * s.y).toBeCloseTo(c.m, 10) // on the budget line
      expect(mrs(c.alpha, s.x, s.y)).toBeCloseTo(c.px / c.py, 10) // tangency
      const [ux, uy] = gradU(c.alpha, s.x, s.y)
      expect(ux / c.px).toBeCloseTo(s.lambda, 10) // ∇U = λ∇g
      expect(uy / c.py).toBeCloseTo(s.lambda, 10)
      expect(angleBetween([ux, uy], [c.px, c.py])).toBeLessThan(1e-4)
      // Envelope theorem: dU*/dm = λ.
      const h = 1e-6
      expect((solveCD({ ...c, m: c.m + h }).U - solveCD({ ...c, m: c.m - h }).U) / (2 * h)).toBeCloseTo(s.lambda, 6)
      // Brute force: no point on the budget line does better.
      for (let share = 0.01; share < 1; share += 0.01) {
        expect(utility(c.alpha, (share * c.m) / c.px, ((1 - share) * c.m) / c.py)).toBeLessThanOrEqual(s.U + 1e-12)
      }
    })
  }
})

describe('Profit maximization closed form (Section 6)', () => {
  it('satisfies both first-order conditions', () => {
    const [a, b, p, r, w] = [0.3, 0.5, 10, 2, 3]
    const K = Math.pow(p * Math.pow(a, 1 - b) * Math.pow(b, b) * Math.pow(r, b - 1) * Math.pow(w, -b), 1 / (1 - a - b))
    const L = ((b * r) / (a * w)) * K
    expect(p * a * Math.pow(K, a - 1) * Math.pow(L, b)).toBeCloseTo(r, 9)
    expect(p * b * Math.pow(K, a) * Math.pow(L, b - 1)).toBeCloseTo(w, 9)
  })
})

describe('Cobb–Douglas Hessian determinant (Section 5)', () => {
  it('equals ab x^(2a-2) y^(2b-2) (1-a-b)', () => {
    const [a, b, x, y] = [0.4, 0.35, 1.7, 2.3]
    const fxx = a * (a - 1) * x ** (a - 2) * y ** b
    const fyy = b * (b - 1) * x ** a * y ** (b - 2)
    const fxy = a * b * x ** (a - 1) * y ** (b - 1)
    expect(fxx * fyy - fxy ** 2).toBeCloseTo(a * b * x ** (2 * a - 2) * y ** (2 * b - 2) * (1 - a - b), 12)
  })
})

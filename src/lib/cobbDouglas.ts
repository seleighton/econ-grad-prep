/** Closed-form Cobb–Douglas consumer problem: max x^a y^(1-a) s.t. px x + py y = m. */

export interface CDParams {
  alpha: number
  px: number
  py: number
  m: number
}

export const utility = (alpha: number, x: number, y: number) => Math.pow(x, alpha) * Math.pow(y, 1 - alpha)

export function solveCD({ alpha, px, py, m }: CDParams) {
  const x = (alpha * m) / px
  const y = ((1 - alpha) * m) / py
  const U = utility(alpha, x, y)
  return { x, y, U, lambda: U / m }
}

export function gradU(alpha: number, x: number, y: number): [number, number] {
  const U = utility(alpha, x, y)
  return [(alpha * U) / x, ((1 - alpha) * U) / y]
}

/** Marginal rate of substitution U_x / U_y (minus the slope of the indifference curve). */
export const mrs = (alpha: number, x: number, y: number) => (alpha / (1 - alpha)) * (y / x)

/** y on the indifference curve U = c, as a function of x. */
export const indifferenceY = (alpha: number, c: number, x: number) => Math.pow(c / Math.pow(x, alpha), 1 / (1 - alpha))

/** Angle in degrees between two plane vectors. */
export function angleBetween(a: [number, number], b: [number, number]) {
  const dot = a[0] * b[0] + a[1] * b[1]
  const cos = dot / (Math.hypot(...a) * Math.hypot(...b))
  return (Math.acos(Math.min(1, Math.max(-1, cos))) * 180) / Math.PI
}

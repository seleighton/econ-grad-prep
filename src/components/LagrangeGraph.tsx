import { useMemo, useState } from 'react'
import { angleBetween, gradU, indifferenceY, mrs, solveCD, utility } from '../lib/cobbDouglas'
import { MathText } from './MathText'
import { Slider } from './Slider'

// Plot geometry: equal scales on both axes so gradient directions are drawn true.
const SIZE = 296
const ML = 34
const MT = 10
const MB = 30
const MR = 10
const W = ML + SIZE + MR
const H = MT + SIZE + MB
const MAX = 20 // data range [0, MAX] on both axes

const sx = (x: number) => ML + (x / MAX) * SIZE
const sy = (y: number) => MT + SIZE - (y / MAX) * SIZE

function curvePath(alpha: number, c: number) {
  const pts: string[] = []
  const n = 140
  for (let i = 0; i <= n; i++) {
    const x = 0.02 * Math.pow(MAX / 0.02, i / n) // geometric spacing hugs the asymptote
    const y = Math.min(indifferenceY(alpha, c, x), MAX * 3)
    pts.push(`${sx(x).toFixed(1)},${sy(y).toFixed(1)}`)
  }
  return 'M' + pts.join('L')
}

function Arrow({ x, y, dx, dy, color, marker, dashed }: { x: number; y: number; dx: number; dy: number; color: string; marker: string; dashed?: boolean }) {
  return <line x1={x} y1={y} x2={x + dx} y2={y + dy} stroke={color} strokeWidth={dashed ? 2 : 3.5} strokeDasharray={dashed ? '5 4' : undefined} markerEnd={`url(#${marker})`} strokeLinecap="round" />
}

const fmt = (v: number, d = 2) => (Number.isFinite(v) ? v.toFixed(d) : '—')

export function LagrangeGraph() {
  const [alpha, setAlpha] = useState(0.5)
  const [px, setPx] = useState(2)
  const [py, setPy] = useState(1)
  const [m, setM] = useState(12)
  const [mode, setMode] = useState<'optimum' | 'explore'>('optimum')
  const [share, setShare] = useState(0.25)

  const opt = useMemo(() => solveCD({ alpha, px, py, m }), [alpha, px, py, m])
  const s = mode === 'optimum' ? alpha : share
  const pt = { x: (s * m) / px, y: ((1 - s) * m) / py }
  const Upt = utility(alpha, pt.x, pt.y)
  const gU = gradU(alpha, pt.x, pt.y)
  const gG: [number, number] = [px, py]
  const angle = angleBetween(gU, gG)
  const mrsPt = mrs(alpha, pt.x, pt.y)
  const priceRatio = px / py
  const dm = 0.01
  const envelope = (solveCD({ alpha, px, py, m: m + dm }).U - opt.U) / dm

  // Draw ∇g with fixed length; scale ∇U so that at the optimum (∇U = λ∇g) the two coincide.
  const L = 64
  const gNorm = Math.hypot(...gG)
  const uLen = Math.min(150, Math.max(12, (L * Math.hypot(...gU)) / (opt.lambda * gNorm)))
  const uNorm = Math.hypot(...gU)
  const P = { x: sx(pt.x), y: sy(pt.y) }

  const levels = [0.5, 0.72, 1, 1.35, 1.8].map((k) => k * opt.U)

  let advice: string
  if (mode === 'optimum' || Math.abs(mrsPt - priceRatio) < 0.02 * priceRatio) {
    advice = String.raw`Tangent: $\mathrm{MRS}=p_x/p_y$, so $\nabla U=\lambda\nabla g$ and no affordable trade raises utility.`
  } else if (mrsPt > priceRatio) {
    advice = String.raw`$\mathrm{MRS}>p_x/p_y$: you value $x$ more than the market charges for it. Spend more on $x$ (slide right).`
  } else {
    advice = String.raw`$\mathrm{MRS}<p_x/p_y$: $x$ costs more than it is worth to you. Spend more on $y$ (slide left).`
  }

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-3">
      <div className="mb-2 grid grid-cols-2 gap-1 rounded-xl bg-zinc-900 p-1 text-sm font-medium">
        {(['optimum', 'explore'] as const).map((k) => (
          <button key={k} type="button" onClick={() => setMode(k)} className={`min-h-11 rounded-lg ${mode === k ? 'bg-zinc-700 text-zinc-50' : 'text-zinc-400'}`}>
            {k === 'optimum' ? 'Optimum' : 'Explore'}
          </button>
        ))}
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full select-none" role="img" aria-label="Indifference curves, budget line and gradient vectors">
        <defs>
          <clipPath id="plot">
            <rect x={ML} y={MT} width={SIZE} height={SIZE} />
          </clipPath>
          <marker id="head-teal" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
            <path d="M0,0L10,5L0,10z" fill="#5eead4" />
          </marker>
          <marker id="head-amber" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M0,0L10,5L0,10z" fill="#f5b84b" />
          </marker>
        </defs>

        {/* grid and axes */}
        {[5, 10, 15, 20].map((v) => (
          <g key={v}>
            <line x1={sx(v)} y1={MT} x2={sx(v)} y2={MT + SIZE} stroke="#1f1f23" />
            <line x1={ML} y1={sy(v)} x2={ML + SIZE} y2={sy(v)} stroke="#1f1f23" />
            <text x={sx(v)} y={MT + SIZE + 16} fill="#71717a" fontSize="11" textAnchor="middle">{v}</text>
            <text x={ML - 6} y={sy(v) + 4} fill="#71717a" fontSize="11" textAnchor="end">{v}</text>
          </g>
        ))}
        <line x1={ML} y1={MT + SIZE} x2={ML + SIZE} y2={MT + SIZE} stroke="#52525b" />
        <line x1={ML} y1={MT} x2={ML} y2={MT + SIZE} stroke="#52525b" />
        <text x={ML + SIZE} y={H - 2} fill="#a1a1aa" fontSize="12" textAnchor="end">x</text>
        <text x={4} y={MT + 10} fill="#a1a1aa" fontSize="12">y</text>

        <g clipPath="url(#plot)">
          {/* budget set and line */}
          <polygon points={`${sx(0)},${sy(0)} ${sx(m / px)},${sy(0)} ${sx(0)},${sy(m / py)}`} fill="#f5b84b" opacity="0.07" />
          <line x1={sx(0)} y1={sy(m / py)} x2={sx(m / px)} y2={sy(0)} stroke="#f5b84b" strokeWidth="2.5" />

          {/* indifference curves */}
          {levels.map((c, i) => (
            <path key={i} d={curvePath(alpha, c)} fill="none" stroke={i === 2 ? '#5eead4' : '#3f3f46'} strokeWidth={i === 2 ? 2.5 : 1.5} />
          ))}
          {mode === 'explore' && <path d={curvePath(alpha, Upt)} fill="none" stroke="#a78bfa" strokeWidth="1.8" strokeDasharray="6 5" />}

          {/* gradients at the bundle */}
          <Arrow x={P.x} y={P.y} dx={(gU[0] / uNorm) * uLen} dy={-(gU[1] / uNorm) * uLen} color="#5eead4" marker="head-teal" />
          <Arrow x={P.x} y={P.y} dx={(gG[0] / gNorm) * L} dy={-(gG[1] / gNorm) * L} color="#f5b84b" marker="head-amber" dashed />
          <circle cx={P.x} cy={P.y} r="6" fill="#000" stroke={mode === 'optimum' ? '#5eead4' : '#a78bfa'} strokeWidth="3" />
        </g>
      </svg>

      <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 px-1 text-xs text-zinc-400">
        <span><span className="text-teal-300">━</span> ∇U, optimal indifference curve</span>
        <span><span className="text-amber-300">┅</span> ∇g = (pₓ, p<sub>y</sub>), budget line</span>
        {mode === 'explore' && <span><span className="text-violet-300">┅</span> curve through your bundle</span>}
      </div>

      <div className="mt-2 space-y-1 px-1">
        {mode === 'explore' && (
          <Slider label="Share of income spent on x" value={share} min={0.03} max={0.97} step={0.01} onChange={setShare} accent="teal" />
        )}
        <Slider label="α (taste for x)" value={alpha} min={0.1} max={0.9} step={0.05} onChange={setAlpha} />
        <Slider label="Price pₓ" value={px} min={1} max={4} step={0.1} onChange={setPx} />
        <Slider label={<>Price p<sub>y</sub></>} value={py} min={1} max={4} step={0.1} onChange={setPy} />
        <Slider label="Income m" value={m} min={2} max={20} step={0.5} onChange={setM} format={(v) => v.toFixed(1)} />
      </div>

      <div className="mt-3 rounded-xl bg-zinc-900 p-3 text-sm">
        <MathText src={advice} className="text-zinc-200" />
        <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 font-mono text-[13px] tabular-nums">
          <dt className="text-zinc-500">bundle (x, y)</dt>
          <dd className="text-right text-zinc-100">({fmt(pt.x)}, {fmt(pt.y)})</dd>
          <dt className="text-zinc-500">U at bundle</dt>
          <dd className="text-right text-zinc-100">{fmt(Upt, 3)}</dd>
          <dt className="text-zinc-500">MRS vs pₓ/p<sub>y</sub></dt>
          <dd className="text-right text-zinc-100">{fmt(mrsPt)} vs {fmt(priceRatio)}</dd>
          <dt className="text-zinc-500">angle(∇U, ∇g)</dt>
          <dd className="text-right text-zinc-100">{fmt(angle, 1)}°</dd>
          <dt className="text-zinc-500">λ* = U*/m</dt>
          <dd className="text-right text-teal-300">{fmt(opt.lambda, 4)}</dd>
          <dt className="text-zinc-500">ΔU*/Δm (Δm=0.01)</dt>
          <dd className="text-right text-teal-300">{fmt(envelope, 4)}</dd>
        </dl>
        <p className="mt-2 text-xs text-zinc-500">The last two rows agree: the multiplier is the marginal utility of income (envelope theorem).</p>
      </div>

    </div>
  )
}

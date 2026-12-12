import type { Section } from '../schema'

const t = String.raw

export const optimization1: Section = {
  id: 'optimization-1d',
  title: 'Optimization in one variable',
  summary: 'Critical points, the second-derivative test, endpoints, and the monopolist’s problem.',
  blocks: [
    {
      kind: 'definition',
      title: 'The recipe',
      body: t`To find the maximum of a smooth $f$ on an interval:

- **First-order condition (FOC):** solve $f'(x)=0$. These are the *critical points*: at a smooth interior peak or valley, the tangent is flat.
- **Second-order condition (SOC):** at a critical point, $f''(x)<0$ means a local **max** (bending down), $f''(x)>0$ a local **min**. If $f''(x)=0$ the test is silent.
- **Endpoints:** on a closed interval $[a,b]$, also check $f(a)$ and $f(b)$; the best point can sit on the boundary with $f'\ne0$.
- **Global:** if $f''<0$ everywhere (concave), a critical point is *the* global max.`,
    },
    {
      kind: 'bridge',
      title: 'Physics callback',
      body: t`Equilibrium is where the force $-V'(x)$ vanishes; it is stable if $V''(x)>0$ (a valley) and unstable if $V''(x)<0$ (a hilltop). Economists maximize rather than minimize, so the signs flip: a "stable" optimum for a firm has $\pi''<0$.`,
    },
    {
      kind: 'refresher',
      title: 'Solving the FOC: common patterns',
      body: t`- Polynomial: factor. $3x^2-12=0\Rightarrow x^2=4\Rightarrow x=\pm2$; keep only values in the domain.
- Power terms: isolate the power, then raise to the reciprocal power. $\tfrac12x^{-1/2}=\tfrac14\Rightarrow x^{-1/2}=\tfrac12\Rightarrow x=4$.
- Exponentials: isolate $e^{(\cdot)}$, then take logs.
- Never divide both sides by an expression that could be zero; factor it out instead, or you lose solutions.`,
    },
    {
      kind: 'example',
      title: 'Checking an endpoint',
      problem: t`Maximize $f(x)=x^3-3x$ on $[-2,3]$.`,
      solution: t`$f'(x)=3x^2-3=0$ at $x=\pm1$. $f''(x)=6x$: $f''(-1)<0$ (local max), $f''(1)>0$ (local min).

Compare values: $f(-1)=2$, $f(1)=-2$, $f(-2)=-2$, $f(3)=18$. The global max on $[-2,3]$ is at the endpoint $x=3$, not at the local max. A flat tangent is only a *candidate*.`,
    },
    {
      kind: 'quickcheck',
      questions: [
        {
          prompt: t`$f(x)=-x^2+6x+1$ is maximized at`,
          options: [t`$x=6$`, t`$x=3$`, t`$x=-3$`, t`$x=1$`],
          answer: 1,
          explanation: t`$f'(x)=-2x+6=0\Rightarrow x=3$; $f''=-2<0$, so it is the maximum.`,
        },
        {
          prompt: t`At a critical point, $f''(x_0)=5$. Then $x_0$ is`,
          options: [t`a local maximum`, t`a local minimum`, t`an inflection point`, t`impossible to classify`],
          answer: 1,
          explanation: t`Positive second derivative: the graph bends up, so it is a valley.`,
        },
        {
          prompt: t`Maximize $\sqrt x-\tfrac14x$ for $x>0$.`,
          options: [t`$x=2$`, t`$x=4$`, t`$x=16$`, t`$x=\tfrac14$`],
          answer: 1,
          explanation: t`$\tfrac12x^{-1/2}=\tfrac14\Rightarrow x^{-1/2}=\tfrac12\Rightarrow x=4$. The function is concave, so this is the global max.`,
        },
      ],
    },
    {
      kind: 'problem',
      problem: {
        kind: 'derivation',
        id: 'm0-monopoly',
        title: 'The monopolist',
        prompt: t`A monopolist faces inverse demand $P=100-2Q$ and has cost $C(Q)=20Q+Q^2$. Find the profit-maximizing quantity, price, and profit, and compare with the competitive outcome.`,
        steps: [
          {
            id: 'profit',
            goal: t`Write profit $\pi(Q)$ as a function of $Q$ alone.`,
            hints: [t`Profit is revenue $P(Q)Q$ minus cost.`],
            result: t`$$\pi(Q)=(100-2Q)Q-20Q-Q^2=80Q-3Q^2.$$`,
          },
          {
            id: 'foc',
            goal: t`Apply the FOC and solve for $Q^*$.`,
            hints: [t`Set $\pi'(Q)=0$.`],
            result: t`$\pi'(Q)=80-6Q=0\Rightarrow Q^*=\tfrac{40}{3}\approx13.3$.`,
            insight: t`Equivalently $MR=100-4Q$ equals $MC=20+2Q$.`,
          },
          {
            id: 'soc',
            goal: t`Check the SOC, then find $P^*$ and $\pi^*$.`,
            hints: [t`Substitute $Q^*$ into demand and into $\pi$.`],
            result: t`$\pi''=-6<0$, so a maximum. $P^*=100-\tfrac{80}{3}=\tfrac{220}{3}\approx73.3$ and $\pi^*=80\cdot\tfrac{40}3-3\left(\tfrac{40}3\right)^2=\tfrac{1600}{3}\approx533$.`,
          },
          {
            id: 'competitive',
            goal: t`A competitive industry with the same costs would produce where price equals marginal cost. Find that $Q$.`,
            hints: [t`Set $100-2Q=20+2Q$.`],
            result: t`$Q_c=20$ at $P_c=60$. The monopolist restricts output (13.3 vs 20) and raises price (73.3 vs 60).`,
            insight: t`The gap between these outcomes is the deadweight loss of monopoly, the central welfare result of a first micro course.`,
          },
        ],
      },
    },
  ],
}

import type { Section } from '../schema'

const t = String.raw

export const integrals: Section = {
  id: 'integrals',
  title: 'Integrals',
  summary: 'Antiderivatives, the fundamental theorem, area, consumer surplus, and continuous discounting.',
  blocks: [
    {
      kind: 'definition',
      title: 'Antiderivatives and the fundamental theorem',
      body: t`An **antiderivative** of $f$ is any $F$ with $F'=f$. They differ only by a constant, written $\int f(x)\,dx=F(x)+C$.

**Fundamental theorem of calculus:** the area under $f$ from $a$ to $b$ is

$$\int_a^bf(x)\,dx=F(b)-F(a).$$

Integration *adds up* a rate over an interval: integrate marginal cost to get the change in total cost, a flow of income to get a total.`,
    },
    {
      kind: 'definition',
      title: 'The rules you need',
      body: t`- $\displaystyle\int x^n\,dx=\frac{x^{n+1}}{n+1}+C$ for $n\ne-1$
- $\displaystyle\int\frac1x\,dx=\ln|x|+C$
- $\displaystyle\int e^{rx}\,dx=\frac{e^{rx}}r+C$ for $r\ne0$
- Integrals split over sums and pull out constants: $\int(af+bg)=a\int f+b\int g$.
- **Substitution** undoes the chain rule: $\int f'(g(x))g'(x)\,dx=f(g(x))+C$.`,
    },
    {
      kind: 'bridge',
      title: 'Physics callback',
      body: t`Work is $\int F\,dx$ and displacement is $\int v\,dt$. In economics, total cost is the integral of marginal cost, and the present value of an income stream is the integral of discounted payments, which is just "displacement" for money flowing through time.`,
    },
    {
      kind: 'example',
      title: 'Consumer surplus',
      problem: t`Inverse demand is $P(Q)=50-\tfrac12Q$ and the market price is $P=20$. Consumer surplus is the area between the demand curve and the price line, out to the quantity bought. Compute it.`,
      solution: t`At $P=20$: $20=50-\tfrac12Q\Rightarrow Q=60$.

$$CS=\int_0^{60}\Big(50-\tfrac12Q-20\Big)dQ=\Big[30Q-\tfrac14Q^2\Big]_0^{60}=1800-900=900.$$

(A triangle with base 60 and height 30 has area 900, as a check.)`,
    },
    {
      kind: 'refresher',
      title: 'Discrete vs continuous discounting',
      body: t`With annual interest rate $r$, a dollar received in $t$ years is worth today:

- $\dfrac{1}{(1+r)^t}$ with annual compounding,
- $e^{-rt}$ with continuous compounding.

They are close for small $r$ because $\ln(1+r)\approx r$. Continuous time is used in growth theory and finance because $e^{-rt}$ is easy to differentiate and integrate.`,
    },
    {
      kind: 'quickcheck',
      questions: [
        {
          prompt: t`$\displaystyle\int_1^2 3x^2\,dx=$`,
          options: [t`$7$`, t`$9$`, t`$3$`, t`$8$`],
          answer: 0,
          explanation: t`Antiderivative $x^3$: $8-1=7$.`,
        },
        {
          prompt: t`$\displaystyle\int e^{-0.05t}\,dt=$`,
          options: [t`$-0.05e^{-0.05t}+C$`, t`$-20e^{-0.05t}+C$`, t`$20e^{-0.05t}+C$`, t`$e^{-0.05t}+C$`],
          answer: 1,
          explanation: t`$\int e^{rt}dt=e^{rt}/r$ with $r=-0.05$, and $1/(-0.05)=-20$.`,
        },
        {
          prompt: t`Marginal cost is $MC(Q)=4+2Q$. How much does total cost rise going from $Q=0$ to $Q=10$?`,
          options: [t`$24$`, t`$140$`, t`$100$`, t`$104$`],
          answer: 1,
          explanation: t`$\int_0^{10}(4+2Q)\,dQ=[4Q+Q^2]_0^{10}=40+100=140$.`,
        },
      ],
    },
    {
      kind: 'problem',
      problem: {
        kind: 'derivation',
        id: 'm0-perpetuity',
        title: 'Present value of a perpetual income stream',
        prompt: t`An asset pays a continuous flow of $c$ dollars per year forever. With interest rate $r>0$, find its present value $PV=\displaystyle\int_0^\infty ce^{-rt}\,dt$.`,
        steps: [
          {
            id: 'antiderivative',
            goal: t`Find an antiderivative of $ce^{-rt}$ with respect to $t$.`,
            hints: [t`Use $\int e^{at}dt=e^{at}/a$ with $a=-r$.`],
            result: t`$$\int ce^{-rt}\,dt=-\frac cre^{-rt}+C.$$`,
          },
          {
            id: 'finite',
            goal: t`Evaluate from $0$ to a finite horizon $T$.`,
            hints: [t`$F(T)-F(0)$, and $e^0=1$.`],
            result: t`$$\int_0^Tce^{-rt}\,dt=\frac cr\big(1-e^{-rT}\big).$$`,
          },
          {
            id: 'limit',
            goal: t`Let $T\to\infty$.`,
            hints: [t`What happens to $e^{-rT}$ when $r>0$ and $T$ grows?`],
            result: t`$e^{-rT}\to0$, so $PV=\dfrac cr$.`,
            insight: t`A perpetuity paying 5 a year at 5% interest is worth 100. Asset prices, the value of a firm, and the "Gordon growth" formula $c/(r-g)$ all come from this integral.`,
          },
        ],
      },
    },
  ],
}

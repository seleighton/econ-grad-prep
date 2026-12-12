import type { Section } from '../schema'

const t = String.raw

export const limits: Section = {
  id: 'limits-series',
  title: 'Limits and series',
  summary: 'Limits at infinity, geometric series, e as a limit, and discounting a stream of payments.',
  blocks: [
    {
      kind: 'definition',
      title: 'Limits, informally',
      body: t`$\displaystyle\lim_{x\to a}f(x)=L$ means $f(x)$ gets as close to $L$ as you like when $x$ is close enough to $a$. (Module 1 makes "as close as you like" precise.)

**Limits at infinity of ratios:** divide top and bottom by the highest power of the variable.

$$\lim_{n\to\infty}\frac{3n^2+1}{n^2+5n}=\lim_{n\to\infty}\frac{3+1/n^2}{1+5/n}=3.$$

Rule of thumb: if the top's highest power is lower, the limit is 0; if equal, it is the ratio of leading coefficients; if higher, it is $\pm\infty$.

**Growth races:** as $x\to\infty$, any exponential $e^{rx}$ ($r>0$) beats any power $x^n$, and any power $x^a$ ($a>0$) beats $\ln x$.`,
    },
    {
      kind: 'definition',
      title: 'Geometric series',
      body: t`For $|r|<1$:

$$\sum_{k=0}^{\infty}r^k=1+r+r^2+\dots=\frac1{1-r},\qquad\sum_{k=0}^{n-1}r^k=\frac{1-r^n}{1-r}.$$

*Why:* let $S=1+r+\dots+r^{n-1}$. Then $S-rS=1-r^n$, since everything else cancels. As $n\to\infty$, $r^n\to0$ when $|r|<1$.

If $|r|\ge1$ the infinite sum diverges.`,
    },
    {
      kind: 'bridge',
      title: 'Physics callback',
      body: t`A ball that bounces to a fraction $r$ of its previous height travels a total distance that is a geometric series: finite, even though the bounces never end. Discounted utility $\sum_t\beta^tu(c_t)$ in macroeconomics is the same structure, with $\beta<1$ playing the role of the restitution fraction.`,
    },
    {
      kind: 'refresher',
      title: 'e as a limit, and compounding',
      body: t`$$e=\lim_{n\to\infty}\left(1+\frac1n\right)^n\approx2.718,\qquad e^r=\lim_{n\to\infty}\left(1+\frac rn\right)^n.$$

Compounding a rate $r$ more and more often ($n$ times a year) approaches continuous compounding $e^r$. At $r=10\%$: annual gives $1.1$, monthly about $1.1047$, continuous $e^{0.1}\approx1.1052$.`,
    },
    {
      kind: 'quickcheck',
      questions: [
        {
          prompt: t`$\displaystyle\lim_{n\to\infty}\frac{2n+7}{5n^2}=$`,
          options: [t`$\tfrac25$`, t`$0$`, t`$\infty$`, t`$7$`],
          answer: 1,
          explanation: t`The denominator has the higher power, so the ratio goes to 0.`,
        },
        {
          prompt: t`$\displaystyle\sum_{k=0}^\infty(0.9)^k=$`,
          options: [t`$0.9$`, t`$9$`, t`$10$`, t`$\infty$`],
          answer: 2,
          explanation: t`$1/(1-0.9)=10$.`,
        },
        {
          prompt: t`$\displaystyle\sum_{k=1}^\infty(0.5)^k=$`,
          options: [t`$2$`, t`$1$`, t`$0.5$`, t`$\infty$`],
          answer: 1,
          explanation: t`Starting at $k=1$ drops the first term (which is 1) from the sum $2$. Or factor: $0.5\sum_{k\ge0}0.5^k=0.5\cdot2=1$.`,
        },
        {
          prompt: t`Which grows fastest as $x\to\infty$?`,
          options: [t`$x^{10}$`, t`$e^{0.01x}$`, t`$100\ln x$`, t`$1000x$`],
          answer: 1,
          explanation: t`Any exponential with a positive rate eventually beats any power, however small the rate.`,
        },
      ],
    },
    {
      kind: 'problem',
      problem: {
        kind: 'derivation',
        id: 'm0-annuity',
        title: 'Pricing a bond',
        prompt: t`A bond pays a coupon $c$ at the end of each year for $n$ years and then repays face value $F$. With interest rate $r$, show its price is $\ P=\dfrac cr\left(1-(1+r)^{-n}\right)+\dfrac F{(1+r)^n}$.`,
        steps: [
          {
            id: 'sum',
            goal: t`Write the price as a sum of discounted payments.`,
            hints: [t`A payment at the end of year $k$ is worth $1/(1+r)^k$ per dollar today.`],
            result: t`$$P=\sum_{k=1}^n\frac{c}{(1+r)^k}+\frac F{(1+r)^n}.$$`,
          },
          {
            id: 'geometric',
            goal: t`Write the coupon part as a geometric series with ratio $\delta=\dfrac1{1+r}$.`,
            hints: [t`Factor out the first term $c\delta$.`],
            result: t`$$\sum_{k=1}^nc\delta^k=c\delta\sum_{k=0}^{n-1}\delta^k=c\delta\,\frac{1-\delta^n}{1-\delta}.$$`,
          },
          {
            id: 'simplify',
            goal: t`Simplify $\dfrac{\delta}{1-\delta}$.`,
            hints: [t`$1-\delta=\dfrac{r}{1+r}$.`],
            result: t`$\dfrac\delta{1-\delta}=\dfrac{1/(1+r)}{r/(1+r)}=\dfrac1r$, so the coupons are worth $\dfrac cr\big(1-(1+r)^{-n}\big)$, which gives the formula.`,
            insight: t`As $n\to\infty$ the face value term vanishes and the coupons become a perpetuity worth $c/r$, the discrete twin of the integral in Section 5.`,
          },
        ],
      },
    },
  ],
}

import type { Section } from '../schema'

const t = String.raw

export const derivatives: Section = {
  id: 'derivatives',
  title: 'Derivatives',
  summary: 'The derivative as a rate, the core rules, the chain rule, and “marginal” and elasticity.',
  blocks: [
    {
      kind: 'definition',
      title: 'What the derivative is',
      body: t`The derivative of $f$ at $x$ is the slope of the tangent line there, defined as a limit of slopes of ever-shorter secant lines:

$$f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}.$$

It answers: "if $x$ rises by a small amount $dx$, by about how much does $f$ rise?" Answer: $df\approx f'(x)\,dx$.

In economics the derivative is called **marginal**: marginal cost $C'(Q)$ is the approximate cost of one more unit; marginal utility $u'(x)$ is the extra satisfaction from a bit more of $x$.`,
    },
    {
      kind: 'bridge',
      title: 'Physics callback',
      body: t`Velocity is $dx/dt$ and acceleration is $d^2x/dt^2$; force is $-dV/dx$. Nothing about derivatives changes in economics: "marginal cost" is to total cost what velocity is to position.`,
    },
    {
      kind: 'definition',
      title: 'The rules',
      body: t`- Constant: $(c)'=0$. Constant multiple: $(cf)'=cf'$. Sum: $(f+g)'=f'+g'$.
- **Power rule:** $(x^n)'=nx^{n-1}$, for any real $n$. So $(\sqrt x)'=\tfrac12x^{-1/2}$ and $(1/x)'=-1/x^2$.
- **Exponential and log:** $(e^x)'=e^x$, $\ (\ln x)'=1/x$.
- **Product rule:** $(fg)'=f'g+fg'$.
- **Quotient rule:** $\left(\dfrac fg\right)'=\dfrac{f'g-fg'}{g^2}$.
- **Chain rule:** $\big(f(g(x))\big)'=f'(g(x))\cdot g'(x)$: derivative of the outside, evaluated at the inside, times derivative of the inside. So $(e^{rx})'=re^{rx}$ and $\big(\ln g(x)\big)'=g'(x)/g(x)$.`,
    },
    {
      kind: 'example',
      title: 'Chain rule twice',
      problem: t`Differentiate $f(x)=\ln\!\big(1+e^{2x}\big)$.`,
      solution: t`Outside: $\ln(\cdot)$, whose derivative is $1/(\cdot)$. Inside: $1+e^{2x}$, whose derivative is $2e^{2x}$ (chain rule again).

$$f'(x)=\frac{1}{1+e^{2x}}\cdot2e^{2x}=\frac{2e^{2x}}{1+e^{2x}}.$$`,
    },
    {
      kind: 'definition',
      title: 'Elasticity',
      body: t`Elasticity is a derivative measured in *percentages*, so it has no units:

$$\varepsilon=\frac{dQ/Q}{dP/P}=\frac{dQ}{dP}\cdot\frac PQ=\frac{d\ln Q}{d\ln P}.$$

A price elasticity of demand of $-2$ means a 1% price rise cuts quantity by about 2%. Demand is **elastic** if $|\varepsilon|>1$, **inelastic** if $|\varepsilon|<1$.

The last form is why economists regress logs on logs: in $\ln Q=a+b\ln P$, the coefficient $b$ *is* the elasticity.`,
    },
    {
      kind: 'refresher',
      title: 'Second derivatives and curvature',
      body: t`$f''(x)$ is the derivative of $f'$: how fast the slope changes.

- $f''>0$: slope increasing, graph bends up (**convex**), like $x^2$.
- $f''<0$: slope decreasing, graph bends down (**concave**), like $\sqrt x$ or $\ln x$.

Diminishing marginal utility is the statement $u''<0$; increasing marginal cost is $C''>0$.`,
    },
    {
      kind: 'quickcheck',
      questions: [
        {
          prompt: t`$\dfrac{d}{dx}\big(3x^4-2\sqrt x\big)=$`,
          options: [t`$12x^3-x^{-1/2}$`, t`$12x^3-2x^{-1/2}$`, t`$12x^3-\tfrac12x^{-1/2}$`, t`$3x^3-x^{-1/2}$`],
          answer: 0,
          explanation: t`$(3x^4)'=12x^3$ and $(2x^{1/2})'=2\cdot\tfrac12x^{-1/2}=x^{-1/2}$.`,
        },
        {
          prompt: t`$\dfrac{d}{dx}\big(x^2e^{x}\big)=$`,
          options: [t`$2xe^x$`, t`$(x^2+2x)e^x$`, t`$x^2e^x$`, t`$2xe^{x}+e^x$`],
          answer: 1,
          explanation: t`Product rule: $2x\cdot e^x+x^2\cdot e^x$.`,
        },
        {
          prompt: t`$\dfrac{d}{dx}\,(5-x^2)^3=$`,
          options: [t`$3(5-x^2)^2$`, t`$-6x(5-x^2)^2$`, t`$-2x(5-x^2)^3$`, t`$6x(5-x^2)^2$`],
          answer: 1,
          explanation: t`Chain rule: $3(5-x^2)^2\cdot(-2x)$.`,
        },
        {
          prompt: t`Demand is $Q=100P^{-1.5}$. The price elasticity of demand is`,
          options: [t`$-150$`, t`$-1.5$`, t`$1.5$`, t`It depends on $P$.`],
          answer: 1,
          explanation: t`$\ln Q=\ln100-1.5\ln P$, so $d\ln Q/d\ln P=-1.5$ at every price. Power functions have constant elasticity.`,
        },
      ],
    },
    {
      kind: 'problem',
      problem: {
        kind: 'derivation',
        id: 'm0-linear-elasticity',
        title: 'Elasticity along a linear demand curve',
        prompt: t`Demand is $Q=100-2P$. Find the price elasticity as a function of $P$, and the price at which demand is unit elastic.`,
        steps: [
          {
            id: 'derivative',
            goal: t`Compute $dQ/dP$.`,
            hints: [t`The slope of a line.`],
            result: t`$\dfrac{dQ}{dP}=-2$.`,
          },
          {
            id: 'formula',
            goal: t`Plug into $\varepsilon=\dfrac{dQ}{dP}\cdot\dfrac PQ$.`,
            hints: [t`Write $Q$ in terms of $P$ so the answer depends on $P$ only.`],
            result: t`$$\varepsilon(P)=-2\cdot\frac{P}{100-2P}=\frac{-2P}{100-2P}.$$`,
          },
          {
            id: 'unit',
            goal: t`Find where $\varepsilon=-1$.`,
            hints: [t`Solve $\dfrac{2P}{100-2P}=1$.`],
            result: t`$2P=100-2P\Rightarrow P=25$. Demand is elastic above 25 and inelastic below.`,
            insight: t`Constant slope, but changing elasticity. $P=25$ is exactly the revenue-maximizing price from the worked example in Section 2: revenue peaks where demand is unit elastic.`,
          },
        ],
      },
    },
    {
      kind: 'problem',
      problem: {
        kind: 'derivation',
        id: 'm0-marginal-revenue',
        title: 'Marginal revenue and elasticity',
        prompt: t`Revenue is $R(Q)=P(Q)\,Q$ for a downward-sloping inverse demand $P(Q)$. Show that $MR=P\left(1+\dfrac1\varepsilon\right)$, where $\varepsilon$ is the price elasticity of demand.`,
        steps: [
          {
            id: 'product',
            goal: t`Differentiate $R(Q)=P(Q)Q$.`,
            hints: [t`Product rule: both $P$ and $Q$ depend on $Q$.`],
            result: t`$$MR=R'(Q)=P'(Q)\,Q+P.$$`,
          },
          {
            id: 'factor',
            goal: t`Factor out $P$.`,
            hints: [t`$P'(Q)Q+P=P\left(1+\frac{Q}{P}P'(Q)\right)$.`],
            result: t`$$MR=P\left(1+\frac{dP}{dQ}\cdot\frac QP\right).$$`,
          },
          {
            id: 'elasticity',
            goal: t`Recognize the bracketed term.`,
            hints: [t`$\dfrac{dP}{dQ}\dfrac QP$ is the reciprocal of $\dfrac{dQ}{dP}\dfrac PQ$.`],
            result: t`$\dfrac{dP}{dQ}\cdot\dfrac QP=\dfrac1\varepsilon$, so $MR=P\left(1+\dfrac1\varepsilon\right)$.`,
            insight: t`With $\varepsilon=-1$, $MR=0$: revenue is at its peak. A monopolist sets $MR=MC>0$, so it always operates where demand is elastic.`,
          },
        ],
      },
    },
  ],
}

import type { Section } from '../schema'

const t = String.raw

export const functions: Section = {
  id: 'functions',
  title: 'Functions and their graphs',
  summary: 'Domain, composition, inverses, and the five function shapes economics runs on.',
  blocks: [
    {
      kind: 'definition',
      title: 'What a function is',
      body: t`A function $f:X\to Y$ assigns to each input $x$ in the **domain** $X$ exactly one output $f(x)$ in $Y$. The set of outputs actually reached is the **range**.

- **Composition:** $(g\circ f)(x)=g(f(x))$. Apply $f$ first, then $g$. Order matters: if $f(x)=x+1$ and $g(x)=x^2$, then $g(f(x))=(x+1)^2$ but $f(g(x))=x^2+1$.
- **Inverse:** $f^{-1}$ undoes $f$: $f^{-1}(f(x))=x$. It exists when $f$ never takes the same value twice (it is *one-to-one*). To find it, solve $y=f(x)$ for $x$.
- **Increasing** means $x_1<x_2\Rightarrow f(x_1)<f(x_2)$. Increasing functions preserve order, which is why you can maximize $\ln u$ instead of $u$ and get the same answer.`,
    },
    {
      kind: 'definition',
      title: 'The five shapes',
      body: t`- **Linear** $f(x)=a+bx$: constant slope $b$. Demand curves in textbooks, budget lines.
- **Quadratic** $f(x)=ax^2+bx+c$: a parabola, opening up if $a>0$, down if $a<0$; vertex at $x=-b/(2a)$. Profit with linear demand, variance.
- **Power** $f(x)=x^a$ for $x>0$: increasing if $a>0$; bends down (diminishing returns) if $0<a<1$, bends up if $a>1$. Production and utility functions.
- **Exponential** $f(x)=e^{rx}$: always positive; grows (or decays if $r<0$) at a constant *percentage* rate $r$. Growth, compounding, discounting.
- **Logarithm** $f(x)=\ln x$: the inverse of $e^x$; increasing but ever flatter. Log utility, elasticities.`,
    },
    {
      kind: 'bridge',
      title: 'Physics callback',
      body: t`These are the same shapes you met as position and potential: $x(t)=x_0+vt$ is linear, projectile height is quadratic, gravitational and Coulomb potentials are power laws ($r^{-1}$), and RC-circuit charging is exponential. Economics simply attaches different names to the variables.`,
    },
    {
      kind: 'refresher',
      title: 'Slope and lines',
      body: t`The slope between two points is $\dfrac{\Delta y}{\Delta x}=\dfrac{y_2-y_1}{x_2-x_1}$.

The line through $(x_0,y_0)$ with slope $m$ is $y-y_0=m(x-x_0)$.

A budget line $p_xx+p_yy=m$ solved for $y$ is $y=\dfrac m{p_y}-\dfrac{p_x}{p_y}x$: intercept $m/p_y$, slope $-p_x/p_y$. The slope is the market rate at which you trade $y$ for $x$.`,
    },
    {
      kind: 'example',
      title: 'Inverse demand',
      problem: t`Demand is $Q=100-2P$. Write price as a function of quantity (the *inverse demand* curve), and find total revenue $R$ as a function of $Q$.`,
      solution: t`Solve for $P$: $2P=100-Q$, so $P(Q)=50-\tfrac12Q$.

Revenue is price times quantity: $R(Q)=P(Q)\cdot Q=50Q-\tfrac12Q^2$, a downward parabola with vertex at $Q=-50/(2\cdot(-\tfrac12))=50$. Revenue is largest at $Q=50$, $P=25$.`,
    },
    {
      kind: 'quickcheck',
      questions: [
        {
          prompt: t`If $f(x)=2x$ and $g(x)=x+3$, then $f(g(1))=$`,
          options: [t`$5$`, t`$8$`, t`$6$`, t`$4$`],
          answer: 1,
          explanation: t`Inside first: $g(1)=4$, then $f(4)=8$.`,
        },
        {
          prompt: t`The inverse of $f(x)=e^{2x}$ is`,
          options: [t`$\tfrac12\ln x$`, t`$\ln(2x)$`, t`$e^{-2x}$`, t`$2\ln x$`],
          answer: 0,
          explanation: t`Solve $y=e^{2x}$: $\ln y=2x$, so $x=\tfrac12\ln y$.`,
        },
        {
          prompt: t`Which function shows *diminishing returns* (increasing, but ever more slowly) for $x>0$?`,
          options: [t`$x^2$`, t`$e^x$`, t`$\sqrt x$`, t`$3x$`],
          answer: 2,
          explanation: t`$\sqrt x=x^{1/2}$ is a power function with exponent between 0 and 1: increasing and concave.`,
        },
        {
          prompt: t`A budget line is $4x+2y=40$. Its slope in the $(x,y)$ plane is`,
          options: [t`$-4$`, t`$-2$`, t`$-\tfrac12$`, t`$20$`],
          answer: 1,
          explanation: t`$y=20-2x$. The slope is $-p_x/p_y=-4/2=-2$: one more $x$ costs two $y$.`,
        },
      ],
    },
    {
      kind: 'problem',
      problem: {
        kind: 'derivation',
        id: 'm0-equilibrium',
        title: 'Market equilibrium',
        prompt: t`Demand is $Q_d=120-3P$ and supply is $Q_s=2P-30$. Find the equilibrium price and quantity, then find the new equilibrium if a tax of $t=10$ per unit is paid by sellers.`,
        steps: [
          {
            id: 'set-equal',
            goal: t`Write the equilibrium condition and solve for $P^*$.`,
            hints: [t`Equilibrium means quantity demanded equals quantity supplied.`],
            result: t`$120-3P=2P-30\ \Rightarrow\ 150=5P\ \Rightarrow\ P^*=30$.`,
          },
          {
            id: 'quantity',
            goal: t`Find $Q^*$ and check it in both equations.`,
            hints: [t`Substitute $P^*$ into either curve.`],
            result: t`$Q^*=120-90=30$ and $2(30)-30=30$. $\checkmark$`,
          },
          {
            id: 'tax',
            goal: t`With a per-unit tax $t$ on sellers, sellers keep $P-t$. Rewrite supply and solve again.`,
            hints: [t`Supply responds to the price sellers keep: $Q_s=2(P-10)-30$.`],
            result: t`$120-3P=2P-50\ \Rightarrow\ P=34$, $Q=18$. Buyers pay 34, sellers keep 24.`,
            insight: t`Buyers bear 4 of the 10 and sellers 6. The side with the less elastic (steeper) curve bears more of a tax, whoever legally pays it.`,
          },
        ],
      },
    },
  ],
}

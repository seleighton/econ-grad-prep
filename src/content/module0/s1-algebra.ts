import type { Section } from '../schema'

const t = String.raw

export const algebra: Section = {
  id: 'algebra',
  title: 'Algebra toolkit',
  summary: 'Exponents, logarithms, fractions, and inequalities: the moves every later derivation uses.',
  blocks: [
    {
      kind: 'text',
      body: t`Graduate economics derivations fail far more often on algebra than on the "real" idea. This section rebuilds the handful of rules you need so that, later on, a derivation is only about the idea.

For each rule, read the one-line *why*. If you know why a rule holds, you can rebuild it under exam pressure instead of trying to remember it.`,
    },
    {
      kind: 'definition',
      title: 'Exponent rules',
      body: t`For $x>0$ and any real $a,b$:

- $x^a\cdot x^b=x^{a+b}$. *Why:* $a$ copies times $b$ copies is $a+b$ copies.
- $\dfrac{x^a}{x^b}=x^{a-b}$, so in particular $x^0=1$ and $x^{-a}=\dfrac1{x^a}$.
- $(x^a)^b=x^{ab}$. *Why:* $b$ groups of $a$ copies.
- $(xy)^a=x^ay^a$, but $(x+y)^a\ne x^a+y^a$ in general.
- $x^{1/n}=\sqrt[n]{x}$, so $x^{1/2}=\sqrt x$ and $x^{3/2}=x\sqrt x$.`,
    },
    {
      kind: 'example',
      title: 'Simplifying a Cobb–Douglas expression',
      problem: t`Simplify $\dfrac{K^{0.3}L^{0.7}}{K}$ and write it with a single power of $K/L$.`,
      solution: t`$$\frac{K^{0.3}L^{0.7}}{K}=K^{0.3-1}L^{0.7}=K^{-0.7}L^{0.7}=\left(\frac{L}{K}\right)^{0.7}=\left(\frac{K}{L}\right)^{-0.7}.$$

This is output per unit of capital, and it depends only on the labor-to-capital ratio. Manipulations like this are how you show that a production function has constant returns to scale.`,
    },
    {
      kind: 'definition',
      title: 'Logarithms',
      body: t`$\ln x$ is the power you raise $e\approx2.718$ to in order to get $x$: $\ e^{\ln x}=x$ and $\ln(e^y)=y$. It is defined only for $x>0$.

- $\ln(xy)=\ln x+\ln y$. *Why:* exponents add when you multiply.
- $\ln(x/y)=\ln x-\ln y$
- $\ln(x^a)=a\ln x$
- $\ln1=0$, and $\ln x<0$ for $0<x<1$.
- $\ln(x+y)$ has **no** simplification.

**Why economists love logs:** they turn products into sums and powers into coefficients. Taking logs of $Y=AK^\alpha L^{1-\alpha}$ gives $\ln Y=\ln A+\alpha\ln K+(1-\alpha)\ln L$, which is linear and ready for regression. Small changes in $\ln x$ are percentage changes: $\Delta\ln x\approx\Delta x/x$.`,
    },
    {
      kind: 'bridge',
      title: 'Physics callback',
      body: t`You have used logs this way before: radioactive decay $N=N_0e^{-\lambda t}$ becomes the straight line $\ln N=\ln N_0-\lambda t$, and pH is $-\log_{10}[\mathrm H^+]$. The decibel scale is a log too. Economists do the same thing with GDP: a constant growth rate is a straight line on a log scale.`,
    },
    {
      kind: 'refresher',
      title: 'Fractions without fear',
      body: t`- **Add** by finding a common denominator: $\dfrac ab+\dfrac cd=\dfrac{ad+bc}{bd}$.
- **Divide** by multiplying by the reciprocal: $\dfrac{a/b}{c/d}=\dfrac ab\cdot\dfrac dc=\dfrac{ad}{bc}$.
- **Cancel** only common *factors*, never terms: $\dfrac{2x}{2y}=\dfrac xy$, but $\dfrac{x+2}{y+2}\ne\dfrac xy$.
- Splitting works over a sum in the numerator, not the denominator: $\dfrac{a+b}{c}=\dfrac ac+\dfrac bc$, but $\dfrac{c}{a+b}\ne\dfrac ca+\dfrac cb$.`,
    },
    {
      kind: 'definition',
      title: 'Inequalities',
      body: t`Inequalities follow the same rules as equations, with one exception:

- You may add or subtract anything on both sides.
- You may multiply or divide both sides by a **positive** number.
- Multiplying or dividing by a **negative** number **flips** the inequality: $-2x<6\iff x>-3$.
- Multiplying by something whose sign you do not know is not allowed until you split into cases.

Absolute value: $|x|<c\iff-c<x<c$, and $|x|>c\iff x>c$ or $x<-c$.`,
    },
    {
      kind: 'quickcheck',
      questions: [
        {
          prompt: t`$x^{1/2}\cdot x^{3/2}=$`,
          options: [t`$x^{3/4}$`, t`$x^2$`, t`$x^{3}$`, t`$2x$`],
          answer: 1,
          explanation: t`Add exponents: $\tfrac12+\tfrac32=2$.`,
        },
        {
          prompt: t`$\ln\!\left(\dfrac{x^3}{y}\right)=$`,
          options: [t`$\dfrac{3\ln x}{\ln y}$`, t`$3\ln x-\ln y$`, t`$\ln3x-\ln y$`, t`$(\ln x)^3-\ln y$`],
          answer: 1,
          explanation: t`Quotient becomes a difference, and the power comes down as a coefficient.`,
        },
        {
          prompt: t`Solve $3-2x>7$.`,
          options: [t`$x>-2$`, t`$x<-2$`, t`$x>2$`, t`$x<2$`],
          answer: 1,
          explanation: t`Subtract 3: $-2x>4$. Divide by $-2$ and **flip**: $x<-2$.`,
        },
        {
          prompt: t`Solve $5e^{0.1t}=20$ for $t$.`,
          options: [t`$t=10\ln4$`, t`$t=\ln4/10$`, t`$t=40$`, t`$t=10\ln 15$`],
          answer: 0,
          explanation: t`Divide by 5: $e^{0.1t}=4$. Take logs: $0.1t=\ln4$, so $t=10\ln4\approx13.9$.`,
        },
      ],
    },
    {
      kind: 'problem',
      problem: {
        kind: 'derivation',
        id: 'm0-doubling-time',
        title: 'The rule of 70',
        prompt: t`An economy grows at a constant rate $g$ per year, so GDP is $Y(t)=Y_0e^{gt}$. Find how long it takes GDP to double, and explain why economists say "divide 70 by the growth rate in percent".`,
        steps: [
          {
            id: 'setup',
            goal: t`Write the equation that says GDP has doubled at time $T$.`,
            hints: [t`Doubled means $Y(T)=2Y_0$.`],
            result: t`$$Y_0e^{gT}=2Y_0.$$`,
          },
          {
            id: 'isolate',
            goal: t`Cancel $Y_0$ and take logs of both sides.`,
            hints: [t`$\ln(e^{gT})=gT$.`],
            result: t`$$e^{gT}=2\quad\Longrightarrow\quad gT=\ln2\quad\Longrightarrow\quad T=\frac{\ln2}{g}.$$`,
          },
          {
            id: 'rule',
            goal: t`Evaluate $\ln2$ and rewrite with $g$ in percent.`,
            hints: [t`$\ln2\approx0.693$. If $g=0.02$, the growth rate in percent is $100g=2$.`],
            result: t`$T=\dfrac{0.693}{g}=\dfrac{69.3}{100g}\approx\dfrac{70}{\text{growth rate in \%}}$. At 2% growth GDP doubles in about 35 years; at 7%, in about 10.`,
            insight: t`Same math as half-life: $t_{1/2}=\ln2/\lambda$. Growth is decay with the sign flipped.`,
          },
        ],
      },
    },
    {
      kind: 'problem',
      problem: {
        kind: 'derivation',
        id: 'm0-log-linearize',
        title: 'Log-linearize a production function',
        prompt: t`Take $Y=AK^\alpha L^{1-\alpha}$. Show that the growth rate of output is a weighted sum of the growth rates of $A$, $K$ and $L$. (This is the basis of *growth accounting*.)`,
        steps: [
          {
            id: 'logs',
            goal: t`Take natural logs of both sides and expand.`,
            hints: [t`Log of a product is a sum; powers become coefficients.`],
            result: t`$$\ln Y=\ln A+\alpha\ln K+(1-\alpha)\ln L.$$`,
          },
          {
            id: 'changes',
            goal: t`Take the change $\Delta$ of both sides, using $\Delta\ln x\approx\Delta x/x$.`,
            hints: [t`$\alpha$ is a constant, so $\Delta(\alpha\ln K)=\alpha\,\Delta\ln K$.`],
            result: t`$$\frac{\Delta Y}{Y}\approx\frac{\Delta A}{A}+\alpha\frac{\Delta K}{K}+(1-\alpha)\frac{\Delta L}{L}.$$`,
          },
          {
            id: 'interpret',
            goal: t`If capital grows 4%, labor 1%, $\alpha=0.3$ and output grows 3%, how much growth is left unexplained?`,
            hints: [t`Solve the previous line for $\Delta A/A$.`],
            result: t`$\dfrac{\Delta A}{A}\approx3\%-0.3(4\%)-0.7(1\%)=3-1.2-0.7=1.1\%$. This residual is *total factor productivity* growth, the "Solow residual".`,
          },
        ],
      },
    },
  ],
}

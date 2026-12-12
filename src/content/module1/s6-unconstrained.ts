import type { Section } from '../schema'

const t = String.raw

export const unconstrained: Section = {
  id: 'unconstrained',
  title: 'Unconstrained optimization',
  summary: 'First- and second-order conditions, a firm’s profit maximization, and least squares.',
  blocks: [
    {
      kind: 'definition',
      title: 'First- and second-order conditions',
      body: t`Let $f:U\to\mathbb R$ be $C^2$ on an open set $U\subseteq\mathbb R^n$.

- **FOC (necessary):** if $x^*$ is a local max, then $\nabla f(x^*)=0$.
- **SOC (necessary):** if $x^*$ is a local max, then $D^2f(x^*)$ is negative semidefinite.
- **SOC (sufficient):** if $\nabla f(x^*)=0$ and $D^2f(x^*)$ is negative definite, then $x^*$ is a strict local max.
- **Global:** if $U$ is convex and $f$ is concave, any $x^*$ with $\nabla f(x^*)=0$ is a global max.

All of it comes from the second-order Taylor expansion $f(x^*+h)=f(x^*)+\nabla f(x^*)\cdot h+\tfrac12h^\top D^2f(x^*)h+o(\|h\|^2)$.`,
      verify: { source: 'Simon & Blume, Ch. 17; Sundaram, A First Course in Optimization Theory, Ch. 4' },
    },
    {
      kind: 'bridge',
      title: 'Physics bridge: equilibrium and stability',
      body: t`$\nabla V=0$ is "net force is zero", and a positive definite Hessian of $V$ is "the restoring force points back toward equilibrium". Economics flips the sign because we maximize: $\nabla\pi=0$ says the marginal benefit of every input equals its marginal cost, and a negative definite Hessian says deviations make you worse off. The eigenvalues of the Hessian play the role of the squared normal-mode frequencies.`,
    },
    {
      kind: 'refresher',
      title: 'Matrix calculus you will need',
      body: t`For $x\in\mathbb R^n$, constant vector $a$ and constant matrix $A$:

- $\nabla_x(a^\top x)=a$
- $\nabla_x(x^\top Ax)=(A+A^\top)x$, which is $2Ax$ when $A$ is symmetric
- $D^2_x(x^\top Ax)=A+A^\top$
- $(AB)^\top=B^\top A^\top$, and $x^\top A x$ is a scalar, so it equals its own transpose.`,
    },
    {
      kind: 'problem',
      problem: {
        kind: 'derivation',
        id: 'profit-max-cd',
        title: 'Profit maximization with Cobb–Douglas technology',
        prompt: t`A competitive firm sells output at price $p$ and rents capital at $r$ and labor at $w$. Its technology is $f(K,L)=K^aL^b$ with $a,b>0$ and $a+b<1$. Find the profit-maximizing $K^*$ and confirm it is a maximum.

$$\max_{K,L>0}\ \pi(K,L)=pK^aL^b-rK-wL$$`,
        steps: [
          {
            id: 'foc',
            goal: t`Write the two first-order conditions.`,
            hints: [t`Differentiate $\pi$ with respect to $K$ and to $L$ and set each to zero.`],
            result: t`$$paK^{a-1}L^b=r,\qquad pbK^aL^{b-1}=w.$$`,
            insight: t`Value of marginal product equals factor price, for each input.`,
          },
          {
            id: 'ratio',
            goal: t`Divide the FOCs to get $L$ in terms of $K$.`,
            hints: [t`Most powers cancel in the ratio.`],
            result: t`$$\frac{a}{b}\frac{L}{K}=\frac rw\quad\Longrightarrow\quad L=\frac{b\,r}{a\,w}K.$$`,
            insight: t`The marginal rate of technical substitution equals the factor price ratio. This expansion path is a ray because Cobb–Douglas is homothetic.`,
          },
          {
            id: 'solve-K',
            goal: t`Substitute into the capital FOC and solve for $K^*$.`,
            hints: [t`You get $K^{a+b-1}$ times constants equals $r$.`, t`Raise both sides to the power $\frac{1}{a+b-1}$, or equivalently $-\frac{1}{1-a-b}$.`],
            result: t`$$K^*=\Big(p\,a^{1-b}\,b^{b}\,r^{b-1}\,w^{-b}\Big)^{\frac{1}{1-a-b}}.$$`,
            insight: t`$a+b<1$ is what makes the exponent finite and positive. With constant returns, a competitive firm's scale is indeterminate.`,
          },
          {
            id: 'soc',
            goal: t`Verify the second-order condition without recomputing any Hessian.`,
            hints: [t`$D^2\pi=p\,D^2f$, since the cost terms are linear.`, t`You found the sign of $D^2f$ for Cobb–Douglas in the convexity section.`],
            result: t`$D^2\pi=p\,D^2f$, and $D^2f$ is negative definite on $\mathbb R^2_{++}$ when $a+b<1$. So $\pi$ is strictly concave, and the critical point is the unique global maximum.`,
          },
        ],
        verify: { source: 'Varian, Microeconomic Analysis, Ch. 1–2; check the closed form by substituting back into both FOCs' },
      },
    },
    {
      kind: 'problem',
      problem: {
        kind: 'derivation',
        id: 'ols',
        title: 'Least squares as an optimization problem',
        prompt: t`Given data $y\in\mathbb R^n$ and a regressor matrix $X\in\mathbb R^{n\times k}$ with full column rank, find the $\beta$ that minimizes $S(\beta)=(y-X\beta)^\top(y-X\beta)$, and show it is a global minimum.`,
        steps: [
          {
            id: 'expand',
            goal: t`Expand $S(\beta)$ into terms constant, linear and quadratic in $\beta$.`,
            hints: [t`$(y-X\beta)^\top=y^\top-\beta^\top X^\top$.`, t`The two cross terms are equal scalars.`],
            result: t`$$S(\beta)=y^\top y-2\beta^\top X^\top y+\beta^\top X^\top X\beta.$$`,
          },
          {
            id: 'gradient',
            goal: t`Take the gradient and set it to zero.`,
            hints: [t`Use the matrix calculus refresher. $X^\top X$ is symmetric.`],
            result: t`$$\nabla S=-2X^\top y+2X^\top X\beta=0\quad\Longrightarrow\quad X^\top X\beta=X^\top y.$$`,
            insight: t`These are the *normal equations*: the residual $y-X\beta$ is orthogonal to every column of $X$. Geometrically, $X\hat\beta$ is the orthogonal projection of $y$ onto the column space of $X$.`,
          },
          {
            id: 'solve',
            goal: t`Solve for $\hat\beta$. Why is the inverse allowed?`,
            hints: [t`Show $X^\top X$ is positive definite: compute $v^\top X^\top Xv$.`],
            result: t`For $v\ne0$, $v^\top X^\top Xv=\|Xv\|^2>0$ because full column rank means $Xv\ne0$. So $X^\top X$ is positive definite, hence invertible, and $$\hat\beta=(X^\top X)^{-1}X^\top y.$$`,
          },
          {
            id: 'global',
            goal: t`Argue that $\hat\beta$ is the global minimum.`,
            hints: [t`What is the Hessian, and does it depend on $\beta$?`],
            result: t`$D^2S=2X^\top X$ is positive definite and constant, so $S$ is strictly convex on all of $\mathbb R^k$. The unique critical point is the unique global minimizer.`,
            insight: t`Same logic as a strictly convex potential with one equilibrium. In your first econometrics course this derivation is day one.`,
          },
        ],
      },
    },
  ],
}

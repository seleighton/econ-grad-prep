import type { Section } from '../schema'

const t = String.raw

export const partials: Section = {
  id: 'partials',
  title: 'Partial derivatives',
  summary: 'Partials, gradients, the multivariable chain rule, implicit differentiation, and the Hessian.',
  blocks: [
    {
      kind: 'definition',
      title: 'Partial derivatives',
      body: t`For $f(x,y)$, the partial derivative $\dfrac{\partial f}{\partial x}$ (also written $f_x$) is the ordinary derivative in $x$ **with $y$ held fixed**. Treat every other variable as a constant.

$$f(x,y)=x^2y+y^3:\qquad f_x=2xy,\qquad f_y=x^2+3y^2.$$

Economic reading: for output $F(K,L)$, $F_L$ is the marginal product of labor, the extra output from a bit more labor with capital unchanged. *Ceteris paribus* is literally a partial derivative.`,
    },
    {
      kind: 'definition',
      title: 'Gradient, total differential, Hessian',
      body: t`- **Gradient:** $\nabla f=(f_x,f_y)$. It points in the direction of steepest increase and is perpendicular to the level curves $f=c$.
- **Total differential:** $df=f_x\,dx+f_y\,dy$. Changing both inputs a little changes $f$ by the sum of the separate effects.
- **Hessian:** the matrix of second partials, $H=\begin{pmatrix}f_{xx}&f_{xy}\\f_{yx}&f_{yy}\end{pmatrix}$. For smooth functions $f_{xy}=f_{yx}$ (Young's theorem), so $H$ is symmetric.`,
    },
    {
      kind: 'bridge',
      title: 'Physics callback',
      body: t`Force is $-\nabla V$, and equipotential surfaces are perpendicular to the field lines. In economics the level curves of utility are **indifference curves** and those of a production function are **isoquants**; $\nabla u$ points toward "better" bundles and is perpendicular to the indifference curve. This is the picture behind Lagrange multipliers in Module 1.`,
    },
    {
      kind: 'definition',
      title: 'Chain rule and implicit differentiation',
      body: t`**Chain rule.** If $z=f(x(t),y(t))$ then

$$\frac{dz}{dt}=f_x\frac{dx}{dt}+f_y\frac{dy}{dt}.$$

**Implicit differentiation.** Along a level curve $F(x,y)=c$, $dF=0$, so $F_x\,dx+F_y\,dy=0$ and

$$\frac{dy}{dx}=-\frac{F_x}{F_y}.$$

Applied to an indifference curve $u(x,y)=\bar u$: the slope is $-u_x/u_y$, and $u_x/u_y$ is the **marginal rate of substitution (MRS)**, how much $y$ you would give up for one more $x$.`,
    },
    {
      kind: 'quickcheck',
      questions: [
        {
          prompt: t`For $f(x,y)=x^3y^2$, $f_x=$`,
          options: [t`$3x^2y^2$`, t`$2x^3y$`, t`$3x^2+2y$`, t`$6x^2y$`],
          answer: 0,
          explanation: t`Treat $y^2$ as a constant multiplier: $3x^2\cdot y^2$.`,
        },
        {
          prompt: t`For $f(x,y)=xe^{y}$, $f_{xy}=$`,
          options: [t`$0$`, t`$e^y$`, t`$xe^y$`, t`$1$`],
          answer: 1,
          explanation: t`$f_x=e^y$, then differentiate in $y$: $e^y$. (Same as $f_{yx}$: $f_y=xe^y$, then in $x$: $e^y$.)`,
        },
        {
          prompt: t`$u(x,y)=xy$. The MRS $u_x/u_y$ at $(2,6)$ is`,
          options: [t`$\tfrac13$`, t`$3$`, t`$12$`, t`$-3$`],
          answer: 1,
          explanation: t`$u_x=y=6$ and $u_y=x=2$, so MRS $=3$: you would give up 3 units of $y$ for one more $x$.`,
        },
      ],
    },
    {
      kind: 'problem',
      problem: {
        kind: 'derivation',
        id: 'm0-mrs-cd',
        title: 'MRS of Cobb–Douglas utility',
        prompt: t`For $u(x,y)=x^{\alpha}y^{1-\alpha}$, find the slope of the indifference curve through $(x,y)$, and show it depends only on $y/x$.`,
        steps: [
          {
            id: 'partials',
            goal: t`Compute $u_x$ and $u_y$.`,
            hints: [t`Power rule in one variable, the other held fixed.`],
            result: t`$u_x=\alpha x^{\alpha-1}y^{1-\alpha}$ and $u_y=(1-\alpha)x^\alpha y^{-\alpha}$.`,
          },
          {
            id: 'ratio',
            goal: t`Form $u_x/u_y$ and simplify with exponent rules.`,
            hints: [t`Subtract exponents of $x$ and of $y$ separately.`],
            result: t`$$\frac{u_x}{u_y}=\frac{\alpha}{1-\alpha}\,x^{\alpha-1-\alpha}\,y^{1-\alpha+\alpha}=\frac{\alpha}{1-\alpha}\cdot\frac yx.$$`,
          },
          {
            id: 'slope',
            goal: t`State the slope of the indifference curve.`,
            hints: [t`Implicit differentiation: $dy/dx=-u_x/u_y$.`],
            result: t`$\dfrac{dy}{dx}=-\dfrac{\alpha}{1-\alpha}\dfrac yx$. It depends only on the ratio $y/x$, so the curves have the same slope along any ray from the origin (*homothetic* preferences).`,
          },
        ],
      },
    },
    {
      kind: 'problem',
      problem: {
        kind: 'derivation',
        id: 'm0-euler',
        title: 'Constant returns and Euler’s theorem',
        prompt: t`For $F(K,L)=K^{\alpha}L^{1-\alpha}$, show that $K\,F_K+L\,F_L=F$. Interpret: if each input is paid its marginal product, total payments exactly exhaust output.`,
        steps: [
          {
            id: 'partials',
            goal: t`Compute $F_K$ and $F_L$, writing each in terms of $F$.`,
            hints: [t`$\alpha K^{\alpha-1}L^{1-\alpha}=\alpha F/K$.`],
            result: t`$F_K=\alpha\dfrac FK$ and $F_L=(1-\alpha)\dfrac FL$.`,
          },
          {
            id: 'sum',
            goal: t`Compute $K F_K+L F_L$.`,
            hints: [t`Multiply and add.`],
            result: t`$KF_K+LF_L=\alpha F+(1-\alpha)F=F$. $\checkmark$`,
            insight: t`Capital's share of income is $KF_K/F=\alpha$ and labor's is $1-\alpha$. Labor's share in US data has hovered around 0.6–0.7, which is why $\alpha\approx1/3$ is the standard calibration.`,
          },
        ],
      },
    },
  ],
}

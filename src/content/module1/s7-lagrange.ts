import type { Section } from '../schema'

const t = String.raw

export const lagrange: Section = {
  id: 'lagrange',
  title: 'Lagrange multipliers & constrained mechanics',
  summary: 'Tangency, constraint forces, the multiplier as a shadow price, and the envelope theorem.',
  blocks: [
    {
      kind: 'definition',
      title: 'Lagrange’s theorem (equality constraints)',
      body: t`Let $f:\mathbb R^n\to\mathbb R$ and $g:\mathbb R^n\to\mathbb R^m$ be $C^1$, with $m<n$. Suppose $x^*$ is a local maximum of $f$ on $\{x: g(x)=c\}$ and the **constraint qualification** holds: $Dg(x^*)$ has rank $m$. Then there is a unique $\lambda\in\mathbb R^m$ with

$$\nabla f(x^*)=\sum_{j=1}^m\lambda_j\nabla g_j(x^*).$$

Equivalently, $(x^*,\lambda)$ is a critical point of the Lagrangian $\mathcal L(x,\lambda)=f(x)+\lambda\cdot\big(c-g(x)\big)$.

This is a *necessary* condition. Sufficiency needs second-order information (bordered Hessian) or concavity of $\mathcal L$ in $x$. If the constraint qualification fails, the maximizer need not satisfy the Lagrange condition at all.`,
      verify: { source: 'Simon & Blume, Thm 18.2; Sundaram, Thm 5.1' },
    },
    {
      kind: 'bridge',
      title: 'Physics bridge: λ is the constraint force',
      body: t`You have seen this before, in Goldstein. A bead slides on a frictionless wire $g(q)=c$ under a potential $V$. The wire can only push *normal to itself*, so the constraint force is $\lambda\nabla g$ for some scalar $\lambda$ (d'Alembert: constraint forces do no virtual work). Static equilibrium is

$$-\nabla V+\lambda\nabla g=0\quad\Longleftrightarrow\quad \nabla V=\lambda\nabla g,$$

which is precisely the Lagrange condition for minimizing $V$ subject to $g=c$. Your Euler–Lagrange equations with multipliers, $\frac{d}{dt}\frac{\partial L}{\partial\dot q_i}-\frac{\partial L}{\partial q_i}=\lambda\frac{\partial g}{\partial q_i}$, are the dynamic version of the same idea.

The dictionary:

- potential energy $V$ $\leftrightarrow$ (minus) utility or profit
- the wire $g(q)=c$ $\leftrightarrow$ the budget line $p\cdot x=m$
- the normal force $\lambda\nabla g$ $\leftrightarrow$ the "pull" of the budget against the consumer's desire for more
- the work to shift the wire, $dV^*/dc=\lambda$ $\leftrightarrow$ the **shadow price** of income, $dU^*/dm=\lambda$

The last line is the envelope theorem, and it is the reason economists care about multipliers at all.`,
    },
    {
      kind: 'refresher',
      title: 'Envelope theorem',
      body: t`Let $V(c)=\max_x\{f(x;c): g(x;c)=0\}$ with Lagrangian $\mathcal L(x,\lambda;c)$. Under smoothness and a unique, regular optimum,

$$\frac{dV}{dc}=\frac{\partial\mathcal L}{\partial c}\Big|_{(x^*(c),\lambda^*(c))}.$$

You differentiate *only the explicit* dependence on $c$, because the indirect effects through $x^*(c)$ vanish by the FOCs. With $\mathcal L=f(x)+\lambda(c-g(x))$ this gives $dV/dc=\lambda^*$.`,
    },
    {
      kind: 'refresher',
      title: 'Bordered Hessian (two variables, one constraint)',
      body: t`For $\max f(x,y)$ s.t. $g(x,y)=c$, at a critical point of $\mathcal L$ form

$$\bar H=\begin{pmatrix}0&g_x&g_y\\ g_x&\mathcal L_{xx}&\mathcal L_{xy}\\ g_y&\mathcal L_{xy}&\mathcal L_{yy}\end{pmatrix}.$$

- $\det\bar H>0$: strict local **max**.
- $\det\bar H<0$: strict local **min**.

The test checks the definiteness of $D^2_x\mathcal L$ only on the tangent space of the constraint, $\{h:\nabla g\cdot h=0\}$. Curvature in directions you cannot move in is irrelevant.`,
      verify: { source: 'Simon & Blume, Thm 19.6' },
    },
    {
      kind: 'graph',
      graph: 'lagrange-utility',
      caption: t`Drag the sliders. At the optimum, $\nabla U$ (teal) and the budget normal $\nabla g=(p_x,p_y)$ (amber) are parallel, and $\lambda$ is the ratio of their lengths. Switch to **Explore** and slide a bundle along the budget line: away from the optimum the arrows tilt apart, and the gap shows which way to trade.`,
    },
    {
      kind: 'problem',
      problem: {
        kind: 'derivation',
        id: 'spring-on-wire',
        title: 'Warm-up: a spring on a wire',
        prompt: t`A bead is tied to the origin by a spring, so $V(x,y)=\tfrac k2(x^2+y^2)$, and slides on the straight wire $x+y=c$ with $c>0$. Find the equilibrium, the constraint force, and $dV^*/dc$.`,
        steps: [
          {
            id: 'lagrangian',
            goal: t`Write the Lagrangian for minimizing $V$ on the wire, and its first-order conditions.`,
            hints: [t`Use $\mathcal L=V-\lambda(x+y-c)$, so that $\nabla V=\lambda\nabla g$.`],
            result: t`$$kx=\lambda,\qquad ky=\lambda,\qquad x+y=c.$$`,
          },
          {
            id: 'solve',
            goal: t`Solve for $x^*, y^*, \lambda^*$.`,
            hints: [t`The first two equations force $x=y$.`],
            result: t`$x^*=y^*=c/2$ and $\lambda^*=kc/2$.`,
          },
          {
            id: 'force',
            goal: t`What force does the wire exert on the bead?`,
            hints: [t`It is $\lambda\nabla g$.`],
            result: t`$\lambda^*\nabla g=\tfrac{kc}2(1,1)$: normal to the wire, pointing away from the origin, exactly cancelling the spring force $-\nabla V=-\tfrac{kc}{2}(1,1)$.`,
          },
          {
            id: 'envelope',
            goal: t`Compute $V^*(c)$ and check $dV^*/dc=\lambda^*$.`,
            hints: [t`Substitute $x^*=y^*=c/2$ into $V$.`],
            result: t`$V^*(c)=\tfrac k2\cdot2\cdot\tfrac{c^2}{4}=\tfrac{kc^2}4$, so $\dfrac{dV^*}{dc}=\dfrac{kc}2=\lambda^*$.`,
            insight: t`Moving the wire outward by $dc$ costs work $\lambda^*\,dc$. In the consumer problem, the same identity says one more dollar of income raises maximal utility by $\lambda^*$.`,
          },
        ],
      },
    },
    {
      kind: 'problem',
      problem: {
        kind: 'derivation',
        id: 'cobb-douglas-ump',
        title: 'Cobb–Douglas utility maximization',
        prompt: t`Solve $$\max_{x,y>0}\ U(x,y)=x^\alpha y^{1-\alpha}\quad\text{s.t.}\quad p_xx+p_yy=m,$$ with $0<\alpha<1$, $p_x,p_y,m>0$. Find $x^*,y^*$ and the multiplier $\lambda^*$. (This is the problem in the interactive graph.)`,
        steps: [
          {
            id: 'lagrangian',
            goal: t`Write the Lagrangian and the three first-order conditions.`,
            hints: [t`$\mathcal L=x^\alpha y^{1-\alpha}+\lambda(m-p_xx-p_yy)$.`, t`$\partial U/\partial x=\alpha x^{\alpha-1}y^{1-\alpha}$, which can be written as $\alpha U/x$.`],
            result: t`$$\frac{\alpha U}{x}=\lambda p_x,\qquad\frac{(1-\alpha)U}{y}=\lambda p_y,\qquad p_xx+p_yy=m.$$`,
          },
          {
            id: 'mrs',
            goal: t`Divide the first two conditions. What economic condition do you get?`,
            hints: [t`$\lambda$ and $U$ cancel.`],
            result: t`$$\mathrm{MRS}=\frac{\alpha}{1-\alpha}\frac yx=\frac{p_x}{p_y}.$$`,
            insight: t`Tangency: the indifference curve's slope equals the budget line's slope. That is the picture of $\nabla U\parallel\nabla g$ in the graph.`,
          },
          {
            id: 'lambda',
            goal: t`Find $\lambda^*$ with a trick: multiply the first FOC by $x$, the second by $y$, and add.`,
            hints: [t`The left sides add to $\alpha U+(1-\alpha)U$.`, t`The right sides add to $\lambda(p_xx+p_yy)$, and you know what that equals.`],
            result: t`$$U=\lambda m\quad\Longrightarrow\quad\lambda^*=\frac{U^*}{m}.$$`,
            insight: t`This is Euler's theorem for a function homogeneous of degree one: $x\,U_x+y\,U_y=U$.`,
          },
          {
            id: 'demands',
            goal: t`Recover the demands $x^*$ and $y^*$.`,
            hints: [t`From the first FOC, $x=\alpha U/(\lambda p_x)$. Substitute $U/\lambda=m$.`],
            result: t`$$x^*=\frac{\alpha m}{p_x},\qquad y^*=\frac{(1-\alpha)m}{p_y}.$$`,
            insight: t`Constant expenditure shares: the consumer spends fraction $\alpha$ of income on $x$ whatever the prices. Cross-price effects are zero. Check this in the graph by moving $p_y$ and watching $x^*$ stay put.`,
          },
          {
            id: 'soc',
            goal: t`Why is this critical point a maximum and not a minimum or saddle?`,
            hints: [t`Recall the existence and uniqueness results from Sections 4–5.`, t`$U$ is strictly quasiconcave on $\mathbb R^2_{++}$ and the budget set is convex.`],
            result: t`A maximum exists (Weierstrass on the compact budget set; it is interior because $U=0$ on the axes while $U>0$ inside). $U$ is strictly quasiconcave, so the maximizer is unique, and at an interior regular maximum the Lagrange condition must hold. The unique critical point is therefore the maximum.`,
          },
        ],
        verify: { source: 'Mas-Colell, Whinston & Green, Example 3.D.1; Varian, Microeconomic Analysis, Ch. 7' },
      },
    },
    {
      kind: 'problem',
      problem: {
        kind: 'derivation',
        id: 'envelope-check',
        title: 'λ is the marginal utility of income',
        prompt: t`Using the solution above, compute the indirect utility function $V(p_x,p_y,m)=U(x^*,y^*)$ and verify the envelope theorem: $\partial V/\partial m=\lambda^*$.`,
        steps: [
          {
            id: 'indirect',
            goal: t`Substitute the demands into $U$.`,
            hints: [t`Every factor is linear in $m$, and the exponents sum to 1.`],
            result: t`$$V=\left(\frac{\alpha m}{p_x}\right)^{\alpha}\left(\frac{(1-\alpha)m}{p_y}\right)^{1-\alpha}=m\left(\frac{\alpha}{p_x}\right)^{\alpha}\left(\frac{1-\alpha}{p_y}\right)^{1-\alpha}.$$`,
          },
          {
            id: 'differentiate',
            goal: t`Differentiate with respect to $m$ and compare with $\lambda^*$.`,
            hints: [t`$V$ is linear in $m$.`],
            result: t`$$\frac{\partial V}{\partial m}=\left(\frac{\alpha}{p_x}\right)^{\alpha}\left(\frac{1-\alpha}{p_y}\right)^{1-\alpha}=\frac Vm=\lambda^*.\ \checkmark$$`,
          },
          {
            id: 'roy',
            goal: t`Bonus: use the envelope theorem with respect to $p_x$ to derive Roy's identity, $x^*=-\dfrac{\partial V/\partial p_x}{\partial V/\partial m}$.`,
            hints: [t`$\partial\mathcal L/\partial p_x=-\lambda x$, evaluated at the optimum.`],
            result: t`Envelope: $\dfrac{\partial V}{\partial p_x}=-\lambda^*x^*$. Divide by $\dfrac{\partial V}{\partial m}=\lambda^*$: $\ x^*=-\dfrac{\partial V/\partial p_x}{\partial V/\partial m}$. Check: $\partial V/\partial p_x=-\alpha V/p_x$, so the ratio is $\alpha V/(p_x\cdot V/m)=\alpha m/p_x$. $\checkmark$`,
            insight: t`Roy's identity recovers demand from indirect utility. Duality results like this make up a large part of first-year micro, and every one of them is the envelope theorem in disguise.`,
          },
        ],
      },
    },
  ],
}

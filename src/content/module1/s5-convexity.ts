import type { Section } from '../schema'

const t = String.raw

export const convexity: Section = {
  id: 'convexity',
  title: 'Convex sets & functions',
  summary: 'Convexity, concavity, quasiconcavity, Hessian tests, and uniqueness of optima.',
  blocks: [
    {
      kind: 'definition',
      title: 'Convex sets, concave and quasiconcave functions',
      body: t`Let $C\subseteq\mathbb R^n$. Throughout, $t\in[0,1]$.

- $C$ is **convex** if $x,y\in C\Rightarrow tx+(1-t)y\in C$.
- $f:C\to\mathbb R$ on convex $C$ is **concave** if $f(tx+(1-t)y)\ge tf(x)+(1-t)f(y)$, and **strictly concave** if the inequality is strict whenever $x\ne y$ and $t\in(0,1)$.
- $f$ is **quasiconcave** if every upper contour set $\{x: f(x)\ge c\}$ is convex. Equivalently $f(tx+(1-t)y)\ge\min\{f(x),f(y)\}$.

Concave implies quasiconcave, but not conversely. Quasiconcavity is *ordinal*: it survives any increasing transformation, which is why consumer theory uses it for utility. Concavity is *cardinal* and matters for production, risk aversion, and welfare.`,
      verify: { source: 'Simon & Blume, Ch. 21; Mas-Colell, Whinston & Green, Math Appendix M.C' },
    },
    {
      kind: 'refresher',
      title: 'Definiteness and leading principal minors',
      body: t`For a symmetric matrix $H$, let $D_k$ be the determinant of its top-left $k\times k$ block.

- $H$ negative definite $\iff$ $(-1)^kD_k>0$ for all $k$: signs alternate $D_1<0,\ D_2>0,\ D_3<0,\dots$
- $H$ positive definite $\iff$ $D_k>0$ for all $k$.
- For **semi**definiteness the leading minors are not enough: you must check *all* principal minors.
- For $2\times2$: $H=\begin{pmatrix}a&b\\b&c\end{pmatrix}$ is negative definite iff $a<0$ and $ac-b^2>0$.

A $C^2$ function on an open convex set is concave iff its Hessian is negative semidefinite everywhere; a negative definite Hessian everywhere is sufficient (not necessary) for strict concavity. ($-x^4$ is strictly concave with $f''(0)=0$.)`,
    },
    {
      kind: 'bridge',
      title: 'Physics bridge: convex potentials and unique equilibria',
      body: t`A system with a strictly convex potential energy $V$ has exactly one equilibrium, and it is stable: $\nabla V=0$ has one solution and the Hessian there is positive definite. An economist maximizing a strictly concave objective on a convex set gets the mirror image: at most one optimum, and any local maximum is global. "Small oscillations about equilibrium" in Goldstein are the same Hessian you use for second-order conditions, with the sign flipped.`,
    },
    {
      kind: 'problem',
      problem: {
        kind: 'proof',
        id: 'intersection-convex',
        title: 'Intersections of convex sets are convex',
        statement: t`Let $\{C_\alpha\}_{\alpha\in I}$ be any family of convex subsets of $\mathbb R^n$ (the index set $I$ may be infinite). Prove that $C=\bigcap_\alpha C_\alpha$ is convex.`,
        strategies: [
          {
            strategy: 'direct',
            correct: true,
            feedback: t`Yes. Unwind the definitions: take two points of $C$ and show the segment stays in $C$.`,
          },
          {
            strategy: 'induction',
            correct: false,
            feedback: t`Induction would only reach finite intersections, and the claim is for any index set.`,
          },
        ],
        steps: [
          {
            id: 'take',
            goal: t`Pick the objects the definition of convexity quantifies over.`,
            hints: [t`Convexity is a statement about every pair of points and every weight.`],
            claim: t`Let $x,y\in C$ and $t\in[0,1]$, and set $z=tx+(1-t)y$.`,
            justification: t`To prove a $\forall$ statement, fix arbitrary elements.`,
          },
          {
            id: 'each',
            goal: t`Show $z$ belongs to each $C_\alpha$.`,
            hints: [t`$x$ and $y$ lie in *every* $C_\alpha$.`],
            claim: t`For each $\alpha$: $x,y\in C_\alpha$ and $C_\alpha$ is convex, so $z\in C_\alpha$.`,
            justification: t`Definition of intersection, then convexity of $C_\alpha$.`,
          },
          {
            id: 'conclude',
            goal: t`Conclude.`,
            hints: [t`In every set means in the intersection.`],
            claim: t`Hence $z\in\bigcap_\alpha C_\alpha=C$, so $C$ is convex. $\blacksquare$`,
            justification: t`Definition of intersection.`,
          },
        ],
        takeaway: t`This is why budget sets, production sets defined by linear constraints, and feasible sets of linear programs are convex: each is an intersection of half-spaces.`,
      },
    },
    {
      kind: 'problem',
      problem: {
        kind: 'proof',
        id: 'strict-concave-unique',
        title: 'Strict concavity gives a unique maximizer',
        statement: t`Let $C$ be convex and $f:C\to\mathbb R$ strictly concave. Prove that $f$ has at most one maximizer on $C$.`,
        strategies: [
          {
            strategy: 'contradiction',
            correct: true,
            feedback: t`Yes. Suppose two distinct maximizers, then look at their midpoint.`,
          },
          {
            strategy: 'direct',
            correct: false,
            feedback: t`"At most one" is a uniqueness claim. Uniqueness proofs almost always assume two and show they coincide or derive a contradiction.`,
          },
        ],
        steps: [
          {
            id: 'assume',
            goal: t`Set up the contradiction.`,
            hints: [t`What would the failure of "at most one" look like?`],
            claim: t`Suppose $x\ne y$ are both maximizers, so $f(x)=f(y)=M:=\max_C f$.`,
            justification: t`Negation of uniqueness. Two maximizers must give the same value $M$.`,
          },
          {
            id: 'midpoint',
            goal: t`Find a feasible point that does better.`,
            hints: [t`Convexity of $C$ makes some new point feasible.`, t`Try $t=\tfrac12$ in the definition of strict concavity.`],
            claim: t`Let $z=\tfrac12x+\tfrac12y\in C$. By strict concavity, $f(z)>\tfrac12f(x)+\tfrac12f(y)=M$.`,
            justification: t`$z\in C$ by convexity; strict inequality because $x\ne y$ and $t=\tfrac12\in(0,1)$.`,
          },
          {
            id: 'contradict',
            goal: t`Finish.`,
            hints: [t`Compare $f(z)$ with $M$.`],
            claim: t`$f(z)>M=\max_Cf$ with $z\in C$ is impossible. So there is at most one maximizer. $\blacksquare$`,
            justification: t`Definition of maximum.`,
          },
        ],
        takeaway: t`Combine with Weierstrass: continuous + compact gives *existence*, strictly concave (or strictly quasiconcave) + convex gives *uniqueness*. That pair is why Walrasian demand is a function rather than a correspondence.`,
      },
    },
    {
      kind: 'problem',
      problem: {
        kind: 'derivation',
        id: 'cobb-douglas-hessian',
        title: 'When is Cobb–Douglas concave?',
        prompt: t`Let $f(x,y)=x^ay^b$ on $\mathbb R^2_{++}$ with $a,b>0$. Use the Hessian to find exactly when $f$ is concave, and when its Hessian is negative definite.`,
        steps: [
          {
            id: 'second-partials',
            goal: t`Compute the three second partial derivatives.`,
            hints: [t`$f_x=ax^{a-1}y^b$. Differentiate again in each variable.`],
            result: t`$$f_{xx}=a(a-1)x^{a-2}y^b,\quad f_{yy}=b(b-1)x^ay^{b-2},\quad f_{xy}=ab\,x^{a-1}y^{b-1}.$$`,
          },
          {
            id: 'determinant',
            goal: t`Compute $\det H=f_{xx}f_{yy}-f_{xy}^2$ and factor it.`,
            hints: [t`Every term carries the same power $x^{2a-2}y^{2b-2}$. Pull it out.`, t`Also pull out $ab$, leaving $(a-1)(b-1)-ab$.`],
            result: t`$$\det H=ab\,x^{2a-2}y^{2b-2}\big[(1-a)(1-b)-ab\big]=ab\,x^{2a-2}y^{2b-2}\,(1-a-b).$$`,
          },
          {
            id: 'classify',
            goal: t`Read off the conditions for negative semidefiniteness and negative definiteness.`,
            hints: [t`Use the $2\times2$ test: sign of $f_{xx}$ and sign of $\det H$.`, t`Semidefiniteness needs both diagonal entries $\le0$ *and* $\det H\ge0$.`],
            result: t`$H$ is negative definite iff $a<1$ and $a+b<1$ (then $b<1$ too). $H$ is negative semidefinite iff $a\le1$, $b\le1$ and $a+b\le1$, which given $a,b>0$ is just $a+b\le1$. So $f$ is concave iff $a+b\le1$.`,
            insight: t`$a+b$ is the degree of homogeneity, i.e. returns to scale. Decreasing returns ($a+b<1$) give strict concavity, which a profit-maximizing firm needs for an interior, unique optimum. With $a+b>1$, $f$ is still quasiconcave, which is all a consumer needs.`,
          },
        ],
        verify: { source: 'Simon & Blume, Ch. 21 (Cobb–Douglas concavity example)' },
      },
    },
  ],
}

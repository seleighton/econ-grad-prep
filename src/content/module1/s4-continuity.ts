import type { Section } from '../schema'

const t = String.raw

export const continuity: Section = {
  id: 'continuity',
  title: 'Continuity',
  summary: 'Three equivalent definitions, an ε–δ proof, and the Weierstrass extreme value theorem.',
  blocks: [
    {
      kind: 'definition',
      title: 'Three faces of continuity',
      body: t`For $f:X\subseteq\mathbb R^n\to\mathbb R^m$ and $a\in X$, these are equivalent:

- **ε–δ:** $\forall\varepsilon>0\ \exists\delta>0\ \forall x\in X:\ \|x-a\|<\delta\Rightarrow\|f(x)-f(a)\|<\varepsilon$.
- **Sequential:** for every sequence $x_k\to a$ in $X$, $f(x_k)\to f(a)$.
- **Topological** (for continuity on all of $X$): the preimage of every open set is open in $X$.

Use whichever is shortest. The sequential form is usually best for proving things *about* continuous functions; ε–δ is for proving that a specific function is continuous.`,
      verify: { source: 'Rudin, Def. 4.5, Thm 4.2 and Thm 4.8' },
    },
    {
      kind: 'definition',
      title: 'Weierstrass extreme value theorem',
      body: t`If $K\subseteq\mathbb R^n$ is nonempty and compact and $f:K\to\mathbb R$ is continuous, then $f$ attains a maximum and a minimum on $K$.

This is *the* existence theorem of consumer and producer theory. Compactness comes from the constraint set (Section 3) and continuity from assumptions on preferences or technology.`,
      verify: { source: 'Rudin, Thm 4.16' },
    },
    {
      kind: 'refresher',
      title: 'Choosing δ: the "restrict first" trick',
      body: t`When $|f(x)-f(a)|$ factors as $|x-a|\cdot(\text{something depending on }x)$, you cannot let $\delta$ depend on $x$. Instead:

- First restrict $\delta\le1$, so $|x-a|<1$, which bounds the "something" by a constant $C$ that depends only on $a$.
- Then require $\delta\le\varepsilon/C$.
- Take $\delta=\min(1,\varepsilon/C)$.`,
    },
    {
      kind: 'problem',
      problem: {
        kind: 'proof',
        id: 'x-squared-continuous',
        title: 'x² is continuous (ε–δ)',
        statement: t`Prove from the ε–δ definition that $f(x)=x^2$ is continuous at every $a\in\mathbb R$.`,
        strategies: [
          {
            strategy: 'epsilon-delta',
            correct: true,
            feedback: t`Yes. You are asked to prove that a *specific* function is continuous, which is what the ε–δ definition is built for.`,
          },
          {
            strategy: 'direct',
            correct: false,
            feedback: t`"Products of continuous functions are continuous" would do it, but it presupposes exactly the kind of argument this exercise asks you to write.`,
          },
        ],
        steps: [
          {
            id: 'factor',
            goal: t`Rewrite $|f(x)-f(a)|$ so that $|x-a|$ appears as a factor.`,
            hints: [t`Difference of squares.`],
            claim: t`$|x^2-a^2|=|x-a|\,|x+a|$.`,
            justification: t`Algebra: $x^2-a^2=(x-a)(x+a)$.`,
          },
          {
            id: 'bound',
            goal: t`Bound the factor $|x+a|$ by a constant, using $\delta\le1$.`,
            hints: [t`If $|x-a|<1$, how big can $|x|$ be?`, t`$|x+a|\le|x|+|a|$.`],
            claim: t`If $|x-a|<1$ then $|x|<|a|+1$, so $|x+a|\le|x|+|a|<2|a|+1$.`,
            justification: t`Triangle inequality twice: $|x|\le|x-a|+|a|$, then $|x+a|\le|x|+|a|$.`,
          },
          {
            id: 'delta',
            goal: t`Choose $\delta$ and verify it works.`,
            hints: [t`You need both $\delta\le1$ and $|x-a|(2|a|+1)<\varepsilon$.`],
            claim: t`Given $\varepsilon>0$, let $\delta=\min\!\left(1,\frac{\varepsilon}{2|a|+1}\right)$. If $|x-a|<\delta$ then $|x^2-a^2|<\delta(2|a|+1)\le\varepsilon$. $\blacksquare$`,
            justification: t`Both restrictions on $\delta$ hold, and we combine the previous two steps.`,
          },
        ],
        takeaway: t`$\delta$ depends on $a$: the steeper $f$ is near $a$, the smaller $\delta$ must be. When one $\delta$ works for every $a$, $f$ is **uniformly continuous**, which $x^2$ is not on $\mathbb R$ but is on any compact interval (Heine–Cantor).`,
      },
    },
    {
      kind: 'problem',
      problem: {
        kind: 'proof',
        id: 'ump-existence',
        title: 'Utility maximization has a solution',
        statement: t`Let $u:\mathbb R^n_+\to\mathbb R$ be continuous, $p\gg0$ and $m>0$. Prove that the problem $\max\{u(x): x\in B(p,m)\}$ has a solution.`,
        strategies: [
          {
            strategy: 'direct',
            correct: true,
            feedback: t`Yes. This is an application of Weierstrass: check each hypothesis and conclude.`,
          },
          {
            strategy: 'construction',
            correct: false,
            feedback: t`With a general $u$ you cannot write the maximizer down. Existence has to come from a theorem, not a formula.`,
          },
        ],
        steps: [
          {
            id: 'nonempty',
            goal: t`Check that the constraint set is nonempty.`,
            hints: [t`Find one affordable bundle.`],
            claim: t`$0\in B(p,m)$ since $p\cdot0=0\le m$. So $B(p,m)\neq\varnothing$.`,
            justification: t`Direct check; uses $m\ge0$.`,
          },
          {
            id: 'compact',
            goal: t`Check compactness.`,
            hints: [t`You proved this in the previous section.`],
            claim: t`$B(p,m)$ is compact.`,
            justification: t`The budget set compactness result (Section 3), which needs $p\gg0$.`,
          },
          {
            id: 'apply',
            goal: t`Apply the right theorem.`,
            hints: [t`Continuous function, nonempty compact set.`],
            claim: t`$u$ restricted to $B(p,m)$ is continuous, so by the Weierstrass theorem it attains a maximum at some $x^*\in B(p,m)$. $\blacksquare$`,
            justification: t`Weierstrass extreme value theorem.`,
          },
        ],
        takeaway: t`Now that a maximizer exists, first-order (Lagrange) conditions can characterize it. Without existence, a solution to the FOCs might not be a maximum at all.`,
        verify: { source: 'Mas-Colell, Whinston & Green, Prop. 3.D.1' },
      },
    },
  ],
}

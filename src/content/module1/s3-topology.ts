import type { Section } from '../schema'

const t = String.raw

export const topology: Section = {
  id: 'topology',
  title: 'Open & closed sets, compactness',
  summary: 'Balls, open and closed sets, Heine–Borel, and why budget sets are compact.',
  blocks: [
    {
      kind: 'definition',
      title: 'Open and closed sets in ℝⁿ',
      body: t`The open ball is $B_r(x)=\{y:\|y-x\|<r\}$.

- $U$ is **open** if every point of $U$ has a ball around it inside $U$: $\forall x\in U\ \exists r>0: B_r(x)\subseteq U$.
- $F$ is **closed** if its complement is open. Equivalently, $F$ contains the limit of every convergent sequence of its points.
- $K$ is **compact** if every open cover has a finite subcover. In $\mathbb R^n$ (**Heine–Borel**) this is the same as closed and bounded, and the same as *sequentially compact*: every sequence in $K$ has a subsequence converging to a point of $K$.

"Closed" is not the opposite of "open". $\mathbb R^n$ and $\varnothing$ are both, and $[0,1)$ is neither.`,
      verify: { source: 'Rudin, Def. 2.18, Thm 2.41 (Heine–Borel in ℝᵏ)' },
    },
    {
      kind: 'refresher',
      title: 'Closedness through continuous functions',
      body: t`The fastest way to show a set is closed is almost never the definition. Instead:

- If $g:\mathbb R^n\to\mathbb R$ is continuous, then $\{x: g(x)\le c\}$, $\{x:g(x)\ge c\}$ and $\{x:g(x)=c\}$ are closed, and $\{x:g(x)<c\}$ is open. (Preimages of closed/open sets under continuous maps.)
- Finite unions and arbitrary intersections of closed sets are closed.
- Arbitrary unions and finite intersections of open sets are open.

Why "finite" matters: $\bigcap_{n}(-\tfrac1n,\tfrac1n)=\{0\}$ is an infinite intersection of open sets that is not open.`,
    },
    {
      kind: 'bridge',
      title: 'Physics bridge: compactness as "the particle can\'t escape"',
      body: t`A particle in a bounded box with a continuous potential must have a lowest-energy position. Two things can go wrong without compactness. If the region is unbounded, the energy can keep decreasing as the particle runs off to infinity. If the region is not closed, the infimum can sit on a boundary point the particle may not occupy. Economics has the same two failures: an unbounded budget set (a free good) gives no optimal bundle, and a strict inequality such as $x>0$ can make the optimum unattainable.`,
    },
    {
      kind: 'problem',
      problem: {
        kind: 'proof',
        id: 'finite-intersection-open',
        title: 'Finite intersections of open sets are open',
        statement: t`Let $U_1,\dots,U_m\subseteq\mathbb R^n$ be open. Prove that $U=\bigcap_{i=1}^m U_i$ is open.`,
        strategies: [
          {
            strategy: 'direct',
            correct: true,
            feedback: t`Yes. Take a point of the intersection and build a ball around it, straight from the definition.`,
          },
          {
            strategy: 'induction',
            correct: false,
            feedback: t`Induction on $m$ works (prove it for two sets, then iterate), but the direct proof is just as short and shows exactly where finiteness is used.`,
          },
        ],
        steps: [
          {
            id: 'point',
            goal: t`Begin from an arbitrary point of $U$ and use the hypothesis on each $U_i$.`,
            hints: [t`Each $U_i$ is open and contains $x$.`],
            claim: t`Let $x\in U$. For each $i$, $x\in U_i$ and $U_i$ is open, so there is $r_i>0$ with $B_{r_i}(x)\subseteq U_i$.`,
            justification: t`Definition of an open set, applied $m$ times.`,
          },
          {
            id: 'radius',
            goal: t`Choose one radius that works for all $m$ sets at once.`,
            hints: [t`Balls with smaller radius are contained in balls with larger radius.`, t`Where exactly does finiteness enter?`],
            claim: t`Let $r=\min(r_1,\dots,r_m)$. Then $r>0$, and $B_r(x)\subseteq B_{r_i}(x)\subseteq U_i$ for each $i$.`,
            justification: t`The minimum of *finitely many* positive numbers is positive. (An infimum of infinitely many could be $0$.)`,
          },
          {
            id: 'conclude',
            goal: t`Conclude.`,
            hints: [t`A set inside every $U_i$ is inside their intersection.`],
            claim: t`Hence $B_r(x)\subseteq\bigcap_i U_i=U$. Since $x$ was arbitrary, $U$ is open. $\blacksquare$`,
            justification: t`Definition of intersection, then definition of open.`,
          },
        ],
      },
    },
    {
      kind: 'problem',
      problem: {
        kind: 'proof',
        id: 'budget-set-compact',
        title: 'The budget set is compact',
        statement: t`Let $p\in\mathbb R^n$ with $p_i>0$ for all $i$, and $m>0$. Prove that the budget set $B(p,m)=\{x\in\mathbb R^n: x\ge 0,\ p\cdot x\le m\}$ is compact.`,
        strategies: [
          {
            strategy: 'direct',
            correct: true,
            feedback: t`Yes. Heine–Borel turns "compact" into two checkable properties, closed and bounded, and you verify each directly.`,
          },
          {
            strategy: 'contradiction',
            correct: false,
            feedback: t`You could suppose $B$ is not compact and extract a bad sequence, but that is more work. Heine–Borel gives a clean direct route.`,
          },
        ],
        steps: [
          {
            id: 'reduce',
            goal: t`Reduce compactness to properties you can check.`,
            hints: [t`Which theorem characterizes compact subsets of $\mathbb R^n$?`],
            claim: t`By Heine–Borel, it suffices to show $B(p,m)$ is closed and bounded.`,
            justification: t`Heine–Borel theorem in $\mathbb R^n$.`,
          },
          {
            id: 'closed',
            goal: t`Show $B(p,m)$ is closed without touching sequences or balls.`,
            hints: [t`Write $B$ as an intersection of sets of the form $\{x: g(x)\le c\}$.`, t`The maps $x\mapsto x_i$ and $x\mapsto p\cdot x$ are continuous.`],
            claim: t`$B(p,m)=\{x:p\cdot x\le m\}\cap\bigcap_{i=1}^n\{x:x_i\ge0\}$, an intersection of closed sets, hence closed.`,
            justification: t`Each set is a preimage of a closed half-line under a continuous (linear) map; intersections of closed sets are closed.`,
          },
          {
            id: 'bounded',
            goal: t`Bound each coordinate. Where do you need $p_i>0$?`,
            hints: [t`All terms of $p\cdot x$ are non-negative on $B$.`, t`Drop every term except $p_ix_i$.`],
            claim: t`For $x\in B$ and each $i$: $\ 0\le p_ix_i\le\sum_j p_jx_j\le m$, so $0\le x_i\le m/p_i$. Hence $B\subseteq\prod_i[0,m/p_i]$ is bounded. $\blacksquare$`,
            justification: t`Non-negativity of $p_jx_j$ lets us drop terms; dividing by $p_i$ needs $p_i>0$.`,
          },
        ],
        takeaway: t`If some $p_i=0$, good $i$ is free and $B$ is unbounded, and with monotone preferences no optimal bundle exists. The hypothesis $p\gg0$ is doing real work.`,
        verify: { source: 'Mas-Colell, Whinston & Green, Ch. 2.D and 3.D', note: 'MWG uses this to establish existence of Walrasian demand (Prop. 3.D.1).' },
      },
    },
  ],
}

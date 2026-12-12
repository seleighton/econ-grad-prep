import type { Section } from '../schema'

const t = String.raw

export const sequences: Section = {
  id: 'sequences',
  title: 'Sequences & limits',
  summary: 'The ε–N definition, the ε/2 trick, boundedness, and Bolzano–Weierstrass.',
  blocks: [
    {
      kind: 'definition',
      title: 'Convergence in ℝⁿ',
      body: t`A sequence $(x_n)$ in $\mathbb R^k$ **converges** to $x$ if

$$\forall\varepsilon>0\ \ \exists N\in\mathbb N\ \ \forall n\ge N:\ \ \|x_n-x\|<\varepsilon.$$

Read it as a game: your opponent names a tolerance $\varepsilon$, and you must answer with an index $N$ after which the sequence stays inside the tolerance. A proof of convergence is a *strategy*: a formula for $N$ in terms of $\varepsilon$.

In $\mathbb R^k$ convergence is equivalent to convergence of every coordinate, and it does not depend on which norm you use, since all norms on $\mathbb R^k$ are equivalent.`,
    },
    {
      kind: 'bridge',
      title: 'Physics bridge: tolerances you already use',
      body: t`When you ran a numerical ODE solver and halved the step size until the answer stopped changing to 6 digits, you were playing the $\varepsilon$-$N$ game by hand. Analysis just demands that you win it for *every* tolerance, with a formula rather than a run. In economics the same game appears in dynamic programming: value-function iteration converges because the Bellman operator is a contraction, and the proof is an $\varepsilon$-$N$ argument.`,
    },
    {
      kind: 'refresher',
      title: 'Inequality toolkit',
      body: t`- Triangle inequality: $|a+b|\le|a|+|b|$, and reverse triangle: $\big||a|-|b|\big|\le|a-b|$.
- To show $|x_n - L|<\varepsilon$, it is enough to show $|x_n-L|\le$ (something simpler) $<\varepsilon$. Throw away terms in the direction that helps.
- $\max$ of finitely many indices is still an index: if $n\ge N_1$ gives one bound and $n\ge N_2$ another, use $N=\max(N_1,N_2)$.`,
    },
    {
      kind: 'problem',
      problem: {
        kind: 'derivation',
        id: 'n-over-n-plus-1',
        title: 'Find N(ε) explicitly',
        prompt: t`Show directly from the definition that $x_n=\dfrac{n}{n+1}\to 1$. Produce an explicit $N$ as a function of $\varepsilon$.`,
        steps: [
          {
            id: 'distance',
            goal: t`Compute the distance $|x_n-1|$ in closed form.`,
            hints: [t`Put $\frac{n}{n+1}-1$ over a common denominator.`],
            result: t`$$\left|\frac{n}{n+1}-1\right| = \frac{1}{n+1}.$$`,
          },
          {
            id: 'solve',
            goal: t`Find how large $n$ must be so that this distance is below $\varepsilon$.`,
            hints: [t`Solve $\frac{1}{n+1}<\varepsilon$ for $n$.`],
            result: t`$\frac{1}{n+1}<\varepsilon \iff n>\frac1\varepsilon-1$. It suffices that $n>\frac1\varepsilon$.`,
          },
          {
            id: 'choose-N',
            goal: t`Choose $N$ and write the finished argument in one line.`,
            hints: [t`You need a natural number larger than $1/\varepsilon$. Which property guarantees one exists?`],
            result: t`By the Archimedean property pick $N\in\mathbb N$ with $N>1/\varepsilon$. Then for $n\ge N$: $\ |x_n-1| = \frac{1}{n+1}<\frac1n\le\frac1N<\varepsilon$.`,
            insight: t`Notice the structure: scratch work runs *backwards* from $|x_n-L|<\varepsilon$ to a condition on $n$; the written proof runs *forwards* from the choice of $N$.`,
          },
        ],
      },
    },
    {
      kind: 'problem',
      problem: {
        kind: 'proof',
        id: 'limit-of-sum',
        title: 'The limit of a sum',
        statement: t`Let $a_n\to a$ and $b_n\to b$ in $\mathbb R$. Prove that $a_n+b_n\to a+b$.`,
        strategies: [
          {
            strategy: 'epsilon-N',
            correct: true,
            feedback: t`Yes. The conclusion is a convergence statement, so you must produce an $N$ for each $\varepsilon$, built from the $N$s the hypotheses give you.`,
          },
          {
            strategy: 'contradiction',
            correct: false,
            feedback: t`It can be made to work, but you would negate a triple-quantifier statement and end up doing the same $\varepsilon$ bookkeeping with extra baggage. Go direct.`,
          },
        ],
        steps: [
          {
            id: 'fix-eps',
            goal: t`Start the proof the way every $\varepsilon$-$N$ proof starts.`,
            hints: [t`What is the outermost quantifier in the conclusion?`],
            claim: t`Let $\varepsilon>0$ be arbitrary.`,
            justification: t`To prove a $\forall\varepsilon$ statement, fix an arbitrary $\varepsilon$.`,
          },
          {
            id: 'half',
            goal: t`Use the hypotheses, but with a tolerance chosen so the pieces add up to $\varepsilon$.`,
            hints: [t`The hypotheses hold for *every* positive tolerance, including ones you invent.`, t`Two error terms will appear; give each half of the budget.`],
            claim: t`Since $\varepsilon/2>0$, there are $N_1, N_2$ with $|a_n-a|<\varepsilon/2$ for $n\ge N_1$ and $|b_n-b|<\varepsilon/2$ for $n\ge N_2$.`,
            justification: t`Definition of $a_n\to a$ and $b_n\to b$, each applied with tolerance $\varepsilon/2$.`,
          },
          {
            id: 'combine',
            goal: t`Choose $N$ and bound $|(a_n+b_n)-(a+b)|$.`,
            hints: [t`You need both bounds at once.`, t`Regroup and use the triangle inequality.`],
            claim: t`Let $N=\max(N_1,N_2)$. For $n\ge N$: $\ |(a_n+b_n)-(a+b)|\le|a_n-a|+|b_n-b|<\tfrac\varepsilon2+\tfrac\varepsilon2=\varepsilon.$ $\blacksquare$`,
            justification: t`Both bounds hold for $n\ge\max(N_1,N_2)$; then the triangle inequality.`,
          },
        ],
        takeaway: t`The "$\varepsilon/2$ trick" generalizes: with $k$ error terms, give each $\varepsilon/k$. With a product $a_nb_n$ you first need a bound on $|b_n|$, which is the next result.`,
      },
    },
    {
      kind: 'problem',
      problem: {
        kind: 'proof',
        id: 'convergent-bounded',
        title: 'Convergent sequences are bounded',
        statement: t`Prove that if $x_n\to x$ in $\mathbb R^k$, then there is $M$ with $\|x_n\|\le M$ for all $n$.`,
        strategies: [
          {
            strategy: 'construction',
            correct: true,
            feedback: t`Yes. You will build $M$ explicitly: one bound handles the tail, and a finite max handles the first few terms.`,
          },
          {
            strategy: 'induction',
            correct: false,
            feedback: t`Induction would need a bound on $x_{n+1}$ from a bound on $x_n$, and convergence gives you no such link between consecutive terms.`,
          },
        ],
        steps: [
          {
            id: 'tail',
            goal: t`Pick a convenient tolerance and control the tail of the sequence.`,
            hints: [t`Any fixed $\varepsilon$ will do. Pick the simplest.`],
            claim: t`Take $\varepsilon=1$: there is $N$ with $\|x_n-x\|<1$ for all $n\ge N$.`,
            justification: t`Definition of convergence with $\varepsilon=1$.`,
          },
          {
            id: 'tail-bound',
            goal: t`Turn that into a bound on $\|x_n\|$ for the tail.`,
            hints: [t`Write $x_n=(x_n-x)+x$.`],
            claim: t`For $n\ge N$: $\ \|x_n\|\le\|x_n-x\|+\|x\|<1+\|x\|$.`,
            justification: t`Triangle inequality.`,
          },
          {
            id: 'finite',
            goal: t`Handle the finitely many terms before $N$.`,
            hints: [t`A finite set of real numbers always has a maximum.`],
            claim: t`Let $M=\max\{\|x_1\|,\dots,\|x_{N-1}\|,\ 1+\|x\|\}$. Then $\|x_n\|\le M$ for every $n$. $\blacksquare$`,
            justification: t`Finite max exists; the first $N-1$ terms are covered by the max and the tail by the previous step.`,
          },
        ],
      },
    },
    {
      kind: 'definition',
      title: 'Bolzano–Weierstrass',
      body: t`Every bounded sequence in $\mathbb R^k$ has a convergent subsequence.

This is the engine behind compactness and behind the existence of optimal choices. Keep it next to the **Cauchy criterion**: a sequence in $\mathbb R^k$ converges if and only if for every $\varepsilon>0$ there is $N$ with $\|x_n-x_m\|<\varepsilon$ for all $n,m\ge N$. The Cauchy form is useful because it never mentions the limit, which is exactly the situation in a fixed-point iteration.`,
      verify: { source: 'Rudin, Thm 2.42 and Thm 3.11', note: 'Rudin states BW for bounded infinite subsets; the sequence version is Thm 3.6(b).' },
    },
  ],
}

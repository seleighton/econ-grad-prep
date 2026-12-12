import type { Section } from '../schema'

const t = String.raw

export const setsLogic: Section = {
  id: 'sets-logic',
  title: 'Sets, logic & proof structure',
  summary: 'Quantifiers, negation, sup/inf, and the completeness axiom that everything else rests on.',
  blocks: [
    {
      kind: 'text',
      body: t`Physics trained you to trust a result once the units work and the limiting cases check out. Graduate economics asks for more: a statement is true only once you can prove it from definitions. The good news is that the proofs in a first-year micro or macro sequence use a small toolkit. This section sets out that toolkit.

Almost every definition in analysis is a nested quantifier statement. Reading them fluently, and above all **negating** them mechanically, is most of the battle.`,
    },
    {
      kind: 'refresher',
      title: 'Negating quantified statements',
      body: t`Swap every quantifier and negate the innermost predicate:

$$\neg\big(\forall \varepsilon>0\ \exists N\ \forall n\ge N:\ |x_n-L|<\varepsilon\big) \iff \exists \varepsilon>0\ \forall N\ \exists n\ge N:\ |x_n-L|\ge\varepsilon$$

- $\neg(P \Rightarrow Q) \iff P \wedge \neg Q$
- Contrapositive: $(P\Rightarrow Q) \iff (\neg Q \Rightarrow \neg P)$. The converse $Q \Rightarrow P$ is a different statement.
- De Morgan for sets: $(A\cup B)^c = A^c\cap B^c$ and $(\bigcap_i A_i)^c = \bigcup_i A_i^c$, for any index set.`,
    },
    {
      kind: 'refresher',
      title: 'Images and preimages',
      body: t`For $f: X\to Y$, the preimage $f^{-1}(B) = \{x\in X : f(x)\in B\}$ is defined whether or not $f$ is invertible.

- Preimages respect every set operation: $f^{-1}(\bigcup B_i)=\bigcup f^{-1}(B_i)$, $f^{-1}(\bigcap B_i)=\bigcap f^{-1}(B_i)$, $f^{-1}(B^c) = f^{-1}(B)^c$.
- Images only respect unions: $f(A\cap B)\subseteq f(A)\cap f(B)$, with equality when $f$ is injective.

This asymmetry is why topology defines continuity through preimages.`,
    },
    {
      kind: 'definition',
      title: 'Supremum and the completeness axiom',
      body: t`Let $A\subseteq\mathbb R$ be nonempty. A number $s$ is the **supremum** of $A$, written $s=\sup A$, if

- $s$ is an upper bound: $a\le s$ for all $a\in A$, and
- $s$ is the least one: if $u$ is any upper bound of $A$, then $s\le u$.

**Completeness axiom.** Every nonempty subset of $\mathbb R$ that is bounded above has a supremum in $\mathbb R$.

This is what separates $\mathbb R$ from $\mathbb Q$: the set $\{q\in\mathbb Q: q^2<2\}$ is bounded above in $\mathbb Q$ but has no rational supremum. Existence theorems in economics (an optimal plan, an equilibrium price) ultimately trace back to this axiom.`,
      verify: { source: 'Rudin, Principles of Mathematical Analysis, Def. 1.8 and 1.10' },
    },
    {
      kind: 'bridge',
      title: 'Physics bridge: why the fuss about existence?',
      body: t`In mechanics you rarely ask whether a minimum-energy configuration *exists*; nature supplies one. In economics, the "configuration" is an agent's choice or a market equilibrium, and nothing guarantees it exists. A large share of graduate theory (Weierstrass, Brouwer and Kakutani fixed points) is about proving existence before characterizing the solution with first-order conditions. Completeness of $\mathbb R$ is the first link in that chain.`,
    },
    {
      kind: 'problem',
      problem: {
        kind: 'proof',
        id: 'sup-approximation',
        title: 'The approximation property of the supremum',
        statement: t`Let $A\subseteq\mathbb R$ be nonempty with $s=\sup A$. Prove that for every $\varepsilon>0$ there is some $a\in A$ with $a>s-\varepsilon$.`,
        strategies: [
          {
            strategy: 'contradiction',
            correct: true,
            feedback: t`Right. Assuming no such $a$ exists hands you a new upper bound, $s-\varepsilon$, that is smaller than $s$. That collides with "least".`,
          },
          {
            strategy: 'direct',
            correct: false,
            feedback: t`A direct construction would need you to name a specific $a$, but you know nothing concrete about $A$. The definition of sup only tells you what fails for smaller numbers, which points to contradiction.`,
          },
          {
            strategy: 'induction',
            correct: false,
            feedback: t`There is no natural number indexing anything here, so induction has nothing to grab onto.`,
          },
        ],
        steps: [
          {
            id: 'assume',
            goal: t`State the assumption you will contradict.`,
            hints: [t`Negate "$\forall\varepsilon>0\ \exists a\in A: a>s-\varepsilon$".`],
            claim: t`Suppose, for contradiction, that there is some $\varepsilon>0$ such that $a\le s-\varepsilon$ for every $a\in A$.`,
            justification: t`Negation of the statement: $\neg\forall\exists = \exists\forall\neg$, and $\neg(a>s-\varepsilon)$ is $a\le s-\varepsilon$.`,
          },
          {
            id: 'new-bound',
            goal: t`What does that assumption say about the number $s-\varepsilon$?`,
            hints: [t`Compare with the first bullet of the definition of supremum.`],
            claim: t`Then $s-\varepsilon$ is an upper bound of $A$.`,
            justification: t`That is literally the definition of an upper bound: every element of $A$ is $\le s-\varepsilon$.`,
          },
          {
            id: 'contradict',
            goal: t`Use the "least" part of the definition to finish.`,
            hints: [t`$s$ is $\le$ every upper bound.`, t`Apply that to the upper bound $s-\varepsilon$ and compare with $\varepsilon>0$.`],
            claim: t`Since $s$ is the least upper bound, $s\le s-\varepsilon$, so $\varepsilon\le 0$. This contradicts $\varepsilon>0$. $\blacksquare$`,
            justification: t`Second bullet of the definition of supremum, applied to $u=s-\varepsilon$.`,
          },
        ],
        takeaway: t`You will use this constantly: it is how you extract a *sequence* $a_n\in A$ with $a_n\to\sup A$ (take $\varepsilon = 1/n$). That sequence trick is the bridge from "sup exists" to "max is attained" in the Weierstrass theorem.`,
      },
    },
    {
      kind: 'problem',
      problem: {
        kind: 'proof',
        id: 'archimedean',
        title: 'The Archimedean property',
        statement: t`Prove that $\mathbb N$ is not bounded above in $\mathbb R$. Equivalently: for every $x\in\mathbb R$ there is $n\in\mathbb N$ with $n>x$.`,
        strategies: [
          {
            strategy: 'contradiction',
            correct: true,
            feedback: t`Yes. If $\mathbb N$ were bounded above, completeness would give it a supremum, and you can then use the approximation property you just proved.`,
          },
          {
            strategy: 'induction',
            correct: false,
            feedback: t`Tempting, since the statement is about $\mathbb N$, but the quantifier runs over real $x$, not over $n$. Induction proves things *for every* $n$; here you need to *find* one $n$.`,
          },
          {
            strategy: 'construction',
            correct: false,
            feedback: t`Writing $n=\lfloor x\rfloor+1$ assumes the floor function exists, which itself relies on the Archimedean property. That argument is circular.`,
          },
        ],
        steps: [
          {
            id: 'assume',
            goal: t`Assume the opposite and invoke completeness.`,
            hints: [t`What does completeness give you for a nonempty set that is bounded above?`],
            claim: t`Suppose $\mathbb N$ is bounded above. Since $\mathbb N\neq\varnothing$, completeness gives $s=\sup\mathbb N\in\mathbb R$.`,
            justification: t`Completeness axiom.`,
          },
          {
            id: 'approx',
            goal: t`Apply the approximation property with a well-chosen $\varepsilon$.`,
            hints: [t`You want to land on a natural number close to $s$, then step past $s$.`, t`Try $\varepsilon=1$.`],
            claim: t`With $\varepsilon=1$ there is $m\in\mathbb N$ with $m>s-1$.`,
            justification: t`Approximation property of the supremum (previous proof).`,
          },
          {
            id: 'contradict',
            goal: t`Find a natural number that beats the supremum.`,
            hints: [t`$\mathbb N$ is closed under adding 1.`],
            claim: t`Then $m+1\in\mathbb N$ and $m+1>s$, contradicting that $s$ is an upper bound of $\mathbb N$. $\blacksquare$`,
            justification: t`Rearranging $m>s-1$; and $m+1\in\mathbb N$ by the successor property.`,
          },
        ],
        takeaway: t`Corollary used in every $\varepsilon$-$N$ proof: for any $\varepsilon>0$ there is $N$ with $1/N<\varepsilon$. (Apply the property to $x=1/\varepsilon$.)`,
        verify: { source: 'Rudin, Principles of Mathematical Analysis, Thm 1.20(a)' },
      },
    },
  ],
}

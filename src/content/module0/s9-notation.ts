import type { Section } from '../schema'

const t = String.raw

export const notation: Section = {
  id: 'notation',
  title: 'Reading the language of proofs',
  summary: 'The symbols (∀, ∃, ∈, ⇒, …), how to read a nested statement, and how to negate one.',
  blocks: [
    {
      kind: 'text',
      body: t`Mathematical analysis is written in a compact shorthand that most science courses never use. Nothing in it is deep: every symbol stands for an ordinary English phrase. This section teaches you to read it fluently, because every later section is written in it.

Tap **Symbols** at the top of any page for the full glossary.`,
    },
    {
      kind: 'definition',
      title: 'The eight symbols that do most of the work',
      body: t`- $\forall$ reads "for all" or "for every".
- $\exists$ reads "there exists" or "there is some".
- $x\in A$ reads "$x$ is an element of the set $A$"; $\mathbb R$ is the set of real numbers.
- $A\subseteq B$ reads "$A$ is a subset of $B$": everything in $A$ is also in $B$.
- $:$ reads "such that" (after a quantifier) and separates the variable from the condition.
- $P\Rightarrow Q$ reads "if $P$, then $Q$".
- $P\iff Q$ reads "$P$ if and only if $Q$": each implies the other.
- $|x-y|$ is the distance between the numbers $x$ and $y$; for vectors it is written $\|x-y\|$.

So $\forall x\in\mathbb R:\ x^2\ge0$ is just "for every real number $x$, $x^2\ge0$".`,
    },
    {
      kind: 'definition',
      title: 'Reading a nested statement: left to right, one quantifier at a time',
      body: t`Take the definition of "the sequence $x_1,x_2,x_3,\dots$ converges to $L$":

$$\forall\varepsilon>0\ \ \exists N\ \ \forall n\ge N:\ \ |x_n-L|<\varepsilon$$

Read each piece in order, and treat each quantifier as a move in a game between a skeptic and you:

- $\forall\varepsilon>0$: the skeptic picks any positive tolerance $\varepsilon$ (epsilon), as small as they like.
- $\exists N$: you answer with a position $N$ in the sequence. Your $N$ may depend on their $\varepsilon$.
- $\forall n\ge N$: the skeptic then checks any term at or after position $N$.
- $|x_n-L|<\varepsilon$: that term must lie within $\varepsilon$ of $L$.

In one sentence: **however tight the tolerance, from some point on every term stays within it.** You win, and the sequence converges, if you have a winning answer to every $\varepsilon$.`,
    },
    {
      kind: 'bridge',
      title: 'Physics bridge: order matters',
      body: t`"For every target there exists a launch angle that hits it" is true for a cannon with enough range. "There exists a launch angle that hits every target" is false. Same words, different order, different claim.

Symbolically, $\forall y\ \exists x$ lets $x$ depend on $y$; $\exists x\ \forall y$ demands one $x$ that works for all $y$ at once. That single difference separates continuity from uniform continuity, and pointwise from uniform convergence.`,
    },
    {
      kind: 'refresher',
      title: 'Negating: the mechanical rule',
      body: t`To say a statement is **false**, walk through it left to right:

- swap every $\forall$ for $\exists$, and every $\exists$ for $\forall$;
- keep the conditions on each variable (like $\varepsilon>0$ or $n\ge N$) unchanged;
- negate the final condition: $<$ becomes $\ge$, $\le$ becomes $>$, $=$ becomes $\ne$.

So "does **not** converge to $L$" is $\exists\varepsilon>0\ \forall N\ \exists n\ge N:\ |x_n-L|\ge\varepsilon$. In words: there is some tolerance the sequence keeps escaping, however far out you go.

Two more rules: "not ($P$ and $Q$)" is "(not $P$) or (not $Q$)"; and "not (if $P$ then $Q$)" is "$P$ and not $Q$".`,
    },
    {
      kind: 'problem',
      problem: {
        kind: 'derivation',
        id: 'read-quantifiers',
        title: 'Translate symbols into English',
        prompt: t`Translate each statement into a plain English sentence, then say whether it is true. Say each one out loud before revealing.`,
        steps: [
          {
            id: 'square',
            goal: t`$\forall x\in\mathbb R:\ x^2\ge0$`,
            hints: [t`$\forall$ is "for every", $\in\mathbb R$ is "real number", and $:$ is "it holds that".`],
            result: t`"Every real number has a non-negative square." **True.**`,
          },
          {
            id: 'bigger',
            goal: t`$\forall x\in\mathbb R\ \ \exists y\in\mathbb R:\ y>x$`,
            hints: [t`Read it as a game: someone picks $x$ first, then you get to pick $y$ knowing $x$.`],
            result: t`"For every real number there is a bigger one." **True:** given $x$, take $y=x+1$.`,
          },
          {
            id: 'biggest',
            goal: t`$\exists y\in\mathbb R\ \ \forall x\in\mathbb R:\ y>x$`,
            hints: [t`Same symbols as before, but the order of the quantifiers is swapped. Now $y$ must be chosen first, before anyone picks $x$.`],
            result: t`"There is a real number bigger than every real number." **False:** whatever $y$ you choose, $x=y$ is not smaller than it.`,
            insight: t`Swapping $\forall$ and $\exists$ turned a true statement into a false one. Always read quantifiers in order.`,
          },
          {
            id: 'implication',
            goal: t`$\forall x\in\mathbb R:\ x>2\Rightarrow x^2>4$. Is the converse, $x^2>4\Rightarrow x>2$, also true?`,
            hints: [t`$\Rightarrow$ reads "if … then". The converse swaps the two sides.`, t`Try a negative number in the converse.`],
            result: t`"Every real number bigger than 2 has square bigger than 4." **True.** The converse is **false**: $x=-3$ has $x^2=9>4$ but $x\not>2$.`,
          },
        ],
      },
    },
    {
      kind: 'problem',
      problem: {
        kind: 'derivation',
        id: 'read-convergence',
        title: 'Work the convergence definition by hand',
        prompt: t`Take the sequence $x_n=1/n$, that is $1,\tfrac12,\tfrac13,\tfrac14,\dots$, and $L=0$. Play the game from the definition with actual numbers.`,
        steps: [
          {
            id: 'distance',
            goal: t`What is the distance $|x_n-L|$ for this sequence?`,
            hints: [t`Substitute $x_n=1/n$ and $L=0$.`],
            result: t`$|x_n-0|=\dfrac1n$.`,
          },
          {
            id: 'one-round',
            goal: t`The skeptic picks $\varepsilon=0.01$. Give an $N$ that wins, and check it.`,
            hints: [t`You need $\frac1n<0.01$ for every $n\ge N$.`, t`$\frac1n<0.01$ means $n>100$.`],
            result: t`$N=101$ works: for every $n\ge101$, $\frac1n\le\frac1{101}<0.01$. (Any larger $N$ also works; you just need one.)`,
          },
          {
            id: 'every-round',
            goal: t`Now win for *every* $\varepsilon>0$ at once: give a rule for $N$ in terms of $\varepsilon$.`,
            hints: [t`Repeat the last step with the letter $\varepsilon$ in place of $0.01$.`],
            result: t`Choose any whole number $N>\frac1\varepsilon$. Then for $n\ge N$: $\ \frac1n\le\frac1N<\varepsilon$. Since there is such an $N$ for every $\varepsilon$, the definition holds: $\frac1n\to0$.`,
            insight: t`This is what a convergence proof is: a recipe that turns any tolerance $\varepsilon$ into a winning $N$. Module 1, Section 2 builds on exactly this.`,
          },
        ],
      },
    },
    {
      kind: 'problem',
      problem: {
        kind: 'derivation',
        id: 'negate-practice',
        title: 'Negate statements mechanically',
        prompt: t`Write the negation of each statement in symbols, then in English. Use the mechanical rule from the refresher above.`,
        steps: [
          {
            id: 'bounded',
            goal: t`"The set $A$ is bounded above": $\ \exists M\ \forall a\in A:\ a\le M$.`,
            hints: [t`Swap $\exists\leftrightarrow\forall$; keep $a\in A$; flip $\le$.`],
            result: t`$\forall M\ \exists a\in A:\ a>M$. "Whatever bound $M$ you propose, some element of $A$ exceeds it."`,
          },
          {
            id: 'converges',
            goal: t`"$x_n$ converges to $L$": $\ \forall\varepsilon>0\ \exists N\ \forall n\ge N:\ |x_n-L|<\varepsilon$.`,
            hints: [t`Three quantifiers to swap. The conditions $\varepsilon>0$ and $n\ge N$ stay as they are.`],
            result: t`$\exists\varepsilon>0\ \forall N\ \exists n\ge N:\ |x_n-L|\ge\varepsilon$. "There is a tolerance such that, however far out you start, some later term is still outside it."`,
          },
          {
            id: 'implication',
            goal: t`"Every continuous $f$ on $[0,1]$ attains a maximum": $\ \forall f:\ (f\text{ continuous})\Rightarrow(f\text{ attains a max on }[0,1])$.`,
            hints: [t`"not (if $P$ then $Q$)" is "$P$ and not $Q$".`],
            result: t`$\exists f:\ (f\text{ continuous})\wedge(f\text{ does not attain a max on }[0,1])$. "Some continuous function on $[0,1]$ has no maximum." (This is false, by the Weierstrass theorem in Module 1, Section 4. A counterexample would be the only way to refute the original.)`,
          },
        ],
        takeaway: t`Negation is the first move of every proof by contradiction. In Module 1, Section 1 you will negate the definition of a supremum to prove something about it.`,
      },
    },
  ],
}

/** Symbol glossary, shown on the Symbols page. Pure data, like the modules. */

const t = String.raw

export interface GlossaryEntry {
  /** TeX for the symbol itself. */
  tex: string
  name: string
  /** Plain-English meaning (rich text). */
  meaning: string
  /** A short example (rich text). */
  example?: string
}

export interface GlossaryGroup {
  title: string
  entries: GlossaryEntry[]
}

export const glossary: GlossaryGroup[] = [
  {
    title: 'Logic',
    entries: [
      { tex: t`\forall`, name: 'for all', meaning: 'Whatever follows holds for every choice of the variable.', example: t`$\forall x\in\mathbb R:\ x^2\ge0$ reads "for every real $x$, $x^2\ge0$".` },
      { tex: t`\exists`, name: 'there exists', meaning: 'At least one choice of the variable makes what follows true.', example: t`$\exists x\in\mathbb R:\ x^2=2$ reads "some real number squares to 2".` },
      { tex: t`\exists!`, name: 'there exists exactly one', meaning: 'Existence plus uniqueness.' },
      { tex: t`\neg P`, name: 'not', meaning: t`The negation of statement $P$: true exactly when $P$ is false.` },
      { tex: t`\wedge,\ \vee`, name: 'and, or', meaning: t`"Or" is inclusive in math: $P\vee Q$ is true if either or both hold.` },
      { tex: t`\Rightarrow`, name: 'implies', meaning: t`$P\Rightarrow Q$: "if $P$ then $Q$". It says nothing when $P$ is false.`, example: t`$x>2\Rightarrow x^2>4$.` },
      { tex: t`\Leftrightarrow,\ \iff`, name: 'if and only if', meaning: t`Both directions hold: $P\Rightarrow Q$ and $Q\Rightarrow P$. Often written "iff".` },
      { tex: t`:`, name: 'such that', meaning: t`Separates a quantifier from its condition. Sometimes written "s.t." or a vertical bar $\mid$.` },
      { tex: t`:=`, name: 'is defined as', meaning: 'Introduces a new name for something, rather than asserting an equation.', example: t`$f(x):=x^2$.` },
      { tex: t`\blacksquare`, name: 'end of proof', meaning: 'Marks that the proof is finished. Also written Q.E.D.' },
    ],
  },
  {
    title: 'Sets',
    entries: [
      { tex: t`x\in A`, name: 'is an element of', meaning: t`$x$ belongs to the set $A$. $x\notin A$ means it does not.` },
      { tex: t`\{x\in A: P(x)\}`, name: 'set-builder notation', meaning: t`"The set of all $x$ in $A$ such that $P(x)$ is true."`, example: t`$\{x\in\mathbb R: x>0\}$ is the positive reals.` },
      { tex: t`A\subseteq B`, name: 'subset', meaning: t`Every element of $A$ is also in $B$ (they may be equal).` },
      { tex: t`A\cup B,\ A\cap B`, name: 'union, intersection', meaning: t`$\cup$: in $A$ or $B$ (or both). $\cap$: in both $A$ and $B$.` },
      { tex: t`A^c,\ A\setminus B`, name: 'complement, difference', meaning: t`$A^c$: everything (in the ambient space) not in $A$. $A\setminus B$: in $A$ but not in $B$.` },
      { tex: t`\varnothing`, name: 'empty set', meaning: 'The set with no elements.' },
      { tex: t`\mathbb N,\ \mathbb Z,\ \mathbb Q,\ \mathbb R`, name: 'number systems', meaning: t`Natural numbers $\{1,2,3,\dots\}$, integers, rationals (fractions), reals.` },
      { tex: t`\mathbb R^n`, name: 'n-dimensional space', meaning: t`Lists $(x_1,\dots,x_n)$ of $n$ real numbers: vectors, or bundles of $n$ goods.` },
      { tex: t`\mathbb R^n_+,\ \mathbb R^n_{++}`, name: 'non-negative / strictly positive orthant', meaning: t`Vectors with every coordinate $\ge0$, or every coordinate $>0$.` },
      { tex: t`[a,b],\ (a,b)`, name: 'closed / open interval', meaning: t`$[a,b]$ includes the endpoints; $(a,b)$ excludes them. $[a,b)$ includes $a$ only.` },
      { tex: t`A\times B`, name: 'Cartesian product', meaning: t`All ordered pairs $(a,b)$ with $a\in A$, $b\in B$. $\mathbb R^2=\mathbb R\times\mathbb R$.` },
    ],
  },
  {
    title: 'Functions & sequences',
    entries: [
      { tex: t`f:X\to Y`, name: 'function from X to Y', meaning: t`$f$ takes each input in $X$ (the domain) to one output in $Y$ (the codomain).` },
      { tex: t`x\mapsto x^2`, name: 'maps to', meaning: 'Describes what a function does to a single input.' },
      { tex: t`f^{-1}(B)`, name: 'preimage', meaning: t`All inputs that $f$ sends into $B$. Defined even when $f$ has no inverse.` },
      { tex: t`(x_n),\ x_n`, name: 'sequence', meaning: t`An infinite list $x_1,x_2,x_3,\dots$; $x_n$ is the $n$-th term.` },
      { tex: t`x_n\to L`, name: 'converges to', meaning: t`The terms get and stay arbitrarily close to $L$. Also written $\lim_{n\to\infty}x_n=L$.` },
      { tex: t`\sum_{i=1}^n a_i`, name: 'sum', meaning: t`$a_1+a_2+\dots+a_n$. $\prod$ is the same for products.` },
    ],
  },
  {
    title: 'Size & bounds',
    entries: [
      { tex: t`|x|`, name: 'absolute value', meaning: t`Distance from $x$ to $0$; $|x-y|$ is the distance between $x$ and $y$.` },
      { tex: t`\|x\|`, name: 'norm', meaning: t`Length of a vector: $\|x\|=\sqrt{x_1^2+\dots+x_n^2}$. $\|x-y\|$ is the distance between points.` },
      { tex: t`\varepsilon,\ \delta`, name: 'epsilon, delta', meaning: 'Conventional names for small positive tolerances. They carry no other meaning.' },
      { tex: t`\sup A,\ \inf A`, name: 'supremum, infimum', meaning: t`Least upper bound and greatest lower bound of $A$. Like max and min, but they exist even when not attained.`, example: t`$\sup\,(0,1)=1$, although $1\notin(0,1)$.` },
      { tex: t`\max,\ \min`, name: 'maximum, minimum', meaning: 'The largest or smallest element, which must belong to the set.' },
      { tex: t`\arg\max_x f(x)`, name: 'argmax', meaning: t`The input(s) $x$ at which $f$ is largest, rather than the largest value itself.` },
      { tex: t`x\gg0`, name: 'strictly positive vector', meaning: 'Every coordinate is strictly positive (economics convention).' },
    ],
  },
  {
    title: 'Calculus & linear algebra',
    entries: [
      { tex: t`\frac{\partial f}{\partial x},\ f_x`, name: 'partial derivative', meaning: 'Rate of change of $f$ in $x$, holding the other variables fixed.' },
      { tex: t`\nabla f`, name: 'gradient', meaning: 'Vector of all first partial derivatives. Points in the direction of steepest increase.' },
      { tex: t`D^2f,\ H`, name: 'Hessian', meaning: 'Matrix of all second partial derivatives. Its sign pattern says concave vs convex.' },
      { tex: t`x\cdot y,\ x^\top y`, name: 'dot product', meaning: t`$x_1y_1+\dots+x_ny_n$. A budget constraint is $p\cdot x\le m$.` },
      { tex: t`A^\top,\ A^{-1}`, name: 'transpose, inverse', meaning: t`$A^\top$ swaps rows and columns. $A^{-1}$ undoes $A$: $A^{-1}A=I$.` },
      { tex: t`C^1,\ C^2`, name: 'smoothness classes', meaning: 'Functions with continuous first (or first and second) derivatives.' },
      { tex: t`o(h)`, name: 'little-o', meaning: t`A term that shrinks faster than $h$: $o(h)/h\to0$ as $h\to0$.` },
    ],
  },
  {
    title: 'Greek letters you will meet',
    entries: [
      { tex: t`\alpha,\beta,\gamma`, name: 'alpha, beta, gamma', meaning: 'Parameters: taste weights, output elasticities, regression coefficients.' },
      { tex: t`\lambda,\mu`, name: 'lambda, mu', meaning: 'Lagrange multipliers (shadow prices).' },
      { tex: t`\pi`, name: 'pi', meaning: 'In economics, usually profit, not 3.14159.' },
      { tex: t`\sigma,\rho`, name: 'sigma, rho', meaning: 'Standard deviation, elasticity of substitution, correlation, discount rates.' },
      { tex: t`\theta,\phi,\psi`, name: 'theta, phi, psi', meaning: 'Generic parameters, types, or functions.' },
    ],
  },
]

/** Foundations diagnostic: pure data. Results decide what Module 0 covers. */

const t = String.raw

export type AreaId = 'logic' | 'algebra' | 'calc1' | 'calcN' | 'linalg' | 'limits' | 'proof'

export const AREAS: { id: AreaId; title: string }[] = [
  { id: 'logic', title: 'Notation & logic' },
  { id: 'algebra', title: 'Algebra, exponents & logs' },
  { id: 'calc1', title: 'Single-variable calculus' },
  { id: 'calcN', title: 'Multivariable calculus' },
  { id: 'linalg', title: 'Linear algebra' },
  { id: 'limits', title: 'Limits & series' },
  { id: 'proof', title: 'Reading proofs' },
]

export interface DiagnosticQuestion {
  id: string
  area: AreaId
  /** Short label used in the copyable results summary. */
  topic: string
  prompt: string
  options: string[]
  answer: number
  explanation: string
}

export const diagnostic: DiagnosticQuestion[] = [
  // Notation & logic
  {
    id: 'logic-exists', area: 'logic', topic: 'reading ∃',
    prompt: t`What does $\exists x\in\mathbb R:\ x^2=2$ say?`,
    options: [t`Every real number squares to 2.`, t`Some real number squares to 2.`, t`Exactly one real number squares to 2.`, t`It defines $x$ as $\sqrt2$.`],
    answer: 1,
    explanation: t`$\exists$ is "there exists (at least one)". Both $\sqrt2$ and $-\sqrt2$ work, so "exactly one" would be false.`,
  },
  {
    id: 'logic-negate', area: 'logic', topic: 'negating ∀',
    prompt: t`Which is the negation of $\forall x\in A:\ x>0$?`,
    options: [t`$\forall x\in A:\ x\le0$`, t`$\exists x\in A:\ x>0$`, t`$\exists x\in A:\ x\le0$`, t`$\forall x\notin A:\ x>0$`],
    answer: 2,
    explanation: t`"Not everything in $A$ is positive" means "something in $A$ is not positive": swap $\forall\to\exists$ and flip $>$ to $\le$.`,
  },
  {
    id: 'logic-contrapositive', area: 'logic', topic: 'implication / contrapositive',
    prompt: t`Suppose $P\Rightarrow Q$ is true, and $Q$ is false. What can you conclude about $P$?`,
    options: [t`$P$ is true.`, t`Nothing.`, t`$P$ is false.`, t`$Q\Rightarrow P$ is true.`],
    answer: 2,
    explanation: t`If $P$ were true, $Q$ would have to be true. So $P$ is false. This is the contrapositive: $\neg Q\Rightarrow\neg P$.`,
  },
  {
    id: 'logic-setbuilder', area: 'logic', topic: 'set-builder notation',
    prompt: t`The set $\{x\in\mathbb R:\ x^2<4\}$ is`,
    options: [t`$[-2,2]$`, t`$(-2,2)$`, t`$(-\infty,2)$`, t`$(0,2)$`],
    answer: 1,
    explanation: t`$x^2<4\iff-2<x<2$. Strict inequality, so the endpoints are excluded: the open interval $(-2,2)$.`,
  },
  // Algebra
  {
    id: 'alg-exponents', area: 'algebra', topic: 'exponent rules',
    prompt: t`Simplify $(x^a)^b\cdot x^c$.`,
    options: [t`$x^{a+b+c}$`, t`$x^{abc}$`, t`$x^{ab+c}$`, t`$x^{a(b+c)}$`],
    answer: 2,
    explanation: t`$(x^a)^b=x^{ab}$, and multiplying powers of the same base adds exponents: $x^{ab}x^c=x^{ab+c}$.`,
  },
  {
    id: 'alg-logs', area: 'algebra', topic: 'log rules',
    prompt: t`$\ln(ab^2)$ equals`,
    options: [t`$\ln a+2\ln b$`, t`$2\ln(ab)$`, t`$\ln a\cdot2\ln b$`, t`$\ln a+\ln 2b$`],
    answer: 0,
    explanation: t`$\ln(xy)=\ln x+\ln y$ and $\ln(b^2)=2\ln b$. Log-linearizing like this is everywhere in economics (Cobb–Douglas, growth rates).`,
  },
  {
    id: 'alg-solve-exp', area: 'algebra', topic: 'solving exponentials',
    prompt: t`Solve $e^{2x}=5$ for $x$.`,
    options: [t`$x=\ln(5/2)$`, t`$x=\tfrac12\ln5$`, t`$x=5/(2e)$`, t`$x=\sqrt{\ln5}$`],
    answer: 1,
    explanation: t`Take logs: $2x=\ln5$, so $x=\tfrac12\ln5$.`,
  },
  {
    id: 'alg-fractions', area: 'algebra', topic: 'algebraic fractions',
    prompt: t`$\dfrac1x-\dfrac1{x+1}$ simplifies to`,
    options: [t`$\dfrac{-1}{x(x+1)}$`, t`$\dfrac{1}{2x+1}$`, t`$1$`, t`$\dfrac{1}{x(x+1)}$`],
    answer: 3,
    explanation: t`Common denominator: $\dfrac{(x+1)-x}{x(x+1)}=\dfrac1{x(x+1)}$.`,
  },
  // Single-variable calculus
  {
    id: 'c1-chain', area: 'calc1', topic: 'chain rule',
    prompt: t`$\dfrac{d}{dx}\ln(x^2+1)=$`,
    options: [t`$\dfrac1{x^2+1}$`, t`$\dfrac{2x}{x^2+1}$`, t`$2x\ln(x^2+1)$`, t`$\dfrac1{2x}$`],
    answer: 1,
    explanation: t`Chain rule: derivative of $\ln u$ is $u'/u$, with $u=x^2+1$, $u'=2x$.`,
  },
  {
    id: 'c1-product', area: 'calc1', topic: 'product rule',
    prompt: t`$\dfrac{d}{dx}\big(xe^{-x}\big)=$`,
    options: [t`$-e^{-x}$`, t`$(1+x)e^{-x}$`, t`$(1-x)e^{-x}$`, t`$-xe^{-x}$`],
    answer: 2,
    explanation: t`Product rule: $1\cdot e^{-x}+x\cdot(-e^{-x})=(1-x)e^{-x}$.`,
  },
  {
    id: 'c1-extrema', area: 'calc1', topic: 'local max/min',
    prompt: t`Where does $f(x)=x^3-3x$ have a local maximum?`,
    options: [t`$x=1$`, t`$x=0$`, t`$x=-1$`, t`$x=\sqrt3$`],
    answer: 2,
    explanation: t`$f'(x)=3x^2-3=0$ at $x=\pm1$. $f''(x)=6x$ is negative at $x=-1$, so that is the local max; $x=1$ is a local min.`,
  },
  {
    id: 'c1-integral', area: 'calc1', topic: 'basic integrals',
    prompt: t`$\displaystyle\int_0^1x^2\,dx=$`,
    options: [t`$\tfrac12$`, t`$\tfrac13$`, t`$1$`, t`$\tfrac23$`],
    answer: 1,
    explanation: t`Antiderivative $x^3/3$, evaluated from 0 to 1.`,
  },
  {
    id: 'c1-taylor', area: 'calc1', topic: 'Taylor expansion',
    prompt: t`The second-order Taylor approximation of $e^x$ around $x=0$ is`,
    options: [t`$1+x+x^2$`, t`$x+\tfrac{x^2}2$`, t`$1+x+\tfrac{x^2}2$`, t`$1+\tfrac{x^2}2$`],
    answer: 2,
    explanation: t`$f(0)+f'(0)x+\tfrac12f''(0)x^2$, and every derivative of $e^x$ at 0 is 1.`,
  },
  // Multivariable
  {
    id: 'cn-partial', area: 'calcN', topic: 'partial derivatives',
    prompt: t`For $f(x,y)=x^2y+y^3$, what is $\dfrac{\partial f}{\partial y}$?`,
    options: [t`$2xy$`, t`$x^2+3y^2$`, t`$2xy+3y^2$`, t`$x^2+y^2$`],
    answer: 1,
    explanation: t`Treat $x$ as a constant: $\partial(x^2y)/\partial y=x^2$ and $\partial(y^3)/\partial y=3y^2$.`,
  },
  {
    id: 'cn-gradient', area: 'calcN', topic: 'gradient',
    prompt: t`For $f(x,y)=x^2+xy$, what is $\nabla f(1,2)$?`,
    options: [t`$(4,1)$`, t`$(3,1)$`, t`$(4,2)$`, t`$(2,1)$`],
    answer: 0,
    explanation: t`$\nabla f=(2x+y,\ x)$, which at $(1,2)$ is $(4,1)$.`,
  },
  {
    id: 'cn-hessian', area: 'calcN', topic: 'Hessian',
    prompt: t`The Hessian matrix of $f(x,y)=x^2-xy+2y^2$ is`,
    options: [t`$\begin{pmatrix}2&-1\\-1&2\end{pmatrix}$`, t`$\begin{pmatrix}2&1\\1&4\end{pmatrix}$`, t`$\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$`, t`$\begin{pmatrix}2&-1\\-1&4\end{pmatrix}$`],
    answer: 3,
    explanation: t`$f_{xx}=2$, $f_{yy}=4$, $f_{xy}=f_{yx}=-1$.`,
  },
  {
    id: 'cn-chain', area: 'calcN', topic: 'multivariable chain rule',
    prompt: t`If $z=f(x(t),y(t))$, then $\dfrac{dz}{dt}=$`,
    options: [t`$f_x+f_y$`, t`$f_x\,x'(t)+f_y\,y'(t)$`, t`$f_x\,x'(t)\cdot f_y\,y'(t)$`, t`$\nabla f$`],
    answer: 1,
    explanation: t`Total derivative: each input contributes its partial times its own rate of change. Equivalently $\nabla f\cdot(x',y')$.`,
  },
  // Linear algebra
  {
    id: 'la-multiply', area: 'linalg', topic: 'matrix-vector product',
    prompt: t`$\begin{pmatrix}1&2\\3&4\end{pmatrix}\begin{pmatrix}5\\6\end{pmatrix}=$`,
    options: [t`$\begin{pmatrix}23\\34\end{pmatrix}$`, t`$\begin{pmatrix}17\\39\end{pmatrix}$`, t`$\begin{pmatrix}5\\24\end{pmatrix}$`, t`$\begin{pmatrix}11\\39\end{pmatrix}$`],
    answer: 1,
    explanation: t`Each row dotted with the vector: $1\cdot5+2\cdot6=17$ and $3\cdot5+4\cdot6=39$.`,
  },
  {
    id: 'la-det', area: 'linalg', topic: 'determinant',
    prompt: t`$\det\begin{pmatrix}2&1\\4&3\end{pmatrix}=$`,
    options: [t`$10$`, t`$-2$`, t`$2$`, t`$4$`],
    answer: 2,
    explanation: t`$ad-bc=2\cdot3-1\cdot4=2$.`,
  },
  {
    id: 'la-singular', area: 'linalg', topic: 'invertibility',
    prompt: t`$A$ is a square matrix and $Ax=0$ has a solution $x\ne0$. Which must be true?`,
    options: [t`$A$ is invertible.`, t`$A=0$.`, t`The solution $x$ is unique.`, t`$\det A=0$.`],
    answer: 3,
    explanation: t`A nonzero vector in the null space means $A$ is singular: not invertible, $\det A=0$. And then $2x$ is another solution, so it is not unique.`,
  },
  {
    id: 'la-eigen', area: 'linalg', topic: 'eigenvalues',
    prompt: t`The eigenvalues of $\begin{pmatrix}2&1\\1&2\end{pmatrix}$ are`,
    options: [t`$1$ and $3$`, t`$2$ and $2$`, t`$0$ and $4$`, t`$1$ and $2$`],
    answer: 0,
    explanation: t`Solve $\det(A-\lambda I)=(2-\lambda)^2-1=0$, so $\lambda=1$ or $3$. (Check: they sum to the trace 4 and multiply to the determinant 3.)`,
  },
  // Limits & series
  {
    id: 'lim-rational', area: 'limits', topic: 'limits at infinity',
    prompt: t`$\displaystyle\lim_{n\to\infty}\frac{3n^2+1}{n^2+5n}=$`,
    options: [t`$3$`, t`$\infty$`, t`$\tfrac15$`, t`$0$`],
    answer: 0,
    explanation: t`Divide top and bottom by $n^2$: $\dfrac{3+1/n^2}{1+5/n}\to3$.`,
  },
  {
    id: 'lim-geometric', area: 'limits', topic: 'geometric series',
    prompt: t`$\displaystyle\sum_{k=0}^{\infty}\left(\tfrac12\right)^k=$`,
    options: [t`$1$`, t`$\infty$`, t`$\tfrac12$`, t`$2$`],
    answer: 3,
    explanation: t`$\sum_{k\ge0}r^k=\dfrac1{1-r}$ for $|r|<1$. With discount factor $\beta$ this is the present value of a perpetual payment of 1: $1/(1-\beta)$.`,
  },
  {
    id: 'lim-squeeze', area: 'limits', topic: 'standard limits',
    prompt: t`$\displaystyle\lim_{x\to0}\frac{\sin x}{x}=$`,
    options: [t`$0$`, t`$1$`, t`undefined`, t`$\infty$`],
    answer: 1,
    explanation: t`A standard limit (squeeze theorem, or $\sin x\approx x$ from Taylor).`,
  },
  // Reading proofs
  {
    id: 'proof-contrapositive', area: 'proof', topic: 'choosing a proof strategy',
    prompt: t`To prove "if $n^2$ is even, then $n$ is even" for integers $n$, the cleanest approach is to`,
    options: [t`check $n=1,2,3,4$.`, t`assume $n$ is odd and show $n^2$ is odd.`, t`assume $n$ is even and show $n^2$ is even.`, t`assume $n^2$ is odd.`],
    answer: 1,
    explanation: t`That is the contrapositive. If $n=2k+1$ then $n^2=2(2k^2+2k)+1$ is odd. Option C proves the converse, a different statement.`,
  },
  {
    id: 'proof-examples', area: 'proof', topic: 'examples vs proof',
    prompt: t`A claim about all natural numbers is checked for $n=1,\dots,1000$ and holds every time. This`,
    options: [t`proves the claim.`, t`proves it for all $n\le1000$ only.`, t`proves it is probably true for all $n$.`, t`disproves it.`],
    answer: 1,
    explanation: t`Checked cases establish exactly those cases. Proving "for all $n$" needs an argument (such as induction). Some claims hold for millions of cases and then fail.`,
  },
  {
    id: 'proof-counterexample', area: 'proof', topic: 'counterexamples',
    prompt: t`Which function is a counterexample to "every continuous function is differentiable"?`,
    options: [t`$f(x)=x^2$`, t`$f(x)=1/x$`, t`$f(x)=|x|$`, t`$f(x)=e^x$`],
    answer: 2,
    explanation: t`$|x|$ is continuous everywhere but has a corner at 0: no derivative there. ($1/x$ is not even defined at 0.)`,
  },
]

import type { Section } from '../schema'

const t = String.raw

export const matrices: Section = {
  id: 'matrices',
  title: 'Vectors and matrices',
  summary: 'Dot products, matrix multiplication, linear systems, determinants, inverses, and eigenvalues.',
  blocks: [
    {
      kind: 'definition',
      title: 'Vectors and the dot product',
      body: t`A vector $x=(x_1,\dots,x_n)$ is a list of numbers: a bundle of goods, a list of prices, a set of regression coefficients.

**Dot product:** $p\cdot x=p_1x_1+\dots+p_nx_n$. With prices $p$ and quantities $x$, it is total spending, so the budget constraint is $p\cdot x\le m$.

**Length:** $\|x\|=\sqrt{x\cdot x}$. **Orthogonal:** $x\cdot y=0$ means the vectors are perpendicular.`,
    },
    {
      kind: 'definition',
      title: 'Matrix multiplication',
      body: t`An $m\times n$ matrix has $m$ rows and $n$ columns. The entry in row $i$, column $j$ of $AB$ is the dot product of **row $i$ of $A$** with **column $j$ of $B$**:

$$\begin{pmatrix}1&2\\3&4\end{pmatrix}\begin{pmatrix}5\\6\end{pmatrix}=\begin{pmatrix}1\cdot5+2\cdot6\\3\cdot5+4\cdot6\end{pmatrix}=\begin{pmatrix}17\\39\end{pmatrix}.$$

- $AB$ needs (columns of $A$) $=$ (rows of $B$); an $m\times n$ times an $n\times p$ gives $m\times p$.
- Usually $AB\ne BA$.
- The identity $I$ (ones on the diagonal) satisfies $AI=IA=A$.
- The transpose $A^\top$ swaps rows and columns; $(AB)^\top=B^\top A^\top$.`,
    },
    {
      kind: 'definition',
      title: 'Determinant, inverse, and linear systems',
      body: t`A system of linear equations is $Ax=b$. For $2\times2$:

$$A=\begin{pmatrix}a&b\\c&d\end{pmatrix},\qquad\det A=ad-bc,\qquad A^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}.$$

- If $\det A\ne0$, $A$ is invertible and $Ax=b$ has the unique solution $x=A^{-1}b$.
- If $\det A=0$, $A$ is **singular**: the equations are redundant or contradictory, so there are infinitely many solutions or none.
- **Cramer's rule** for one unknown: $x_i=\det A_i/\det A$, where $A_i$ is $A$ with column $i$ replaced by $b$.`,
    },
    {
      kind: 'bridge',
      title: 'Physics callback',
      body: t`Rotation matrices, the moment of inertia tensor, and coupled oscillators $\ddot x=-Kx$ are all linear algebra. The normal-mode frequencies of coupled springs are the eigenvalues of $K$. In economics, eigenvalues decide whether a dynamic system converges to its steady state, and whether a Hessian makes a critical point a maximum.`,
    },
    {
      kind: 'definition',
      title: 'Eigenvalues',
      body: t`A number $\lambda$ is an **eigenvalue** of a square matrix $A$, with eigenvector $v\ne0$, if $Av=\lambda v$: $A$ only stretches $v$.

To find them, solve $\det(A-\lambda I)=0$. For $2\times2$ this is $\lambda^2-(\operatorname{tr}A)\lambda+\det A=0$, where the trace $\operatorname{tr}A=a+d$.

Checks: the eigenvalues add up to the trace and multiply to the determinant. A symmetric matrix has real eigenvalues; if all are negative it is **negative definite**, which is the second-order condition for a maximum in several variables.`,
    },
    {
      kind: 'quickcheck',
      questions: [
        {
          prompt: t`$(1,2,3)\cdot(4,0,-1)=$`,
          options: [t`$1$`, t`$(4,0,-3)$`, t`$7$`, t`$-1$`],
          answer: 0,
          explanation: t`$4+0-3=1$. A dot product is a single number.`,
        },
        {
          prompt: t`$\det\begin{pmatrix}3&2\\6&4\end{pmatrix}=$`,
          options: [t`$24$`, t`$0$`, t`$-12$`, t`$12$`],
          answer: 1,
          explanation: t`$12-12=0$. The second row is twice the first, so the matrix is singular.`,
        },
        {
          prompt: t`The inverse of $\begin{pmatrix}2&1\\1&1\end{pmatrix}$ is`,
          options: [t`$\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$`, t`$\begin{pmatrix}\tfrac12&1\\1&1\end{pmatrix}$`, t`$\begin{pmatrix}1&1\\1&2\end{pmatrix}$`, t`$\begin{pmatrix}-1&1\\1&-2\end{pmatrix}$`],
          answer: 0,
          explanation: t`$\det=2-1=1$; swap the diagonal and negate the off-diagonal. Check: multiplying gives $I$.`,
        },
        {
          prompt: t`A $2\times2$ matrix has trace 5 and determinant 6. Its eigenvalues are`,
          options: [t`$1$ and $6$`, t`$2$ and $3$`, t`$-2$ and $-3$`, t`$5$ and $6$`],
          answer: 1,
          explanation: t`They must add to 5 and multiply to 6.`,
        },
      ],
    },
    {
      kind: 'problem',
      problem: {
        kind: 'derivation',
        id: 'm0-is-lm',
        title: 'Solve a two-market model with matrices',
        prompt: t`Two goods have demand and supply such that equilibrium prices satisfy
$$2p_1-p_2=10,\qquad -p_1+3p_2=15.$$
Solve with the matrix inverse, then find how $p_1$ changes if the first right-hand side rises from 10 to 11.`,
        steps: [
          {
            id: 'matrix',
            goal: t`Write the system as $Ap=b$.`,
            hints: [t`Coefficients of $p_1,p_2$ fill the rows of $A$.`],
            result: t`$$\begin{pmatrix}2&-1\\-1&3\end{pmatrix}\begin{pmatrix}p_1\\p_2\end{pmatrix}=\begin{pmatrix}10\\15\end{pmatrix}.$$`,
          },
          {
            id: 'inverse',
            goal: t`Compute $\det A$ and $A^{-1}$.`,
            hints: [t`$ad-bc$, then swap the diagonal, negate the off-diagonal, divide by the determinant.`],
            result: t`$\det A=6-1=5$ and $A^{-1}=\dfrac15\begin{pmatrix}3&1\\1&2\end{pmatrix}$.`,
          },
          {
            id: 'solve',
            goal: t`Compute $p=A^{-1}b$ and check.`,
            hints: [t`Row of $A^{-1}$ dotted with $b$, then divide by 5.`],
            result: t`$p_1=\tfrac15(30+15)=9$, $p_2=\tfrac15(10+30)=8$. Check: $18-8=10$ and $-9+24=15$. $\checkmark$`,
          },
          {
            id: 'comparative',
            goal: t`How much does $p_1$ change if $b_1$ rises by 1?`,
            hints: [t`$p=A^{-1}b$ is linear in $b$; look at the $(1,1)$ entry of $A^{-1}$.`],
            result: t`$\Delta p_1=\tfrac35=0.6$ (and $\Delta p_2=\tfrac15=0.2$).`,
            insight: t`The entries of $A^{-1}$ are the *comparative statics* of the model: how each endogenous variable responds to each shock. This is the multi-market version of "shift a curve and see what happens".`,
          },
        ],
      },
    },
  ],
}

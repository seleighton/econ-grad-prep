import { Page } from '../components/Layout'
import { LagrangeGraph } from '../components/LagrangeGraph'
import { MathText } from '../components/MathText'

const t = String.raw

export function LabScreen() {
  return (
    <Page title="Lagrange multiplier lab" subtitle="Interactive">
      <MathText
        className="text-[15px] text-zinc-300"
        src={t`$\max\ x^\alpha y^{1-\alpha}$ subject to $p_xx+p_yy=m$. At the optimum the gradient of utility is parallel to the budget constraint's normal: $\nabla U=\lambda\nabla g$, just as a bead at rest on a wire feels a constraint force $\lambda\nabla g$ that balances the applied force.`}
      />
      <LagrangeGraph />
      <MathText
        className="text-sm text-zinc-400"
        src={t`Things to try:

- Move $p_y$ in **Optimum** mode. $x^*$ does not change: Cobb–Douglas demand has zero cross-price effects.
- Move $m$ and watch $\lambda^*$. Here $\lambda^*=U^*/m$ is independent of $m$ (utility is homogeneous of degree 1), so the marginal utility of income is constant along the expansion path.
- In **Explore**, find where the angle between the gradients hits $0^\circ$. That share of income is exactly $\alpha$.`}
      />
    </Page>
  )
}

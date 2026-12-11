# Consumer theory

!!! info "Sample page"
    This page shows the layout every topic page follows. Replace or extend it with your own notes.

## Key definitions

!!! note "Definition (Utility maximization problem)"
    Given prices $p \in \R^n_{++}$ and wealth $w > 0$, the consumer solves
    $$
    v(p, w) = \max_{x \in \R^n_+} u(x) \quad \text{s.t.} \quad p \cdot x \le w .
    $$
    The solution $x(p, w)$ is the Walrasian (Marshallian) demand and $v(p, w)$ is the indirect utility function.

!!! note "Definition (Expenditure minimization problem)"
    Given prices $p$ and a utility level $\bar u$,
    $$
    e(p, \bar u) = \min_{x \in \R^n_+} p \cdot x \quad \text{s.t.} \quad u(x) \ge \bar u .
    $$
    The solution $h(p, \bar u)$ is the Hicksian (compensated) demand and $e(p, \bar u)$ is the expenditure function.

## Main results

!!! success "Duality"
    If $u$ is continuous and locally nonsatiated, then
    $$
    x(p, w) = h\big(p, v(p, w)\big), \qquad h(p, \bar u) = x\big(p, e(p, \bar u)\big).
    $$

!!! success "Shephard's lemma"
    $$
    h_\ell(p, \bar u) = \frac{\partial e(p, \bar u)}{\partial p_\ell}.
    $$

!!! success "Roy's identity"
    $$
    x_\ell(p, w) = -\,\frac{\partial v(p, w) / \partial p_\ell}{\partial v(p, w) / \partial w}.
    $$

!!! success "Slutsky equation"
    $$
    \frac{\partial h_\ell(p, \bar u)}{\partial p_k}
    = \frac{\partial x_\ell(p, w)}{\partial p_k}
    + \frac{\partial x_\ell(p, w)}{\partial w}\, x_k(p, w),
    \qquad \bar u = v(p, w).
    $$
    The Slutsky matrix $S(p, w)$ with entries $s_{\ell k} = \partial h_\ell / \partial p_k$ is symmetric and negative semidefinite, and $S(p, w)\, p = 0$.

## Derivations to know by heart

??? example "Derive the Slutsky equation from duality"
    Differentiate $h_\ell(p, \bar u) = x_\ell\big(p, e(p, \bar u)\big)$ with respect to $p_k$:
    $$
    \frac{\partial h_\ell}{\partial p_k}
    = \frac{\partial x_\ell}{\partial p_k} + \frac{\partial x_\ell}{\partial w}\,\frac{\partial e}{\partial p_k}.
    $$
    By Shephard's lemma, $\partial e / \partial p_k = h_k(p, \bar u) = x_k(p, w)$, which gives the result.

## Practice problems

??? question "Cobb-Douglas demand"
    Let $u(x_1, x_2) = x_1^{\alpha} x_2^{1-\alpha}$ with $\alpha \in (0, 1)$. Find $x(p, w)$, $v(p, w)$, $e(p, \bar u)$, and $h(p, \bar u)$, and check Roy's identity.

    **Answer.** $x_1 = \alpha w / p_1$, $x_2 = (1-\alpha) w / p_2$, and
    $$
    v(p, w) = w \left(\frac{\alpha}{p_1}\right)^{\alpha} \left(\frac{1-\alpha}{p_2}\right)^{1-\alpha},
    \qquad
    e(p, \bar u) = \bar u \left(\frac{p_1}{\alpha}\right)^{\alpha} \left(\frac{p_2}{1-\alpha}\right)^{1-\alpha}.
    $$

## References

- Mas-Colell, Whinston, and Green, *Microeconomic Theory*, chapters 2 and 3.

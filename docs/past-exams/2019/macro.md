---
comments: true
---

# 2019 Macro

Macroeconomics Comprehensive Exam, Summer 2019.

- You have four hours for this exam.
- It has three parts with equal weight.
- It is wise to skim the entire exam before you begin answering any question.
- Think before you write.

You MUST attempt all three parts. Each part has harder and easier components, and completely skipping any part will be disastrous for your score (because you will forego the chance to answer the easy components). Partial answers and progress illustrating clear thinking will gain you substantial credit even if you cannot provide a full and complete answer.

## Part I: Labor Income and Capital Income Uncertainty Over the Business Cycle

Consider an employed consumer who ordinarily behaves according to the tractable buffer stock model discussed in class, in which there is a probability $\mho > 0$ of becoming permanently unemployed. At the end of period $t$, after the consumption decision has been made, this consumer is offered a one-time-only, never-to-be-repeated opportunity (this is an "MIT shock") to invest in a risky asset. The returns on the asset will be revealed at the beginning of period $t+1$, and thereafter the consumer will behave again according to the optimal solution to the standard tractable buffer stock model.

The risky asset's return factor $\mathbf{R}_{t+1}$ will take one of two values:

$$\mathbf{R}_{t+1} = \begin{cases} \underline{\mathbf{R}} = 0 & \text{with probability } \wp > 0 \text{ (a stock ‘crash')} \\ \bar{\mathbf{R}} = \left(\dfrac{\mathsf{R}\Phi}{1-\wp}\right) & \text{with probability } \cancel{\wp} \equiv (1 - \wp) \end{cases} \tag{1}$$

where $\Phi > 1$ is the ‘risky return premium' that compensates the consumer for the fact that the asset is riskier than the safe asset which earns $\mathsf{R}$. (Assume that the unemployment shock and the stock crash events are statistically independent.)

Call the share that the consumer invests in the risky asset $\varsigma_t$. Thus, if $b_{t+1} = \mathsf{R} a_t$ is the bank balances the consumer would have with zero investment in the risky asset, the consumer arrives in period $t+1$ with bank balances of

$$\tilde{b}_{t+1} = b_{t+1}(1 + \varsigma_t \phi_{t+1}) \tag{2}$$

where $\phi_{t+1} \equiv (\mathbf{R}_{t+1}/\mathsf{R} - 1)$ is the ‘excess return' on the risky asset, yielding two possible realizations of $\tilde{b}_{t+1}$:

$$\tilde{b}_{t+1} = \begin{cases} \bar{b}_{t+1} \equiv b_{t+1}(1 + \varsigma_t \bar{\phi}) & \text{with probability } \cancel{\wp} = (1 - \wp) \\ \underline{b}_{t+1} \equiv b_{t+1}(1 - \varsigma_t) & \text{with probability } \wp \end{cases} \tag{3}$$

**1.** Explain why the consumer's portfolio choice problem is solved by

$$\max_{\varsigma_t}\ \wp\left(\mathrm{v}^u(\underline{b}_{t+1})\mho + \mathrm{v}^e(\underline{b}_{t+1} + 1)\cancel{\mho}\right) + \cancel{\wp}\left(\mathrm{v}^u(\bar{b}_{t+1})\mho + \mathrm{v}^e(\bar{b}_{t+1} + 1)\cancel{\mho}\right) \tag{4}$$

**2.** Prove that the first order condition for the optimal portfolio share can be rewritten as below, and explain this condition.

$$\mathbb{E}_t\left[\phi_{t+1}\mathrm{u}'(\mathrm{c}(\tilde{m}_{t+1}))\right] = 0. \tag{5}$$

**3.** Explain why (5) implies that this consumer will never choose to invest $\varsigma_t = 1$ in the risky asset.

**4.** Now define $m_{t+1} = b_{t+1} + 1$ as the value that $m_{t+1}$ would take in the absence of the opportunity to invest in the risky asset, so that $\tilde{m}_{t+1} = m_{t+1} + b_{t+1}\phi_{t+1}\varsigma_t$, and explain how the consumption function can be approximated by

$$\mathrm{c}(\tilde{m}_{t+1}) \approx \mathrm{c}(m_{t+1}) + \mathrm{c}'(m_{t+1})\, b_{t+1}\phi_{t+1}\varsigma_t. \tag{6}$$

**5.** Use the approximation (6) to explain why the consumer will not choose $\varsigma_t = 0$ by showing that at $\varsigma_t = 0$ a small increase in the risky share of the portfolio would increase expected utility. (Hint: Use (6) in (5).) Explain the intuition behind this result. (Hint: If none of the portfolio is invested in the risky asset, what is the covariance between $\mathrm{u}'(c_{t+1})$ and $\phi_{t+1}$?) Discuss how general this implication is.

**6.** Using insights implicit in the questions above (even if you were not able to do all of the derivations), answer the following questions:

- **a)** Explain why a model like this implies that, holding the expected excess return $\phi$ constant, higher perceived unemployment risk causes consumers to be less willing to invest in the risky asset.
- **b)** Explain why a model like this implies that, holding the expected excess return $\phi$ constant, a consumer who perceives that the riskiness of investing has gone up will want to invest less in the risky asset.
- **c)** Explain why ‘holding the expected return $\phi$ constant' is not a very sensible thing to do. What are the implications of the experiments above for asset prices if $\phi$ is determined in general equilibrium?

**7.** Now consider informally some potential business cycle implications of these interactions. Suppose that there is an exogenous increase in perceived riskiness of financial investments (perhaps caused by the collapse of a financial institution like Lehmann Brothers). Capture this by an increase in the assumed value of $\wp$.

- **a)** What implications does this perceived increase in $\wp$ have for the levels of asset prices and for consumption?
- **b)** Suppose that these consumers live in a ‘New Keynesian' economy in which the amount of ‘aggregate demand' (part of which is consumption demand) affects firms' hiring decisions in the next period. (Lower aggregate demand means that firms need less labor so $\mho$ turns out to be higher.) Suppose further that consumers update their expectations of $\mho$ based on experience: $\mathbb{E}_t[\mho_{t+1}] = \mho_t$. Discuss the potential interesting dynamics, when, after they see the period $t+1$ consequences of the aggregate demand shock caused by the ‘Lehmann shock,' they update their expectations of $\mho$.
- **c)** Suppose a fiscal policymaker understands how all of this works. What options might the policymaker have to respond to the circumstances? Discuss when a fiscal response might be welfare improving.
- **d)** Consider an alternative model in which all consumers behave according to the Merton-Samuelson model examined in Portfolio-CRRA. The handout C-With-Optimal-Portfolio shows that if such consumers have logarithmic utility, an increase in riskiness of returns has no effect on consumption. How would your responses to the question above change in this model?
- **e)** Consider another alternative in which, in equilibrium, half of aggregate consumption is done by Merton-Samuelson consumers, and half by ‘rule-of-thumb' consumers who simply spend all of their income in every period. How would your answers to the questions above change?

## Part II

The following seven questions are independent. We are looking for succinct answers. Some questions require verbal answers and you should use mathematics only when necessary.

### Question 1 (8 pts)

Consider a real business cycle model with the following preferences and technology

$$U = u(C) - v(L), \qquad Y = A f(L),$$

where $u' > 0$, $u'' < 0$, $v' > 0$, $v'' > 0$, $f' > 0$ and $f'' < 0$. (The time subscript is omitted as dynamics can be ignored in this question.) Can an increase in productivity $A$ lower output $Y$? Prove your answer.

### Question 2 (12 pts)

Consider a continuous-time model with a representative agent and money in the utility function. The demand for real money balances $m_t = M_t/P_t$ is given by,

$$m_t = c_t\, i_t^{-\alpha},$$

where $c_t$ is consumption and $i_t$ is the nominal interest rate.

Give some economic intuition for why the demand for real money balances decreases with the nominal interest rate.

What assumptions about preferences could lead to this money demand? [Write the utility from consumption and real money balances as $u(c) + v(m)$. Then give specifications for $u(\cdot)$ and $v(\cdot)$ that imply the money demand equation above.]

Outline the other assumptions of a model that satisfies the quantity theory of the price level (i.e., in which the price level is proportional to money supply).

The US monetary base increased by a factor four at the time of the global financial crisis while the US price level increased by much less. Why did the price level not increase proportionately to money supply?

### Question 3 (12 pts)

Consider the basic New Keynesian model presented in Gali's textbook. Define the potential (or *natural*) level of output. How does potential output respond to supply and demand shocks? Define the natural real rate of interest. How does the natural real interest rate respond to supply and demand shocks? Explain how the nominal interest rate responds to a positive supply shock in the first-best monetary policy. Then answer the same question for a positive demand shock.

### Question 4 (8 pts)

In the New Keynesian model, is it possible to achieve the first-best allocation with monetary policy when there is Calvo-style stickiness in both nominal prices and nominal wages? Explain why. Does your answer still hold if there are only demand shocks (and no supply shock)?

### Question 5 (8 pts)

Write the assumptions of a simple model where technological progress reduces the real wage (and explain where this result comes from).

### Question 6 (8 pts)

(Efficiency wage model.) A mass 1 of identical firms use the production function $Y = F(eL)$. The effort is the following function of the real wage,

$$e(w) = \frac{1}{1 + a/w^2}.$$

Discuss reasons why the effort might be increasing with the real wage (no need to write a model).

Consider an equilibrium of the labor market with unemployment where firms simultaneously choose $w$ and $L$. What is the level of the real wage in this equilibrium?

### Question 7 (7 pts)

Is the search-and-matching model a good framework to explain cyclical fluctuations in unemployment? Is it a good framework to explain labor force participation? [In both cases explain your answers.]

## Part III

Consider the following log-linearized New Keynesian model with a zero inflation steady state:

- Euler equation: $Y_t = E_t Y_{t+1} - (i_t - E_t \pi_{t+1})$
- Phillips curve: $\pi_t = \gamma G_t + \beta E_t \pi_{t+1}$
- Taylor rule: $i_t = \phi_\pi \pi_t + \phi_g G_t$
- Potential Output: $Y_t^P = \rho Y_{t-1}^P + \varepsilon_t$

where $Y_t$ is log output, $\pi_t$ is the inflation rate, $Y_t^P$ is log potential output which is an exogenous AR(1) with innovations $\varepsilon_t$, $G_t = Y_t - Y_t^P$ is the output gap and $i_t$ is the nominal short-term interest rate. You can assume that $\gamma > 0$, $0 < \beta \le 1$, $0 < \rho < 1$, $\phi_g > 0$ and $\phi_\pi > 1$.

**(a)** Define the concept of the natural real rate of interest.

**(b)** Denote $r_t^*$ as the natural real rate of interest. Derive an expression for $r_t^*$ as a function of $Y_t^P$ and parameters of the model only.

**(c)** Show that $r_t^* = \rho r_{t-1}^* + \omega \varepsilon_t$. Solve for $\omega$ as a function of parameters of the model.

**(d)** Guess that $\pi_t = \theta_1 r_t^*$ and $G_t = \theta_2 r_t^*$. Verify that these solutions are correct and derive expressions for $\theta_1$ and $\theta_2$.

**(e)** Now change the Taylor rule to $i_t = r_t^* + \phi_\pi \pi_t + \phi_g G_t$. The model is otherwise unchanged. Guess that $\pi_t = \theta_3 r_t^*$ and $G_t = \theta_4 r_t^*$. Verify that these solutions are correct and derive expressions for $\theta_3$ and $\theta_4$.

**(f)** Suppose that the loss function of the social planner is $E(G_t^2 + \pi_t^2)$. Which gives a lower loss: the original Taylor rule or the modified Taylor rule in part (e)?

**(g)** What are the determinants of the natural real rate of interest in each of the following three models: a Ramsey model, an overlapping generations model and an endowment/Lucas asset pricing model?

**(h)** Many economists think that the natural real rate of interest has fallen in the last couple of decades. Discuss some potential reasons for this.

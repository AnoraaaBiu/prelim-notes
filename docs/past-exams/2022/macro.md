---
comments: true
---

# 2022 Macro

Macroeconomics Comprehensive Exam, July 5, 2022.

NOTE: Because the exam is being held in person this year, it is a "closed book" (and "no internet") exam.

- You have four hours for this exam.
- It has three parts with equal weight.
- It is wise to skim the entire exam before you begin answering any question.
- Think before you write.

You MUST attempt all three parts. Each part has harder and easier components, and completely skipping any part will be disastrous for your score (because you will forego the chance to answer the easy components). Partial answers and progress illustrating clear thinking will gain you substantial credit even if you cannot provide a full and complete answer.

## Part 1

Consider a `TractableBufferStock` model, except that consumers now discount the future only because they know they have finite lifetimes: they face some probability $\mathsf{D}$ of dying between periods (the probability of not dying is denoted $\cancel{\mathsf{D}} = 1 - \mathsf{D}$). Utility when dead is zero, so expected utility from a future period is the probability of being alive times the discounted utility obtained conditional on being alive.

**1.** Write the employed consumer's optimization problem in the form of a Bellman equation, including the Dynamic Budget Constraint, and explain why the solution to the consumer's problem is mathematically equivalent to the standard version of the model. (Call the growth factor for the wage rate for persons who remain employed $\Gamma$, the growth-normalized interest factor $\mathcal{R} = (1 - \mho)\mathsf{R}/\Gamma$, and market resources $m$.)

**2.** Explain why a 'growth impatience condition' will be required to guarantee that the consumer has a target value for $\check{m}^e$. *After* you explain it in words, produce the formula for the growth impatience condition. (You will not get full credit just for reproducing the formula without an explanation.)

The foregoing model captures the behavior of a single individual person. We now want to consider an economy populated by a continuum of agents distributed on the $[0, 1]$ interval.

- To simplify the math, assume that if a consumer gets hit by the 'unemployment' (or retirement) shock, that consumer leaves the economy (say, moves to a retirement community somewhere else), but retiring consumers are replaced by new immigrants who happen to have the same idiosyncratic productivity and the same wealth-to-income ratio as the retirees. Thus, population, wealth, and income are unaffected by the departures.
- Similarly, a consumer who dies is replaced by a new 'heir' who receives the dying consumer's wealth as a bequest. The heir's wage rate is the same as the parent's wage rate would have been if the parent had not died.
- We refer to the locations on the number line as indexing 'dynasties'.

**3.** Explain why, even if this economy were originally composed of dynasties with different levels of wealth, it would tend toward a steady state in which each dynasty is identical. Describe what the growth rate of aggregate income, wealth, and consumption will be in steady-state in this economy. Discuss how these steady-states can be reconciled with the Euler equation for individual consumption growth.

**4.** Now suppose some fraction of dynasties have a bequest motive: although the current dynast realizes that their survival probability is only $1 - \mathsf{D}$, if they die (with probability $\mathsf{D}$) they care just as much about the value $v(m)$ of the child who replaces them as they care about their own value (were they to live). Explain mathematically why this effectively makes their discount factor 1, and derive the condition required for the small open economy to have a nondegenerate distribution of wealth. In particular, under the assumption that the riskfree return factor $\mathsf{R} > 1$, comment on the importance of the growth factor $\Gamma$ and the unemployment risk $\mho$ for existence of an equilibrium.

**5.** In an economy with an equilibrium distribution of $m$, suppose the proportion of dynasties with a bequest motive is $\lambda$. Derive a formula for the equilibrium average value of $m$ and a measure of the equilibrium variance of $m$ as a function of $\lambda$. Describe how the equilibrium degree of wealth inequality (measured by variance) changes as $\lambda$ changes from 0 to 1.

**6.** Piketty (2014) has drawn attention to a widespread increase in the degree of wealth inequality, and argued that it is fundamentally a consequence of an increase in the difference $\mathsf{R} - \Gamma$. At the same time as wealth inequality has been rising, the riskfree rate $\mathsf{R}$ has fallen. Using the results obtained above, discuss how each of the following changes in the economy would affect the degree of inequality, and the relationship between $\mathsf{R}$ and $\Gamma$ in a closed economy model where the capital stock is determined by the saving behavior of the population.

- (a) An increase in the proportion of households with a bequest motive.
- (b) A decrease in the rate of taxation on interest income (consider the situation with respect to both the pretax return $\mathsf{R}$ and the after-tax return $(1 - \tau)\mathsf{R}$).
- (c) An increase in the probability of death $\mathsf{D}$.

**7.** What broad conclusion can you draw from this analysis about the potential ability of mechanisms that increase the degree of heterogeneity in time preference rates to simultaneously generate an increase in $\mathsf{R} - \Gamma$ along with an increase in wealth inequality?

### References

- Piketty, Thomas (2014): *Capital in the Twenty-First Century*. Cambridge, MA, London.

## Part 2

The two exercises are independent.

### A. Consumption habit and output persistence

Consumption habit is often introduced in DSGE macroeconomic models to match the persistence of output in response to shocks that is observed in the data. This exercise explains why.

Consider a unitary mass of identical atomistic consumers indexed by $j \in (0, 1)$ with utility function

$$U_t(j) = E_t\left\{\sum_{s=0}^{+\infty} \beta^s Z_{t+s}\, u\big(C_{t+s}(j) - \eta C_{t+s-1}\big)\right\},$$

where $C_t = \int C_t(j)\,dj$ is aggregate consumption, $Z_t$ is a stochastic demand shifter and $\eta$ is a strictly positive parameter between 0 and 1. This specification corresponds to additive external habit (external because habit depends on aggregate rather than individual consumption). The representative consumer maximizes his utility under the budget constraint,

$$\frac{B_{t+1}(j)}{R} + C_t(j) = Y_t + B_t(j),$$

where $B_{t+1}(j)$ is the period-$t$ investment in one period bonds yielding a stochastic gross return $R$. We assume $\beta R = 1$ to guarantee the existence of a steady state.

**1.** Derive the first-order condition

$$Z_t u'\big(C_t(j) - \eta C_{t-1}\big) = E_t\left\{Z_{t+1} u'\big(C_{t+1}(j) - \eta C_t\big)\right\}.$$

[Please give the steps of your derivation.]

**2.** Assume that the utility function $u(\cdot)$ has a constant relative risk aversion $\sigma$, $u(C) = \frac{C^{1-\sigma} - 1}{1 - \sigma}$. Consider a symmetric equilibrium in which all individuals have the same level of consumption ($C_t(j) = C_t$ for all $j$ and $t$). Linearize the first-order condition around the steady-state level of consumption $\overline{C}$. For this, assume $C_t = \overline{C}(1 + c_t)$ and $Z_t = 1 + z_t$ where $c_t$ and $z_t$ are the first-order deviations in consumption and demand respectively. Show that the linearized first-order condition is

$$E_t\{\Delta c_{t+1}\} = \eta \Delta c_t + \mu E_t\{\Delta z_{t+1}\}, \tag{1}$$

where $\Delta$ is the first-difference operator (i.e., $\Delta c_t = c_t - c_{t-1}$) and $\mu$ is a coefficient that you will express in terms of $\eta$ and $\sigma$.

[You are not asked to find an expression for $\overline{C}$. Provide the steps of your linearization. You can log-linearize if you prefer this approach to a Taylor expansion.]

**3.** We assume that the consumers described above are embedded in a Keynesian economy with a constant price level and in which the central bank keeps a constant nominal interest rate (whence a constant real interest rate). There is no investment and output is equal to consumption, $y_t = c_t$. Output is demand determined and equation (1) describes how output responds to demand shocks.

Conditional on these assumptions, show that the output process

$$y_t = \eta y_{t-1} + \mu z_t \tag{2}$$

satisfies the first-order condition (1). You will assume that output is determined by this equation in the following. Give some economic intuition for the fact that consumption habit introduces persistence in the response of output to demand shocks.

**4.** Time series exercises show that the output response to shocks is generally hump-shaped, i.e. it builds up over time after the shock. This question asks you to derive a condition under which this property holds in the model. Starting from a steady state with $y = 0$, assume an exponentially decaying demand shock occurring at time 0,

$$z_t = \rho^t z_0,$$

for $t \ge 0$, where $z_0$ is the initial size of the demand shock and $\rho \in (0, 1)$ is its persistence. We say that the impulse response function (IRF) of output to this shock is hump-shaped if output responds more in the period following the shock than in the period of the shock, $|y_1| > |y_0|$.

Show that the IRF is hump-shaped if and only if $\eta$ is larger than a threshold that you will determine. Give some economic intuition for the fact that consumption habit is necessary to obtain a hump-shaped IRF.

### B. The Beveridge Curve in the Covid pandemic

This exercise is motivated by a fact and a policy question. The fact is the outward shift in the Beveridge Curve observed since the beginning of the Covid pandemic (Figure 1). The unemployment rate is now close to the level observed before the pandemic but the level of vacancies is significantly higher.

The policy question is whether it is possible to reduce the level of vacancies without raising unemployment. The US Fed wants to reduce vacancies in order to mitigate inflationary pressures in the labor market. The Fed chair has recently argued that it is possible to achieve this without raising unemployment:

> "There's a path by which we would be able to have demand moderate in the labor market and therefore have vacancies come down without unemployment going up." Fed Chair Jerome Powell, FOMC Press Conference, 4 May 2022

This exercise asks you to think about this question using the search-and-matching model taught in class. To refresh your memory, there is a mass 1 of workers who are either employed or unemployed ($U_t + E_t = 1$). The gross flow of newly hired workers is $M(U, V) = \kappa U^{1-\gamma} V^{\gamma}$. There is an exogenous separation rate $\lambda$ so that the flow change in employment is $\dot{E} = M(U, V) - \lambda E$. You will consider steady states of the model with $\dot{E} = 0$. These are the only equations of the model that you need to use.

**1.** How is the Beveridge Curve determined in the model? How does the Beveridge Curve move in the space $(U, V)$ if there is a decrease in the matching efficiency $\kappa$?

**2.** The Covid pandemic was associated with a decrease in the efficiency of the matching process (see Figure 2).[^1] Can this explain the observed move in the Beveridge Curve according to the model?

Could you speculate as to the reasons why the matching efficiency has decreased in the Covid pandemic? [The answers are outside of the model and will be assessed based on their plausibility.] Do you see evidence that matching efficiency is recovering?

**3.** Assume that by withdrawing fiscal and monetary stimulus, the US authorities can reduce vacancies to the pre-Covid level by the end of 2022. Do you think, based on the model, that it is likely that this objective can be achieved without raising unemployment?

[^1]: The figure shows an estimate of the time variation in matching efficiency $\kappa$ based on data on gross hiring, vacancies and unemployment (the source is a forthcoming blog post by Blanchard, Domash and Summers). You should not focus on the volatility in $\kappa$ observed at the beginning of the pandemic.

![Figure 1: Beveridge Curve during the Covid Pandemic](macro-fig-1.png)

*Figure 1: Beveridge Curve during the Covid Pandemic (Source: Blanchard, Domash and Summers, 2022).*

![Figure 2: Matching efficiency during the Covid Pandemic](macro-fig-2.png)

*Figure 2: Matching efficiency during the Covid Pandemic (Source: Blanchard, Domash and Summers, 2022).*

## Part 3

Consider an economy where each agent receives an endowment $y_t$ at time $t$ where:

$$y_t = \gamma y_{t-1} + \varepsilon_t, \quad t = 0, \ldots, \infty,$$

$0 < \gamma \le 1$ and $\varepsilon_t$ is an iid shock with mean zero that is revealed at time $t$. Each agent can borrow and lend freely at the interest rate $r$, which is constant and which they take as given (this is NOT a Lucas Asset Pricing model). Each period, their consumption is $c_t$ and their debt is $d_t$. They consider the optimization problem:

$$\max\ \mathbb{E}_t \sum_{j=0}^{\infty} \left(\frac{1}{1+r}\right)^j u(c_{t+j})$$

where $u(c_t) = a c_t - \frac{b}{2} c_t^2$ (and $c_t$ is always less than $a/b$) subject to the budget constraint:

$$c_t + (1 + r) d_{t-1} = y_t + d_t$$

and $\lim_{j \to \infty} \mathbb{E}_t \frac{d_{t+j}}{(1+r)^j} \le 0\ \ \forall t \ge 0$.

**(a)** Write down the Euler equation.

**(b)** Solve for optimal consumption at time $t$ as a function of $y_t$ and the preexisting debt $d_{t-1}$.

**(c)** How will your answer be affected if $\gamma = 1$? Can you give an intuition for this?

**(d)** Now suppose that the shock $\varepsilon_{t+1}$ is known at time $t$, so that $y_{t+1}$ is known at time $t$. Solve for the optimal $c_t$ and $c_{t+1}$ as a function of $y_t$, $y_{t+1}$ and $d_{t-1}$.

**(e)** Comment on empirical evidence on the behavior of consumption and how it is consistent or inconsistent with this endowment economy. Focus in particular on:

- The response of consumption at date $t$ to shocks to $\varepsilon_t$
- The response of consumption at date $t$ to shocks to $\varepsilon_{t+1}$
- The longer-term dynamics of consumption (beyond period $t + 1$)
- The change in consumption between $t$ and $t + 1$ as a function of past values of $y$ and $d$

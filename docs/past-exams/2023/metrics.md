---
comments: true
---

# 2023 Metrics

Econometrics Comprehensive Exam, July 2023.

Parts A and B have equal weight. Please attempt all questions.

## Part A

In early 1990, the New Jersey legislature decided to increase the state minimum wage to \$5.05 per hour effective April 1, 1992. The key empirical question is whether the rise of the minimum wage would reduce employment in New Jersey. To answer this question, Card and Krueger (1994)[^1] surveyed 410 fast-food restaurants in New Jersey and Pennsylvania before and after the rise of the minimum wage. In particular, they collected the following data:

- $Y_{it}$, the number of workers employed in store $i$ at period $t$, where period $t = 1$ refers to February 1992, and $t = 2$ refers to August 1992. The minimum wage in Pennsylvania was not changed in these two periods.
- $S_i$, the state of store $i$. $S_i = NJ$ if store $i$ is in New Jersey, and $S_i = PA$ if store $i$ is in Pennsylvania.
- $X_i$, other characteristics of store $i$, including the identity of the fast-food chains and regions of store $i$.

In addition, define $Y_{it}(1)$ to be the number of workers employed in store $i$ if the minimum wage was increased to \$5.05 in state $S_i$ at period $t$, and define $Y_{it}(0)$ to be the number of workers employed in store $i$ if there was no change in minimum wage in state $S_i$ at period $t$. Because the minimum wage only increased in New Jersey after April 1992, we know $Y_{it} = Y_{it}(0)$ and $Y_{it}(1)$ is unobserved if either $S_i = PA$ or $t = 1$, and $Y_{it} = Y_{it}(1)$ and $Y_{it}(0)$ is unobserved if $S_i = NJ$ and $t = 2$.

Card and Krueger (1994) wanted to identify how the rise in the minimum wage in New Jersey affected local employment. That is, they want to identify $\theta_0 = \mathbb{E}[Y_{i2}(1) - Y_{i2}(0) \mid S_i = NJ]$. The empirical method they used is the Difference-in-Difference method. Please answer the following questions:

**(i)** Card and Krueger (1994) first identify $\theta_0$ as

$$\theta_1 = \left(\mathbb{E}[Y_{i2} \mid S_i = NJ] - \mathbb{E}[Y_{i2} \mid S_i = PA]\right) - \left(\mathbb{E}[Y_{i1} \mid S_i = NJ] - \mathbb{E}[Y_{i1} \mid S_i = PA]\right)$$

Find assumptions that are both necessary and sufficient for $\theta_1 = \theta_0$. How would you interpret the assumption you just write down?

**(ii)** The Difference-in-Difference method can also be implemented using regressions. Define $\Delta Y_i = Y_{i2} - Y_{i1}$. Consider the following two regressions:

$$\Delta Y_i = \alpha_0 + \theta_2 \mathbb{1}(S_i = NJ) + \xi_i \tag{1}$$

$$Y_{it} = \beta_0 + \beta_1 \mathbb{1}(S_i = NJ) + \beta_2 \mathbb{1}(t = 2) + \theta_3 \mathbb{1}(t = 2)\mathbb{1}(S_i = NJ) + \epsilon_{it} \tag{2}$$

where $\mathbb{1}(\cdot)$ is the indicator function, i.e. $\mathbb{1}(S_i = NJ) = 1$ if $S_i = NJ$, and $\mathbb{1}(S_i = NJ) = 0$ if $S_i \neq NJ$. Assume $\mathbb{E}[\xi_i \mid S_i] = 0$ almost surely, and assume $\mathbb{E}[\epsilon_{it} \mid S_i] = 0$ almost surely for $t = 1, 2$. Please prove $\theta_2 = \theta_1$ and $\theta_3 = \theta_1$. If you need additional assumptions to prove these results, please state them clearly in your answer.

**(iii)** Under the assumptions you stated in (i) for $\theta_1 = \theta_0$, can $\mathbb{E}[Y_{i2}(0) - Y_{i1}(0)]$ be identified from the data? If your answer is yes, please represent it as a function of $\beta_0$, $\beta_1$, $\beta_2$ and $\theta_3$ under the assumption that $\mathbb{E}[\epsilon_{it} \mid S_i] = 0$ almost surely for $t = 1, 2$. If not, please explain the reason. Conduct the same exercise for $\mathbb{E}[Y_{i2}(1)] - \mathbb{E}[Y_{i1}(1)]$.

**(iv)** Card and Krueger (1994) worried that the conditions needed for $\theta_1 = \theta_0$ might be too strong. Therefore, they also conducted the following regression:

$$\Delta Y_i = \gamma_0 + \gamma_1' X_i + \theta_3 \mathbb{1}(S_i = NJ) + \epsilon_i.$$

Assume

$$\mathrm{E}[\epsilon_i \mid S_i, X_i] = 0 \text{ and the parameter } (\gamma_0, \gamma_1, \theta_3) \text{ is identified.} \tag{3}$$

Given assumptions in (3), please write down a necessary and sufficient condition for $\theta_3 = \theta_0$. Discuss if it is weaker than the assumption you wrote down in (i).

**(v)** In practice, some stores that open in period 1 may close in period 2. Let $R_i = 1$ if store $i$ remained open in period 2, and let $R_i = 0$ if store $i$ closed and exited the market in period 2. One can remove stores with $R_i = 0$ from the sample in both periods and identify $\theta_0$ using

$$
\begin{aligned}
\theta_4 = {} & \left(\mathbb{E}[Y_{i2} \mid S_i = NJ, R_i = 1] - \mathbb{E}[Y_{i2} \mid S_i = PA, R_i = 1]\right) \\
& - \left(\mathbb{E}[Y_{i1} \mid S_i = NJ, R_i = 1] - \mathbb{E}[Y_{i1} \mid S_i = PA, R_i = 1]\right)
\end{aligned}
$$

Suppose $\mathbb{P}(R_i = 1 \mid S_i = NJ) \in (0, 1)$ and $\mathbb{P}(R_i = 1 \mid S_i = PA) \in (0, 1)$. What assumptions are sufficient for $\theta_4 = \theta_0$?

**(vi)** Please evaluate the assumptions you stated in (v) for $\theta_4 = \theta_0$. If you think these assumptions are acceptable assumptions, please write down your arguments. If you think these assumptions are too strong to be acceptable, please write down your arguments and propose an alternative way to identify $\theta_0$ with the presence of stores closed at in period 2.

[^1]: Card, D. and Krueger, A.B. (1994) Minimum Wages and Employment: A Case Study of the Fast-Food Industry in New Jersey and Pennsylvania, *The American Economic Review*, 84(4), pp. 772-793.

## Part B

### Question 1

Suppose that $\{Y_i\}_{i=1}^n$ is a set of independently and identically distributed $N(0, \theta)$ random variables.

**(a)** Write down the likelihood function.

**(b)** Find the maximum likelihood estimator (MLE) of $\theta$.

**(c)** Find the asymptotic distribution of the MLE.

**(d)** Derive the Cramer-Rao lower bound for estimators of $\theta$.

**(e)** Is the MLE unbiased? Does it achieve the bound in part (d)?

Note: For this question, you may use the fact that if $X$ is $N(\mu, \sigma^2)$, it's probability density is $\frac{1}{\sqrt{2\pi\sigma^2}} \exp\left(-\frac{(x - \mu)}{2\sigma^2}\right)$.

### Question 2

Suppose that there are $n$ independently and identically distributed observations of the vector $(Z_i, \varepsilon_i, u_i)'$ that have mean zero, covariance matrix:

$$
\begin{pmatrix} 1 & \alpha & 0 \\ \alpha & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}
$$

and finite fourth moments. Suppose moreover that:

$$
\begin{aligned}
X_i &= \pi Z_i + u_i \\
Y_i &= \beta X_i + \delta u_i + \varepsilon_i
\end{aligned}
$$

where $\pi \neq 0$. Let $\hat{\beta}_{OLS}$ be the OLS estimator in a regression of $Y_i$ on $X_i$. Let $\hat{\beta}_{TSLS}$ be the TSLS estimator in a regression of $Y_i$ on $X_i$ using $Z_i$ as an instrument.

**(a)** What is the probability limit of $\hat{\beta}_{OLS}$ as $n$ goes to infinity? Your answer should be a function of some/all of the parameters $\beta$, $\delta$, $\alpha$ and $\pi$. Under what condition is $\hat{\beta}_{OLS}$ consistent?

**(b)** What is the probability limit of $\hat{\beta}_{TSLS}$ as $n$ goes to infinity. Your answer should be a function of some/all of the parameters $\beta$, $\delta$, $\alpha$ and $\pi$. Under what condition is $\hat{\beta}_{TSLS}$ consistent?

**(c)** Can you test if the condition in (b) holds? Would your answer change if there were two or more instruments?

### Question 3

Suppose that there are $n$ independently and identically distributed observations of the vector $(X_i, \varepsilon_i)'$ that have mean zero, covariance matrix $\begin{pmatrix} 1 & 0 \\ 0 & \sigma^2 \end{pmatrix}$ and finite fourth moments. Suppose moreover that $Y_i^* = \beta X_i + \varepsilon_i$. You observe $Y_i = Y_i^*$ if $Y_i^* > 0$, otherwise you observe $Y_i = 0$, but you **do** observe that it is zero.

**(a)** What is expectation of $Y_i$ (not $Y_i^*$) conditional on $X_i$?

**(b)** Suppose that you run an OLS regression of $Y_i$ on $X_i$. Is this estimator consistent?

**(c)** Write out the log-likelihood function. Is the maximum likelihood estimator consistent?

**(d)** Define the binary variable $I_i$ as 1 if $Y_i > 0$ and 0 otherwise. Show how to estimate $\beta/\sigma$ by a probit regression in which $I_i$ is the dependent variable.

Note: For this question, you may use the fact that if $X$ is $N(\mu, \sigma^2)$ and $a$ is any constant then

$$E(X \mid X > a) = \mu + \frac{\sigma\phi\left(\frac{a - \mu}{\sigma}\right)}{1 - \Phi\left(\frac{a - \mu}{\sigma}\right)}$$

where $\phi(.)$ and $\Phi(.)$ denote the standard normal probability density function and cumulative distribution function, respectively.

---
comments: true
---

# 2024 Metrics retake

Econometrics Comprehensive Exam, August 2024.

Parts A and B have equal weight. Please attempt all questions.

## Part A

The NSW Demonstration was a federally and privately funded training program implemented in the mid-1970s to provide work experience for a period of 6-18 months to individuals who had faced economic and social problems prior to enrollment in the program. Dehejia and Wahba (1999)[^1] wanted to evaluate whether this program effectively increases individuals' income.

They observe the information for each individual $i$ in their data:

- the treatment indicator $T_i$, which equals 1 if individual $i$ received the NSW training and equals 0 if otherwise,
- the income difference $Y_i$ before and after the time of training,
- a vector of other characteristics of individual $i$, $X_i$, including ethnic groups, gender, education level, and income history in early years.

In addition, we are going to use the following notation. Let $\operatorname{supp}(X_i \mid T_i = j)$ be the support of $X_i$ conditional on $T_i = j$. Define the propensity score $p(X_i)$ as $p(X_i) := \mathbb{P}(T_i = 1 \mid X_i)$. Let $Y_{i1}$ be the potential outcome in the treated state and $Y_{i0}$ the potential outcome in the control state.

Dehejia and Wahba (1999) are interested in $\theta_0 := \mathbb{E}[Y_{i1} - Y_{i0} \mid T_i = 1]$. That is, DW want to evaluate how effective the NSW training is for those who actually received the treatment. When you answer the following questions, you can assume that the observations are i.i.d. data, and that $\operatorname{supp}(X_i \mid T_i = 1) = \operatorname{supp}(X_i \mid T_i = 0)$ unless stated otherwise.

**1)** Dehejia and Wahba (1990) made the following assumption:

$$(Y_{i0}, Y_{i1}) \perp\!\!\!\perp T_i \mid X_i \tag{1}$$

Prove that, when equation (1) holds, $\theta_0$ is equal to

$$\theta_0 = \mathbb{E}_X[\mu_1(X_i) - \mu_0(X_i) \mid T_i = 1] \tag{2}$$

where $\mu_1(X_i) = \mathbb{E}(Y_i \mid X_i, T_i = 1)$, $\mu_0(X_i) = \mathbb{E}(Y_i \mid X_i, T_i = 0)$ and the outer expectation is taken over distribution of the $X$ given $T_i = 1$.

**2)** Explain the meaning of (1) in this empirical context.

**3)** Suppose we prove that (1) implies

$$(Y_{i0}, Y_{i1}) \perp\!\!\!\perp T_i \mid p(X_i) \tag{3}$$

Use (3) to write down a new way to identify $\theta_0$ other than (2). Then, propose a consistent estimator for $\theta_0$ based on the identification strategy you just proposed. You only need to write down the estimation procedure. No need to prove its consistency.

**4)** Suppose workers decide whether to accept the NSW training based on whether the NSW training would increase their income, i.e., $T_i = \mathbb{1}(Y_{i1} \geq Y_{i0})$. Is it still possible for (1) to hold? Explain your reasoning.

**5)** Dehejia and Wahba (1999) are only interested in $\theta_0 := \mathbb{E}[Y_{i1} - Y_{i0} \mid T_i = 1]$. However, some researchers may be interested in $\theta_1 := \mathbb{E}[Y_{i1} - Y_{i0}]$ instead. Can $\theta_1$ be identified if we only assume (1) is true? If your answer is *yes*, please show how $\theta_1$ can be identified from the data and prove your result. If your answer is *no*, please write your argument.

[^1]: Dehejia, R.H. and Wahba, S. (1999) Causal Effects in Nonexperimental Studies: Reevaluating the Evaluation of Training Programs, *Journal of the American Statistical Association*, 94(448), pp. 1053-1062.

## Part B

### Question 1

Suppose that (X,Y) is a 2x1 vector with a joint probability density function (pdf) $8xy\,1(0 \leq x \leq y \leq 1)$ where $1(.)$ is the indicator function which is 1 if the condition is true and 0 otherwise.

**(a)** Find the pdf of $X$. What is its support?

**(b)** Find $\mathbb{E}(X)$.

**(c)** Let $Z = X^2$. Find the pdf of $Z$. What is its support?

**(d)** Find the cumulative distribution function (cdf) of Z.

### Question 2

Consider the model:

$$y_i = \beta_1 x_{1i} + \beta_2 x_{2i} + \varepsilon_i,$$

where $\varepsilon_i$ is iid with mean 0, variance $\sigma^2$, and finite fourth moment. Assume that $\varepsilon_i$ is independent of $x_i = (x_{1i}, x_{2i})'$, where $x_i$ is a 2x1 vector, and $E(x_i) = 0_2$. Further assume that $E(x_i x_i') = \begin{pmatrix} 1 & \rho \\ \rho & 1 \end{pmatrix}$. The iid sample is size $N$.

Let $\hat{\beta}_1$ be the OLS estimator on $x_{1i}$ in a regression of $y_i$ on $x_{1i}$ **alone** (no constant and no $x_{2i}$ variable).

Let $\tilde{\beta}_1$ be the OLS estimator on $x_{1i}$ in a regression of $y_i$ on $x_{1i}$ **and** $x_{2i}$ (no constant).

**(a)** Find the plim of $\hat{\beta}_1$ as $N \to \infty$ a function of $\beta_1$, $\beta_2$ and $\rho$ alone.

**(b)** Provide two distinct sufficient conditions for $\hat{\beta}_1$ to be a consistent for $\beta_1$. If either of these conditions are met, does this guarantee that for every finite sample $\hat{\beta}_1$ and $\tilde{\beta}_1$ provide the exact same estimate? Explain in words, why or why not.

**(c)** Now suppose that $\rho = 0$. What is the asymptotic distribution of $\tilde{\beta}_1$ as $N \to \infty$?

**(d)** Continuing to suppose that $\rho = 0$, what is the asymptotic distribution of $\hat{\beta}_1$ as $N \to \infty$?

### Question 3

Suppose that $x_i^*$ is the true value of a variable and we have the model:

$$y_i = \beta x_i^* + \varepsilon_i,$$

where $\varepsilon_i$ is mean zero and variance $\sigma_\varepsilon^2$, $x_i^*$ is mean zero and variance $\sigma_*^2$, and $x_i^*$ and $\varepsilon_i$ have finite fourth moments.

Assume further that we do not observe $x_i^*$ but we do observe $x_i = x_i^* + v_i$ and $x_i^+ = x_i^* + w_i$ where $(v_i, w_i)$ is mean 0 with covariance matrix

$$
\begin{pmatrix} \sigma_v^2 & \rho\sigma_v\sigma_w \\ \rho\sigma_v\sigma_w & \sigma_w^2 \end{pmatrix}.
$$

We assume $v_i, w_i, x_i^*, \varepsilon$ are mutually independent. We restrict $\sigma_v$, $\sigma_\varepsilon$, $\sigma_*$ and $\sigma_w$ to be strictly positive. The iid sample is size $N$.

**(a)** Let $\hat{\beta}_{OLS}$ be the OLS estimator in a regression of $y_i$ on $x_i$. Derive the plim of $\hat{\beta}_{OLS}$ as $N \to \infty$ (please show the derivation, do not just state the answer).

**(b)** Let $\hat{\beta}_{2SLS}$ be the 2SLS estimator in a regression of $y_i$ on $x_i$ using $x_i^+$ as an instrument. Derive the plim of $\hat{\beta}_{2SLS}$ as $N \to \infty$. (Again please show the derivation, do not just state the answer). Under what condition is it consistent for $\beta$ when $\beta$ is not necessarily equal to zero?

**(c)** Find the asymptotic distribution of $\hat{\beta}_{2SLS}$ under the condition in part (b) as $N \to \infty$?

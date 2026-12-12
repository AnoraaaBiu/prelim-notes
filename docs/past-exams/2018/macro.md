---
comments: true
---

# 2018 Macro

Johns Hopkins University, Department of Economics. Macroeconomics comprehensive examination, August 20, 2018.

## Part I

Advice: Even if you get stuck on parts of this problem, you may be able to answer later parts, even the last question or two, which are likely to be worth more points than the earlier questions.

Consider a consumer with quadratic utility $\mathrm{u}(c) = -(1/2)(c - \bar{c})^2$ for whom the interest and discount factors satisfy $\mathsf{R}\beta = 1$. The consumer wishes to maximize the discounted sum of intertemporally separable utility from consumption

$$\sum_{s=t}^{\infty} \mathbb{E}_t\left[\beta^{s-t}\mathrm{u}(c_s)\right] \tag{1}$$

subject to a budget constraint

$$m_{t+1} = (m_t - c_t)\mathsf{R} + y_{t+1} \tag{2}$$

where $m$ is market resources, $y$ is labor income, and $\mathsf{R} = 1 + \mathsf{r}$ is the interest factor.

**1.** Write the problem in Bellman equation form, and show how to use the Envelope condition and the first order condition to obtain the Euler equation for consumption.

**2.** Show that the Euler equation $\mathrm{u}'(c_t) = \mathsf{R}\beta\,\mathbb{E}_t[\mathrm{u}'(c_{t+1})]$ implies that the level of consumption follows a random walk,

$$\Delta c_{t+1} = \epsilon_{t+1} \tag{3}$$

where $\mathbb{E}_t[\epsilon_{t+1}] = 0$.

Now assume that income is subject to transitory and permanent shocks:

$$\begin{aligned} y_{t+1} &= p_{t+1} + \theta_{t+1} && (4) \\ p_{t+1} &= p_t + \psi_{t+1} && (5) \end{aligned}$$

where the shocks are mutually and serially uncorrelated ($\mathbb{E}_t[\psi_{t+n}] = \mathbb{E}_t[\theta_{t+n}] = \mathbb{E}_t[\psi_{t+m}\theta_{t+n}] = 0\ \forall\, m, n > 0$).

**3.** Defining end-of-period human wealth as the PDV of expected future income,

$$\mathfrak{h}_t = \mathsf{R}^{-1}\,\mathbb{E}_t\left[\sum_{s=t+1}^{\infty} \mathsf{R}^{t+1-s} y_s\right] \tag{6}$$

show that

$$\mathfrak{h}_t = p_t/\mathsf{r} \tag{7}$$

Defining ‘balances' $b$ as the amount of resources the consumer has in hand before receiving income in the current period:

$$b_{t+1} = (b_t + y_t - c_t)\mathsf{R} \tag{8}$$

and define total wealth $o$ as the sum of asset balances $b$, current income $y$, and human wealth $\mathfrak{h}$,

$$o_{t+1} = b_{t+1} + y_{t+1} + \mathfrak{h}_{t+1}, \tag{9}$$

**4.** Use the intertemporal budget constraint to show that

$$c_t = p_t + (b_t + \theta_t)(\mathsf{r}/\mathsf{R}) \tag{10}$$

Explain why this equation implies a marginal propensity to consume out of shocks to permanent income $\psi_t$ is 1, and out of transitory income $\theta$ of $(\mathsf{r}/\mathsf{R})$.

Suppose now, following Pischke (1995), that consumers can observe their total income $y_t$ in the current period, but they cannot tell how large the current transitory and permanent shocks are; that is, they do not observe $\psi_t$ or $\theta_t$. When they arrive in period $t+1$, however, they will be able to observe the true values of all variables for periods $t$ and earlier (including $\psi_t$, $\theta_t$, and $p_t$).

Suppose the consumer in period $t+1$ wishes to make a ‘best guess' about his level of permanent income in period $t+1$, given the information he actually possesses. We define ‘best guess' as the forecast that minimizes the mean squared error. So the consumer's goal is to pick the $\hat{p}_{t+1}$ that solves:

$$\min_{\hat{p}_{t+1}} \mathbb{E}_t(\hat{p}_{t+1} - p_{t+1})^2 \tag{11}$$

**5.** Show that if the variances of the transitory and permanent shocks are $\sigma_\psi^2$ and $\sigma_\theta^2$, and the consumer adopts a forecasting rule of the form

$$\hat{p}_{t+1} = y_{t+1}\Pi + p_t(1 - \Pi) \tag{12}$$

then the choice of $\Pi$ that minimizes his squared errors is

$$\Pi = \left(\frac{\sigma_\psi^2}{\sigma_\theta^2 + \sigma_\psi^2}\right) \tag{13}$$

**6.** Consider a consumer who has experienced no shocks up until period $t$, and has $b_t = 0$ at that time, and who consumes according to

$$c_t = \hat{p}_t + (b_t + \hat{\theta}_t)(\mathsf{r}/\mathsf{R}) \tag{14}$$

which is the same as (10) except replacing true permanent and transitory income $p_t$ with their estimated values $\hat{p}_t$ and $\hat{\theta}_t$. Show that

$$\Delta c_t = (\Pi + (1 - \Pi)(\mathsf{r}/\mathsf{R}))\Delta y_t, \tag{15}$$

and, for periods $\{\ldots, t-1, t, t+1, \ldots\}$ show the time path of $b$, income, and consumption for this consumer if he experiences the combined shocks to income of size $\psi_t = 1, \theta_t = 0$ in period $t$ and then experiences no further shocks thereafter ($\psi_{t+n} = \theta_{t+m} = 0\ \forall\, m, n > 0$). Repeat the experiment showing his time path if he experiences $\psi_t = 0, \theta_t = 1$.

Now we want to think about a model in which the consumer never observes his transitory and permanent shocks directly, as in the model of Muth (1960). An implication of that model is that the consumer's optimal strategy is still to keep track of estimated permanent income using the same formula as before:

$$\hat{p}_{t+1} = \Pi y_{t+1} + (1 - \Pi)\hat{p}_t \tag{16}$$

but with a different value of $\Pi$. Specifically, if we define the ‘signal-to-noise' ratio as the ratio of the permanent to the transitory standard variances as $\varphi = \sigma_\psi^2/\sigma_\theta^2$ (the terminology is motivated by thinking about transitory income as ‘noise' and permanent income as ‘signal'), it is possible to show that the optimal formula for the updating parameter is

$$\Pi = \varphi\sqrt{1 + \varphi^2/4} - (1/2)\varphi^2 \tag{17}$$

**7.** Calculate the limits of $\Pi$ as the signal-to-noise ratio $\varphi$ goes to infinity and to zero. Why do these limits make sense?

**8.** For the same parameterizations of $\sigma_\psi^2$ and $\sigma_\theta^2$, discuss whether $\Pi$ is likely to be larger or smaller for a Muth consumer than for a Pischke consumer (Hint: you can get the answer I'm looking for from the special case where $\sigma_\psi^2 = \sigma_\theta^2$). Discuss why this makes sense. Are there any qualitative differences in the dynamics of the two models, or are the differences purely quantitative?

**9.** Assume that the consumer behaves according to the optimal Muth rule, and consider an econometrician who is trying to determine whether consumption follows a random walk. What conclusions would the econometrician reach under two different assumptions about the information available to the econometrician in making consumption forecasts:

- **a)** The econometrician has exactly the same information available to the Muth consumer (basically, just the history of income).
- **b)** The econometrician has much better information: Specifically, assume that the econometrician can perfectly observe the values of the shocks $\xi$ and $\psi$.

Finally, use your conclusions from this analysis to discuss whether, in principle, an information friction of this kind might explain the degree of ‘excess smoothness' in aggregate consumption relative to the benchmark random walk model.

??? answer "Anonymous answer"

    Handwritten solution, scanned.

    ![Handwritten answer, page 1](answers/macro-cq1-1.jpg){ loading=lazy }

    ![Handwritten answer, page 2](answers/macro-cq1-2.jpg){ loading=lazy }

    ![Handwritten answer, page 3](answers/macro-cq1-3.jpg){ loading=lazy }

    ![Handwritten answer, page 4](answers/macro-cq1-4.jpg){ loading=lazy }

    ![Handwritten answer, page 5](answers/macro-cq1-5.jpg){ loading=lazy }

    ![Handwritten answer, page 6](answers/macro-cq1-6.jpg){ loading=lazy }

    ![Handwritten answer, page 7](answers/macro-cq1-7.jpg){ loading=lazy }

    ![Handwritten answer, page 8](answers/macro-cq1-8.jpg){ loading=lazy }

    ![Handwritten answer, page 9](answers/macro-cq1-9.jpg){ loading=lazy }

    ![Handwritten answer, page 10](answers/macro-cq1-10.jpg){ loading=lazy }

### References

Muth, John F. (1960): "Optimal Properties of Exponentially Weighted Forecasts," *Journal of the American Statistical Association*, 55(290), 299–306.

Pischke, Jörn-Steffen (1995): "Individual Income, Incomplete Information, and Aggregate Consumption," *Econometrica*, 63(4), 805–40.

## Part II

Answer all of the questions below.

### II.1) [30] Short Questions

- [4] What is the economic definition of being unemployed? If a group of workers have lost their jobs to automation and still haven't found a new job many months later, will they all count as unemployed?
- [5] Write down the consolidated balance sheet of a closed economy. What do you expect to be the two main categories of assets? What is the main liability?
- [4] Define equity rationing and describe (in about one paragraph) why and how it may happen.
- [5] Assuming that the other conditions are met, does the first welfare theorem apply to an economy in which markets are incomplete but effectively complete? Explain your answer. Provide an example of such a market structure.
- [2] What are the other conditions for the first welfare theorem?
- [7] State the Friedman rule, derive it analytically, and explain the intuition.
- [3] Why does Jerome Powell not follow the Friedman rule?

??? answer "Anonymous answer"

    Handwritten solution, scanned.

    ![Handwritten answer, page 1](answers/macro-cq2-1.jpg){ loading=lazy }

    ![Handwritten answer, page 2](answers/macro-cq2-2.jpg){ loading=lazy }

    ![Handwritten answer, page 3](answers/macro-cq2-3.jpg){ loading=lazy }

### II.2) [30] Efficiency Wages and Worker Monitoring

Consider a Shapiro-Stiglitz economy and assume that a new AI technology called "Big-Bro" greatly raises the efficiency of monitoring workers.

**a)** [6] Describe the setup of Shapiro-Stiglitz analytically and explain how you would capture this technological change in the model.

**b)** [5] Show analytically what will happen to wages and unemployment, and illustrate graphically. Is the new technology desirable for workers?

**c)** [2] What will happen to the average length of unemployment for unemployed workers in the economy?

Although the technology is quite accurate for the majority of workers, it turns out that it generates a considerable amount of type I errors for minority B because of biased data in the training dataset. (Formally, let's denote the probability of being affected by a type I error by $\alpha$.)

**d)** [1] What are type I errors?

**e)** [6] Modify the Shapiro-Stiglitz setup so as to describe the effects of this bias.

**f)** [3] Assuming that it is legal to pay minority B a different wage, how will equilibrium wages and the unemployment rate for the majority and for minority B compare?

**g)** [2] Assuming that wage discrimination is illegal but employers can effectively discriminate in their hiring decisions, how will equilibrium wages and the unemployment rate for the majority and for minority B compare?

**h)** [3] Assuming that any form of discrimination in hiring decisions or wages is illegal, how will equilibrium wages and the unemployment rate for the majority and for minority B compare?

**i)** [2] Discuss which of the three situations might be the most desirable for the majority and for minority B workers.

??? answer "Anonymous answer"

    Handwritten solution, scanned.

    ![Handwritten answer, page 1](answers/macro-cq3-1.jpg){ loading=lazy }

    ![Handwritten answer, page 2](answers/macro-cq3-2.jpg){ loading=lazy }

    ![Handwritten answer, page 3](answers/macro-cq3-3.jpg){ loading=lazy }

    ![Handwritten answer, page 4](answers/macro-cq3-4.jpg){ loading=lazy }

    ![Handwritten answer, page 5](answers/macro-cq3-5.jpg){ loading=lazy }

## Part III

There are debates about the economic costs of high government debt in advanced economies. This problem looks at the impact of government debt on economic growth using a simple model with overlapping generations.

Time is infinite and discrete, $t = 1, 2, \ldots$ There is one homogeneous good that is consumed by overlapping generations of individuals. Each generation is composed of a mass of identical atomistic individuals who live for two periods, young and old. The utility of the representative individual born in period $t$ is given by,

$$U_t = \log(C_t^y) + \log(C_{t+1}^o), \tag{1}$$

where $C_t^y$ is the consumption of the individual when *young* and $C_{t+1}^o$ is the consumption of the individual when *old*.

The budget constraints in period $t$ are

$$\begin{aligned} C_t^y + K_{t+1} + B_{t+1} + T_t &= (A - R)K_t, && (2) \\ C_t^o &= R(K_t + B_t), && (3) \\ B_{t+1} + T_t &= RB_t. && (4) \end{aligned}$$

The first equation is the budget constraint of the young generation of individuals, who use their income $(A - R)K_t$ to consume $C_t^y$, invest $K_{t+1}$ in physical capital and $B_{t+1}$ in government bonds, and to pay a lump-sum tax $T_t$ to the government. The income of the young is equal to total output

$$Y_t = AK_t, \tag{5}$$

minus the capital income paid to the old generation, $RK_t$. (It can be interpreted as labor income but the labor market is not explicitly modeled.)

Equation (3) is the budget constraint of the old individuals, who consume the payoff on the investment made in the previous period. Variable $R = 1 + r$ is the exogenous gross return on the productive investment and by arbitrage it is also the gross interest rate on government debt. Equation (4) is the budget constraint of the government.

Take the budget constraints (2), (3) and (4) as given (do not attempt to prove them). Variables $A$ and $R$ are exogenous parameters of the model satisfying $A > R$.

### Question 1

Which assumption of this model leads to "endogenous growth"? [A brief answer is expected, do not attempt to prove anything mathematically.]

??? answer "Anonymous answer"

    Handwritten solution, scanned.

    ![Handwritten answer, page 1](answers/macro-cq4-1.jpg){ loading=lazy }

### Question 2

Using the budget constraints show that consumption plus investment is equal to output,

$$C_t + K_{t+1} = Y_t,$$

where $C_t = C_t^y + C_t^o$ is aggregate consumption. Compare this equation with the GDP identity in national accounting.

??? answer "Anonymous answer"

    Handwritten solution, scanned.

    ![Handwritten answer, page 1](answers/macro-cq5-1.jpg){ loading=lazy }

### Question 3

Derive the condition for the optimal intertemporal substitution of consumption when young and old, $C_t^y$ and $C_{t+1}^o$. Then show that the young's saving is equal to one half of their income net of tax

$$K_{t+1} + B_{t+1} = \frac{(A - R)K_t - T_t}{2}.$$

??? answer "Anonymous answer"

    Handwritten solution, scanned.

    ![Handwritten answer, page 1](answers/macro-cq6-1.jpg){ loading=lazy }

    ![Handwritten answer, page 2](answers/macro-cq6-2.jpg){ loading=lazy }

### Question 4

This question assumes that the government sets taxes so as to keep the ratio of government debt to capital constant,

$$\forall t, \quad \frac{B_t}{K_t} = b,$$

where $b$ is exogenous. Then show that the economy is in a steady-growth equilibrium in which the gross rate in GDP growth, $G_t = Y_t/Y_{t-1}$, is constant and given by

$$G = \frac{A - R(1 + b)}{2 + b}.$$

Give the economic intuition for why growth decreases with the ratio of government debt to capital, $b$.

??? answer "Anonymous answer"

    Handwritten solution, scanned.

    ![Handwritten answer, page 1](answers/macro-cq7-1.jpg){ loading=lazy }

### Question 5

Show that the dynamics of capital are related to the stock of government debt through the following equation,

$$K_{t+1} = \frac{A - R}{2}K_t - \frac{RB_t + B_{t+1}}{2}.$$

Does a debt-financed fiscal stimulus increase output? [You will model a debt-financed fiscal stimulus in $t = 1$ as a decrease in $T_1$ financed by an equivalent increase in $B_2$. You will assume that whether the stimulus occurs or not, the debt-to-capital ratio stays constant from $t = 2$ onwards, i.e., $\forall t > 2$, $B_t/K_t = B_2/K_2$. You should pay attention to which variables are predetermined as part of the initial conditions in $t = 1$. You will characterize the impact of the fiscal stimulus on the output path $Y_1, Y_2, \ldots$]

??? answer "Anonymous answer"

    Handwritten solution, scanned.

    ![Handwritten answer, page 1](answers/macro-cq8-1.jpg){ loading=lazy }

### Question 6

What realistic changes in the assumptions of the model would it take to change your answer to the previous question? [This question is meant to evaluate your broader knowledge of the theoretical arguments for or against fiscal stimulus. You are encouraged to think about the features that make this model Keynesian or not. There is no need to write equations to answer this question.]

??? answer "Anonymous answer"

    Handwritten solution, scanned.

    ![Handwritten answer, page 1](answers/macro-cq9-1.jpg){ loading=lazy }

### Question 7

What is Ricardian equivalence in fiscal policy? Does this model exhibit Ricardian equivalence? What feature(s) of the model explain your answer?

??? answer "Anonymous answer"

    Handwritten solution, scanned.

    ![Handwritten answer, page 1](answers/macro-cq10-1.jpg){ loading=lazy }

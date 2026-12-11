---
comments: true
---

# 2023 Macro

JHU Macroeconomics Comprehensive Exam, July 11, 2023.

- You have three hours for this exam.
- It has two parts with equal weight.
- It is wise to skim the entire exam before you begin answering any question.
- Think before you write.

You MUST attempt both parts. Each part has harder and easier components, and completely skipping any part will be disastrous for your score (because you will forego the chance to answer the easy components). Partial answers and progress illustrating clear thinking will gain you substantial credit even if you cannot provide a full and complete answer.

## Part I: Buffer Stock Saving and Balance Sheets

![Consumption loss in 2010 against the rise in household debt-to-income, 2002–06, by country](macro-fig-debt.png)

*Source: IMF World Economic Outlook 2012, Chapter 3.*

International Monetary Fund (2012), Mian, Rao, and Sufi (2011), and Dynan (2012) have pointed out, respectively for countries, states within the U.S., and for individual households, that those who ran up bigger debts in the period leading up to the Great Recession experienced bigger consumption drops when the Recession hit. (The figure above shows some of the IMF's evidence.) This question asks you to interpret this pattern using a modified version of the tractable buffer stock model of saving, `TractableBufferStock`.

### Question 1

In the modified model, rather than having their income go to zero when they become unemployed (call the period in which they become unemployed period 0), jobless persons will instead (forever) receive an unemployment benefit proportional to the labor income $\ell_0 \mathsf{W}_0$ they would have earned if they had remained employed in period 0. Assume that these benefits are financed by some new source of revenues that does not affect the employed consumer's budget constraint (maybe Mexico will pay for it ...).

**(a)** Call the beNefit $N_0 = \eta \ell_0 \mathsf{W}_0$, where $0 < \eta < 1$ means that the consumer's unemployment/retirement benefit is positive but less than the income they earned when employed. If in any period $t$ the consumer ends the period 'in debt' $A_t < 0$, assume that a lender who does not receive interest payments of at least $-\mathsf{r} A_t$ in period $t + 1$ can seize any amount of the consumer's income less than or equal to jobless benefits $N_{t+1}$ (whether the consumer is employed or unemployed). Explain why even an infinitely risk-averse private lender would, in period $-1$, have been willing to lend a consumer who was employed in period $-1$ any amount less than $\underline{H}_{-1} \equiv N_0/\mathsf{r}$.

**(b)** Explain the role of the 'return impatience' condition $(\mathsf{R}\beta)^{1/\rho}/\mathsf{R} < 1$ in guaranteeing that the solution to the unemployed consumer's problem makes sense, in that a consumer who has ended employment with

$$A_{-1} > -\underline{H}_{-1} \equiv -N_0/\mathsf{r} \tag{1}$$

will have strictly positive consumption throughout their unemployed life.

**(c)** Explain why the existence of this unemployment insurance system is equivalent (in its implications for the path of consumption) to a system in which newly unemployed consumers receive a lump sum payment of $N_0(\mathsf{R}/\mathsf{r})$ upon entering their first period of unemployment.

**(d)** Call the equivalent lump sum $\varsigma \ell \mathsf{W}$, and suppose that for an employed consumer, labor income grows by factor $\Gamma$ from year to year. Defining lower-case variables as the upper-case versions divided by $\ell \mathsf{W}$, explain why $\underline{h}_{-1} = \varsigma = \eta\Gamma/\mathsf{r}$.

**(e)** Explain why the effect of the introduction of such a system is simply to shift the consumption function in the phase diagram to the left by the amount $\underline{h} = \eta/\mathsf{r}$. Draw an example of such a leftward shift that is large enough so that the target ratio of bank balances $b$ is negative (so that in steady state the consumer will be in debt).

**(f)** Explain why an expansion of unemployment benefits corresponds to a relaxation of a 'natural borrowing constraint.'

### Question 2

Using the model, for each of the experiments below, show how the phase diagram changes, and show the path of the personal saving rate of debtors leading up to, during, and after the experiment.

Experiments:

**(a)** Suddenly and without warning, consumers become more optimistic about the probability of becoming unemployed: they believe there has been a permanent improvement in the functioning of the labor market so that the probability of unemployment $\mho$ will be lower forever. This period of optimism lasts for six years, and then suddenly reverses itself (unemployment expectations revert to their previous value).

**(b)** Suddenly and without warning, consumers become more optimistic about future income growth: they believe there has been a permanent improvement in $\Gamma$. This period of optimism lasts for six years, and then suddenly reverses itself (growth expectations revert to their previous value).

**(c)** Suddenly and without warning, the government announces a permanent increase in the generosity of the unemployment insurance system (specifically: $\eta$ goes from $\underline{\eta}$ before period $t$ to $\bar{\eta} > \underline{\eta}$ in period $t$). Everyone believes this change is permanent. For six years, the change in the program persists. Then, without warning, the government reduces the generosity of the unemployment system back to its original level ($\eta$ goes back down to $\underline{\eta}$).

### References

- Dynan, Karen E. (2012): "Is Household Debt Overhang Holding Back Consumption?," *Brookings Papers on Economic Activity*.
- International Monetary Fund (2012): *World Economic Outlook*, 2012, chap. 3. International Monetary Fund.
- Mian, Atif, Kamalesh Rao, and Amir Sufi (2011): "Household Balance Sheets, Consumption, and the Economic Slump," Manuscript, University of California at Berkeley.

## Part II

Part A is composed of short questions that test your knowledge of the material taught in class. Part B is a self-contained exercise. The two parts are independent.

### A. Questions (40 pts)

This part is composed of 4 questions that are independent from each other.

#### 1. Frisch elasticity (8 pts)

Consider the following preferences

$$u(C) - \frac{L^{1+\psi}}{1+\psi}.$$

**(a)** What is the Frisch elasticity of labor supply? (Define it verbally and derive an expression for this elasticity in terms of the preference parameters.)

**(b)** Suppose that an economist regresses the monthly change in worked hours on the monthly change in the real wage in the data. Do you think that the coefficient in that regression measures the Frisch elasticity? (Explain your answer.)

#### 2. Cost of inflation (8 pts)

You are asked to compare the implications of two types of nominal price stickiness in New-Keynesian models: a) staggered price setting à la Calvo and b) menu costs. Which type of nominal stickiness implies larger welfare costs of inflation? Explain why. Which type of stickiness seems more realistic to you?

#### 3. Commitment vs. discretion in monetary policy (12 pts)

Consider the New-Keynesian Phillips Curve,

$$\pi_t = \beta E_t \pi_{t+1} + \kappa x_t + \epsilon_t,$$

where $x_t$ is the output gap and $\epsilon_t$ is a cost-push shock. Assume that the central bank minimizes a welfare loss function $L_t$ that is recursively defined by

$$L_t = \pi_t^2 + \omega x_t^2 + \beta E_t L_{t+1},$$

where $\omega$ is a positive parameter. The central bank directly sets the inflation rate $\pi_t$.

**(a)** Consider the equilibrium under discretion (i.e. in which the central bank cannot commit to future inflation). Show that if there is no cost-push shock (i.e., $\epsilon_t = 0$ for all $t \ge 0$) there is a discretionary equilibrium with $\pi_t = x_t = 0$ for all $t \ge 0$.

**(b)** Assume that there is a positive cost-push shock in period 0 and in that period only ($\epsilon_0 > 0$ and $\epsilon_t = 0$ for $t \ge 1$). Derive the path for inflation in the discretionary equilibrium. What is the sign of the output gap in period 0?

**(c)** Under the same assumption as in (b) for the cost-push shock, explain how the central bank can reduce the welfare loss by committing to future inflation. (Give a heuristic explanation; you are not expected to derive the optimal inflation path under commitment.)

#### 4. Macroeconomic implications of deleveraging (12 pts)

Consider a two-period economy populated by a mass 1 of heterogeneous agents indexed by $i \in [0, 1]$. The utility of agent $i$ is

$$u(c_1(i)) + c_2(i),$$

where $u(\cdot)$ is increasing and concave. Utility is maximized under the budget constraints

$$c_1(i) + \frac{b_1(i)}{R} = y_1 + b_0(i), \qquad c_2(i) = y_2 + b_1(i),$$

where $b_t(i)$ is agent $i$'s investment in bonds in period $t$, $R$ is the (endogenous) gross interest rate between 1 and 2, and $y_1$ and $y_2$ are the (exogenous) endowments. Variable $b_0(i)$ is a legacy asset inherited from the past. Bond market clearing implies $\int b_t(i)\,di = 0$ for $t = 0, 1$. We assume that one half of the population inherits a debt $d$ that is held by the rest of the population: $b_0(i) = -d$ for $i \in [0, 1/2]$ and $b_0(i) = d$ for $i \in (1/2, 1]$.

**(a)** Assume that there is no friction in the credit market. Show that the interest rate that clears the bond market in $t = 1$ satisfies $R = u'(y_1)$.

**(b)** Assume that the indebted agents $i \in [0, 1/2]$ cannot borrow between periods 1 and 2, i.e., $b_1(i) = 0$ for $i \in [0, 1/2]$. Then show that $R$ satisfies $u'(y_1 + d) = R$. Explain intuitively why $R$ is lower than in question (a).

**(c)** Use the model to discuss the macroeconomic problems that may arise when a credit boom turns into a bust.

### B. Sectoral shocks, downward nominal wage stickiness and inflation (40 pts)

The Covid crisis was associated with sharp fluctuations in the demand for goods and services as shown in Figure 1. Whereas the beginning of the crisis saw a fall in the consumption of both goods and services, the goods sector then recovered much more strongly than the services sector. This reallocation was persistent although since 2022 the share of the goods sector seems to be falling back toward its pre-crisis level. As you know CPI inflation markedly increased since the Covid pandemic. The lower panel of Figure 1 shows that inflation was very different in the goods sector and the services sector. This exercise presents a model that is useful to study the relationship between sectoral demand shifts and inflation.

Consider an economy in infinite discrete time $t = 0, 1, 2, \ldots$. The preferences of consumers over goods and services are captured by the Cobb-Douglas index

$$C_t = \left(\frac{G_t}{\alpha_t}\right)^{\alpha_t} \left(\frac{S_t}{1 - \alpha_t}\right)^{1 - \alpha_t},$$

where $G_t$ is the consumption of goods and $S_t$ is the consumption of services. The exponent in the Cobb-Douglas function varies with time so as to capture fluctuations in the demand for goods vs. services. To simplify the algebra we assume

$$\alpha_t = \frac{1}{2} + \delta_t,$$

where $\delta_t$ is small and equal to zero on average. You can assume that $\delta_t$ is first-order in the following.

Goods and services are produced with labor. There is no labor mobility between the two sectors (a plausible assumption in the short run). Labor supply is constant and inelastic in both sectors. Production is linear and transforms one unit of labor into one unit of goods or services. Thus, under full employment the supply of goods and services are exogenous, and denoted by $\bar{G}$ and $\bar{S}$. For simplicity we assume

$$\bar{G} = \bar{S}.$$

Perfect competition ensures that the nominal price is equal to the nominal wage. We assume that the nominal wage is rigid downwards, which implies

$$P_t^G \ge P_{t-1}^G, \qquad P_t^S \ge P_{t-1}^S,$$

for all $t$, where $P_t^G$ and $P_t^S$ are the nominal prices of goods and services respectively.

Each sector can be in a classical regime with full employment or a Keynesian regime with less than full employment. A sector is in the Keynesian regime when the demand for that sector's output is low but the price does not adjust downward to equate demand and supply. In the Keynesian regime sectoral output is lower than the full employment level, $Y < \bar{Y}$ where $Y = G, S$.

The true consumption price index is given by $P_t^C = \left(P_t^G\right)^{\alpha_t}\left(P_t^S\right)^{1-\alpha_t}$. However the national statistical agency computes inflation using an index that smoothes away the fluctuations in sectoral demand,

$$\bar{P}_t^C = \sqrt{P_t^G P_t^S}.$$

The inflation rate is computed using the smoothed index,

$$1 + \pi_t = \bar{P}_t^C / \bar{P}_{t-1}^C.$$

**1. (8 pts)** Show that under full employment the ratio of the price of goods to the price of services is given by

$$\frac{P_t^G}{P_t^S} = \omega_t, \qquad \text{where} \quad \omega_t = \frac{\alpha_t}{1 - \alpha_t} \approx 1 + 4\delta_t.$$

Give the economic intuition behind this relationship.

**2. (12 pts)** Using $P_t^G/P_t^S = \omega_t$ and $P_t^Y \ge P_{t-1}^Y$ for $Y = G, S$, show that under full employment the inflation rate must satisfy the two inequalities

$$1 + \pi_t \ge \sqrt{\frac{\omega_t}{\omega_{t-1}}}, \qquad 1 + \pi_t \ge \sqrt{\frac{\omega_{t-1}}{\omega_t}}.$$

Taking the first-order approximation show that this implies

$$\pi_t \ge 2|\delta_t - \delta_{t-1}|.$$

Explain intuitively why the minimum rate of inflation consistent with full employment is increasing with the absolute value of the change in the demand for goods relative to services.

**3. (12 pts)** Assume that starting from a steady state with $\delta_t = 0$ for $t < 0$, there is an unexpected positive shock in the demand for goods relative to services

$$\delta_t = \delta_0 \rho^t$$

for $t \ge 0$ with $\rho \in (0, 1)$. Show that to be consistent with full employment the inflation rate must satisfy

$$\pi_0 \ge 2\delta_0, \qquad \pi_t \ge 2\delta_0(1 - \rho)\rho^{t-1}, \quad t \ge 1.$$

These equations imply that if the shock is persistent ($\rho$ is close to 1), CPI inflation increases much more in period 0 than in the following periods but that inflation is quite persistent in the following periods. [Take this statement as true; there is no need to prove it.] Explain these dynamics by considering separately the inflation in the price of goods and the inflation in the price of services.

**4. (8 pts)** Give a narrative of the recent U.S. experience with inflation based on the model and the evidence shown in the figure. Was the increase in inflation a policy mistake from the perspective of this model?

![Figure 1: Spending and inflation in goods and services sectors in the U.S.](macro-fig-1.png)

*Figure 1: Spending and inflation in goods and services sectors in the U.S. (Source: BEA and Fred.)*

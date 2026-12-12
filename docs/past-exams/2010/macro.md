---
comments: true
---

# 2010 Macro

Macroeconomics Comprehensive Exam, June 2010.

This exam consists of three parts (I, II, and III) with equal weights.

## Part I

Consider the following representative agent model of the economy. The representative agent chooses time paths of consumption and capital accumulation to maximize

$$V = \int_0^\infty U\left(C_t, G_t^C\right) e^{-\delta t}\, dt$$

subject to

$$
\begin{aligned}
&\dot{K}_t = I_t - \mu K_t, \qquad K_0 = \hat{K}_0 \\
&Y_t = F\left(K_t, G_t^I\right) \\
&Y_t = C_t + I_t + G_t \\
&G_t = T_t \\
&G_t = G_t^C + G_t^I \\
&G_t^C = \bar{G}^C, \qquad G_t^I = \bar{G}^I, \qquad T_t = \bar{T}
\end{aligned}
$$

where $C_t$ is private consumption, $K_t$ is capital, $Y_t$ is output, $I_t$ is gross private investment expenditures, $G_t$ is total government expenditures, $G_t^C$ is government consumption expenditures, $G_t^I$ is government infrastructure expenditures, $T_t$ is lump-sum taxes, $\mu$ is the depreciation rate on capital, and $\delta$ is the discount rate. A dot above a variable denotes differentiation with respect to time. Government spending and lump-sum taxes are taken as exogenous by the representative agent and are set by the government.

Observe that the model distinguishes between two types of government expenditure. One type, $G_t^C$, is referred to as government consumption expenditures. It provides direct utility to households and includes such things as national defense, national parks, and certain social programs. The other type, $G_t^I$, is referred to as government infrastructure expenditures. It raises the productive capacity of firms and includes such things as roads, bridges, education, and job training.

The utility function is assumed to satisfy the following properties: $U_C, U_{G^C} > 0$, and $U_{CC}, U_{G^C G^C} < 0$, so that both private and public consumption have positive and diminishing marginal utility.

The production function is assumed to satisfy the following properties: $F_K, F_{G^I} > 0$, $F_{KK}, F_{G^I G^I} < 0$, and $F_{KG} > 0$, so that each factor has positive and diminishing marginal products and capital and government expenditures are complements in production. The labor force is assumed fixed and normalized to unity. For simplicity, assume no technological progress.

Finally, the government is assumed to follow a balanced budget policy so that the government's expenditures in total are financed entirely by lump-sum taxes.

**1.** Use optimal control theory to derive the first-order conditions to this optimization problem for the representative agent. Provide a clear interpretation of the first-order conditions.

**2.** Reduce the first-order conditions to a system of two differential equations in $C_t$ and $K_t$. Analyze the dynamics of $C_t$ and $K_t$. In particular, determine the conditions under which the system of differential equations displays saddle-point stability. Draw a phase diagram to illustrate the dynamics of the model. Explain carefully how the economy gets on the stable path.

**3.** Suppose first that the government decides that the country needs a permanent increase in public consumption expenditures. This requires the government to suddenly raise government spending from $G_t^C = \bar{G}^C$ to a higher permanent level, $G_t^C = \bar{\bar{G}}^C$. The government finances the increase in spending by an increase in lump-sum taxes, so as to keep the government's budget in balance.

- **(a)** Calculate first the effects of the higher government consumption expenditures on the steady state values of private consumption and capital. Do the steady state values of private consumption and capital rise or fall? Make whatever calculations are needed, and explain carefully the effects in economic terms.
- **(b)** Next, beginning from a steady state, undertake a dynamic analysis of the effects of the increase in government consumption spending. In particular, trace out the dynamic adjustment of private consumption and capital. Make whatever calculations are needed, illustrate your answer graphically with a phase diagram, and explain carefully the effects in economic terms.

**4.** Suppose next that the government decides that the country needs a permanent increase in infrastructure expenditures to improve the productivity of the economy. This requires the government to suddenly raise government infrastructure spending from $G_t^I = \bar{G}^I$ to a higher permanent level, $G_t^I = \bar{\bar{G}}^I$. Again, assume the government finances the increase in spending by an increase in lump-sum taxes, so that the government's budget is kept in balance.

- **(a)** Calculate first the effects of the higher government infrastructure expenditures on the steady state values of private consumption and capital. Do the long-run values of consumption and capital rise or fall? Make whatever calculations are needed, and explain carefully the effects in economic terms.
- **(b)** Next, beginning from a steady state, undertake a dynamic analysis of the effects of the increase in government spending. In particular, trace out the dynamic adjustment of private consumption and capital. Make whatever calculations are needed, illustrate your answer graphically with a phase diagram, and explain carefully the effects in economic terms. Hint: To simplify the analysis, you may assume that $F_{G^I} = 1$.

**5.** Finally, undertake an analysis of the impact of each type of the government spending increase on steady state welfare. Will steady state welfare rise or fall with each type of government expenditure increase? Make whatever calculations are needed, and explain carefully the effects in economic terms.

??? answer "Jeongwon (John) Son's answer"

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

## Part II

The following question explores a one-period, general equilibrium problem intended to shed light on the financial crisis. In particular, this model is designed to explain the fact that we observed low employment and high risk premia on risky assets during the crisis.

There are two sets of consumers: workers ($w$) and financiers ($f$).

Production is undertaken by firms using only labor input from workers and with output, $y$, given by the production function:

$$y = A\ell$$

where $\ell$ is labor employed and $A$ is a random variable with 2 possible outcomes:

$$
A = \begin{cases} 1 & \text{with probability } \pi_g \\ \theta & \text{with probability } 1 - \pi_g \end{cases}
$$

and $\theta < 1$.

We call $A = 1$ the 'good' productivity state, which occurs with probability $\pi_g$. The bad productivity state will be labelled $x$ and occurs with probability $\pi_x = 1 - \pi_g$. The productivity shock is the only stochastic element in the model.

All decisions take place at time zero, before the shock is realized, then at time 1 the shock is realized, and production and consumption happen.

Firms buy the amount $\ell$ of labor at time zero. The labor is paid the wage rate $p^\ell$, and labor is paid (in advance) at time zero. Firms also sell all output at time zero. In particular, firms sell risky claims to shares of output. One share gives the holder claim to 1 unit of output in the good state and $\theta$ units in the bad state. The price of shares is $p^s$; the aggregate quantity of shares sold is $s$.

Collectively, then, the firms sell $s$ shares for the total amount $p^s s$ and hire $\ell$ units of labor for the total wage bill $p^\ell \ell$. The firm chooses $s$ and $\ell$ to maximize profits.

**1. PROBLEM:** Give an argument that an equilibrium with positive, finite labor requires that $p^s = p^\ell$.

**2.** Workers. There is a continuum of identical workers of aggregate measure 1. Workers are endowed with 1 unit of time they can commit to work or leisure. Expected utility of the representative agent is given by,

$$E u\left(c^w + \phi(1 - \ell)\right), \qquad u' > 0,\ u'' < 0,\ \phi' > 0,\ \phi'' < 0$$

where $E$ is the expectations operator, $c^w$ is consumption of the representative worker, and $\ell$ is labor supplied by the representative worker.

**PROBLEM:** Explain the link between leisure $(1 - \ell)$ and consumption in this utility function. All else equal, what does a rise in labor supplied do to the marginal utility of consumption?

**3.** Workers, continued. Workers are paid their wages at time zero and can use the wages to purchase shares from the firm. They can also purchase a riskless real bond from the financiers. The bond pays 1 unit of consumption after production is realized. The price of the bond is $p^b$ and the quantity purchased by the workers is $b^w$.

Thus, the worker faces the time 0 budget constraint:

$$p^s s^w + p^b b^w = p^\ell \ell$$

where $s^w$ is shares purchased by the worker.

The worker also enters time zero owing $d$ units of consumption to the financier at time one (once production is realized). Thus, the proceeds from share and bond holdings must cover both consumption and debt repayment.

**PROBLEM:** Give expressions for consumption of the worker in the good and bad states, $c_g^w$ and $c_x^w$, in terms of $s^w$, $b^w$, and $d$.

**4. PROBLEM:** State the constrained optimization problem the worker faces, with the choice variables $s^w$, $b^w$, and $\ell$.

**5.** Throughout we assume $\phi'(0) = \infty$ and $\phi'(1) < E[A]$.

**PROBLEM:** How do these help to guarantee an interior solution?

**6. PROBLEM:** Derive the first order conditions for $s^w$ and $b^w$ from the problem just stated, give an expression for $p_b/p_s$ in terms of marginal utilities.

Note: $p_b/p_s$ can be seen as the price premium you pay for bonds over stocks in order to avoid the risk of owning shares. We will focus a good deal of attention on this risk premium.

**7. PROBLEM:** Show that the worker's first order conditions also imply that

$$\frac{p^b}{p^s} = \frac{1}{\phi'(1 - \ell)} \tag{1}$$

**8.** Equation (1) implies an equilibrium relation between the level of labor and the risk premium.

**PROBLEM:** When labor rises, all else equal, the risk premium rises or falls? Explain the intuition for this result in this model.

**9.** Financiers. The financiers are risk neutral and sell the riskless bonds to the households; the financiers use the proceeds to buy shares.

The time zero budget constraint of the financier is

$$p^s s^f + p^b b^f = 0$$

Variables with an $f$ superscript are values for the financier so $s^f$ and $b^f$ are financier holdings of shares and bonds, respectively. (Note: since the financier sells bonds, $b^f$ will be negative.)

After production occurs, the financiers receive the $d$ units of consumption owed by the consumers. The financiers also receive the net proceeds from their shares and bonds. Thus, financier consumption in the good and bad states is,

$$
\begin{aligned}
c_g^f &= s^f + b^f + d \\
c_x^f &= \theta s^f + b^f + d
\end{aligned}
$$

Being risk neutral, the financier maximizes the expected value of consumption subject to the solvency constraint that consumption is nonnegative in both states. This question explores three cases determined by the level of the risk premium.

Case 1. $p^b/p^s > 1/E[A]$.

**PROBLEM:** Show that if $p^b/p^s > 1/E[A]$, and if we ignore the positivity constraint on consumption, then financier would prefer to sell arbitrarily many bonds. Show that, given the positivity constraint, the financier drives bad state consumption, $c_x^f$, to zero. In this case, use the equations above to give an expression for financier consumption in the good state in terms of $d$ and $p^b/p^s$.

Case 2. $p^b/p^s = 1/E[A]$.

**PROBLEM:** Show that if $p^b/p^s = 1/E[A]$, the financier is indifferent among and holdings of bonds and shares that satisfy her budget constraint. In this case show, using (1), that equilibrium labor supplied by the worker is independent of the initial debt of the workers, $d$.

(Note: Case 3, when $p^b/p^s < 1/E[A]$, is inconsistent with equilibrium.)

**10.** Adding up. Optimizing equilibrium will satisfy the adding up constraints as follows:

$$
\begin{aligned}
b^f + b^w &= 0 \\
s^f + s^w &= s \\
c_g^f + c_g^w &= y_g \equiv \ell \\
c_x^f + c_x^w &= y_x \equiv \theta\ell
\end{aligned}
$$

The first two lines equate asset sales with purchase and the second two state that total consumption equals production in both states.

**PROBLEM:** Suppose we are in case 1, where $p^b/p^s > 1/E[A]$ and $c_x^f = 0$. Give expressions for the consumption of workers in the good and bad states in terms of the single choice variable $\ell$ and exogenous (fixed) parameters and functions.

**11.** Comparative statics on the initial debt of workers, $d$.

**PROBLEM:** Raising the initial debt of workers, $d$, all else equal, must do what to the equilibrium expected utility of workers? (You should be able to give powerful argument here without deriving anything.)

**12.** Comparative statics, cont. It is possible to show in this model that for $d \in [0, \bar{d})$, $\bar{d} > 0$, the equilibrium is characterized by case 1 and that equilibrium labor viewed as a function of initial debt, $d$, rises monotonically with $d$ for $d \in [0, \bar{d})$. This is a bit messy to prove.

**PROBLEM:** Discuss how you could prove this or give an intuition for why labor would be increasing in initial debt. You can get full points for a good explanation. Hint: consider putting the expressions for worker consumption in terms of labor, derived above, in (1).

**13.** The crisis, finally. We have been viewing $d$ as the debt of the workers, but $d$ is also the initial wealth of the financiers. Thus, using the results from above we can say that low initial wealth of financiers is associated with low labor, low output, and (from above) low labor implies a comparatively high risk premium.

Thus, this model might be used to explain why low wealth of Wall Street could be associated with high unemployment and high risk premia.

**PROBLEM:** Discuss whether this is a reasonable account of the crisis, especially in light of what raising initial wealth of financiers does to worker utility in the model. Feel free to discuss empirical plausibility of other aspects of the model including the worker utility function.

Note: this problem is derived from Beaudry and Lahiri, 'Risk Allocation, Debt Fueled Expansion and Financial Crisis,' 2009.

??? answer "Jeongwon (John) Son's answer"

    Handwritten solution, scanned.

    ![Handwritten answer, page 1](answers/macro-cq2-1.jpg){ loading=lazy }

    ![Handwritten answer, page 2](answers/macro-cq2-2.jpg){ loading=lazy }

    ![Handwritten answer, page 3](answers/macro-cq2-3.jpg){ loading=lazy }

    ![Handwritten answer, page 4](answers/macro-cq2-4.jpg){ loading=lazy }

    ![Handwritten answer, page 5](answers/macro-cq2-5.jpg){ loading=lazy }

    ![Handwritten answer, page 6](answers/macro-cq2-6.jpg){ loading=lazy }

    ![Handwritten answer, page 7](answers/macro-cq2-7.jpg){ loading=lazy }

    ![Handwritten answer, page 8](answers/macro-cq2-8.jpg){ loading=lazy }

## Part III

Consider the textbook ISLM model for a closed economy:

$$
\begin{aligned}
&Y = C + I + G \\
&C = C(Y - T), && 0 < C' < 1 \\
&I = I(r), && I' < 0 \\
&(M/P)^d = L(i, Y), && L_1 < 0,\ L_2 > 0 \\
&(M/P)^d = M/P \\
&r = i - \pi^e
\end{aligned}
$$

$G$, $T$, $M$, $P$, and $\pi^e$ are exogenous,

where $Y$ is output, $C$ is consumption, $I$ is investment, $G$ is government purchases, $T$ is lump-sum taxes, $M$ is the money stock, $P$ is the price level, $i$ is the nominal interest rate, $r$ is the real interest rate, $\pi^e$ is expected inflation, and $(M/P)^d$ is the demand for real balances. The symbol $'$ denotes a derivative, and subscripts denote partial derivatives.

**1.** Write the IS and LM equations for this model and show the IS and LM curves in a graph.

**2.** In the ISLM model, it is possible that an increase in the money supply has little or no effect on output.

- **(a)** Under what assumptions about the $C(\bullet)$, $I(\bullet)$ and $L(\bullet)$ functions does an increase in $M$ have little or no effect on $Y$? Explain.
- **(b)** Under what economic conditions does an increase in $M$ have little or no effect on $Y$ for any reasonable $C(\bullet)$, $I(\bullet)$, and $L(\bullet)$ functions? Explain.

**3.** Suppose that $\pi^e$ rises. Does output rise or fall? Answer this question in both of the following ways:

- **(a)** Prove your answer by using the entire model to compute $dY/d\pi^e$ and showing that its sign is positive, negative, or ambiguous.
- **(b)** Show how the IS and/or LM curves shift when $\pi^e$ rises. Prove mathematically that the IS and/or LM curves shift in the way you show.

**4.** Consider two possible policies for the central bank: (I) It fixes the money stock at a level $M^*$; (II) It fixes the nominal interest rate at a level $i^*$. In case (II), when a shock occurs, the central bank adjusts $M$ as needed to keep $i = i^*$.

- **(a)** If $\pi^e$ rises, is the effect on $Y$ larger in absolute value under policy (I) or under policy (II)? Prove your answer mathematically <u>and</u> explain by showing how the IS and/or LM curves shift in the two cases. (You do not need to prove that the curves shift in the way you show.)
- **(b)** If $G$ rises, is the effect on $Y$ larger in absolute value under policy (I) or under policy (II)? Prove your answer mathematically <u>and</u> explain by showing how the IS and/or LM curves shift in the two cases.

**5.** Now consider a third policy for the central bank: it sets the interest rate according to

$$\text{(III)} \qquad i = g(Y), \qquad g' > 0.$$

Under this assumption, the central bank adjusts the money supply to hit an interest rate target. However, the target is a function of $Y$ rather than a constant.

- **(a)** Is this assumption realistic? Explain. Why might a central bank behave this way or not behave this way?
- **(b)** Compare policy (III) to policy (I) in question 4 (a fixed money supply). Under which policy does an increase in $G$ have a larger effect on $Y$? Show your answer <u>using graphs</u>. (A mathematical proof is neither necessary nor sufficient for a correct answer.)
- **(c)** Compare policy (III) to policy (II) in question 4 (a fixed interest rate target). Under which policy does an increase in $G$ have a larger effect on $Y$? Show your answer <u>using graphs</u>.

**6.** Now modify the basic ISLM model by changing the money demand function. It becomes

$$(M/P)^d = L(i, C), \qquad L_1 < 0,\ L_2 > 0.$$

Otherwise the model is the same as usual. Assume that the central bank holds $M$ fixed.

- **(a)** Is this money demand function more or less realistic than the standard one? Explain.
- **(b)** In this version of the model, suppose that $G$ rises. Is the effect on $Y$ positive, negative, or ambiguous? <u>Either</u> prove your answer mathematically <u>or</u> explain by showing how the IS and/or LM curves shift (you do not need to do both).
- **(c)** In this version of the model, suppose that $T$ rises. Is the effect on $Y$ positive, negative, or ambiguous? <u>Either</u> prove your answer mathematically or explain by showing how the IS and/or LM curves shift.

??? answer "Jeongwon (John) Son's answer"

    Handwritten solution, scanned.

    ![Handwritten answer, page 1](answers/macro-cq3-1.jpg){ loading=lazy }

    ![Handwritten answer, page 2](answers/macro-cq3-2.jpg){ loading=lazy }

    ![Handwritten answer, page 3](answers/macro-cq3-3.jpg){ loading=lazy }

    ![Handwritten answer, page 4](answers/macro-cq3-4.jpg){ loading=lazy }

    ![Handwritten answer, page 5](answers/macro-cq3-5.jpg){ loading=lazy }

    ![Handwritten answer, page 6](answers/macro-cq3-6.jpg){ loading=lazy }

    ![Handwritten answer, page 7](answers/macro-cq3-7.jpg){ loading=lazy }

    ![Handwritten answer, page 8](answers/macro-cq3-8.jpg){ loading=lazy }

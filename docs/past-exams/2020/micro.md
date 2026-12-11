---
comments: true
---

# 2020 Micro

Johns Hopkins University, Department of Economics. Microeconomics Comprehensive Examination, August 24, 2020.

- You have 240 minutes for the exam.
- This is an open-book, open-note exam. You are free to consult books, notes and webpages, but you cannot talk to any person during the exam.
- Please answer all questions. The amount of time you need to answer each question is given in parentheses. Each question is weighted by the amount of time you need to answer it.
- Please start each question on a new page.
- Please make sure to define your terms precisely, including any notation that you introduce.

## Part A

### Question 1 (60 minutes)

In a paper read to the Econometric Society in 1956, W. M. Gorman wrote:

> "The neoclassical economists assumed that a definite, numerical utility function is built into each of us, and that we act in such a manner as to maximize its value. For some purposes they used the contour map of this function, rather than the function itself, but not for all. [However] all we need to predict a consumer's choice is his preference ordering; an actual utility function which gives in addition a measure of the margin of preference of one alternative over another is not needed. Even if it exists, all the information required is given in the indifference map."

**(a)** In the context of two perfectly divisible commodities, explain what is an indifference map and the principal parameter or parameters associated with it. Explain how an indifference map arises from a function. This is to ask what Gorman means by the expression "contour of the function." Also explain how it can arise from a binary relation, what Gorman refers to as a "preference ordering."

**(b)** Can an indifference curve be thick? Can two indifference curves cross? Can they touch? Can they all cover the entire commodity space? In each case name the assumption on the binary relation and on the function that is responsible. Distinguish between an asymmetric and an antisymmetric binary relation and indicate how this difference is manifested in its indifference map.

**(c)** Now consider the two commodities to be bread and wine, and the consumer to be an "alcoholic" in the specific sense that he always prefers more alcohol to less, but with a given amount of alcohol, prefers more bread to less. Depict the "indifference map" in the Cartesian plane. Gorman asserts that in this case, "There are no indifference curves." Explain the basis for his claim. In particular, with the amount of bread measured on the x-axis, explain why horizontal lines do not constitute an indifference map. Do they have any properties of an indifference map? If so, list them.

**(d)** Consider the concept of a private ownership economy as formally defined in Debreu's book *The Theory of Value*, and furnish a symbolic definition that specifies all of its known parameters and the unknown variables it seeks to determine. Specialize the concept to that of a pure exchange economy. Specialize it even further so that it can be depicted in the Cartesian plane.

**(e)** Now consider an economy consisting of only this "alcoholic" consumer with an initial endowment of a unit of bread and a unit of wine. Does this constitute a pure exchange economy? If it does, what are its individually-rational, Pareto optimal and core allocations? If not, suggest a minimal modification that would make it into an exchange economy.

**(f)** Give a formal definition of a competitive equilibrium for an exchange economy, and apply the definition to the one-agent setting considered in (d) above. Does a competitive equilibrium exist for such an economy? If yes, then give its value. If not, specify the assumption that is violated in the application of the existence theorem in Debreu's *Theory of Value*.

**(g)** Now consider an economy with two agents, one of whom is the "alcoholic" as specified above, and the other who is a bread-loving teetotaller. Depict the "indifference map" in the Cartesian plane of this second agent. Assume that each agent is endowed with a unit of bread and a "unit" of wine. Is the set of competitive equilibria of this economy non-empty? If so, characterize it. If not, justify your answer.

**(h)** Going back to the quotation from Gorman, explain the relevance of the representation of preferences for Walrasian general equilibrium theory as set out in Debreu's *Theory of Value*. This is to ask whether the existence theorem and the two fundamental theorems of welfare economics hinge on whether or not individual preferences are representable by utility functions.

## Part B

### Question 2 (30 minutes)

Agent A splits his wealth $W > 0$ between two states of the world to maximize his expected utility. The probability of state 1 is $\pi \in (0,1)$, so the objective is

$$
U(y) = \pi u(y) + (1 - \pi) u(W - y),
$$

where $y$ is the allocation to state 1 (and $W - y$ the allocation to state 2). Assume that $u : \mathbb{R}_+ \to \mathbb{R}$ satisfies $u' > 0$ and $u'' < 0$ (so that $u$ is strictly concave).

**(a)** Show that there is a unique $y^*$ that maximizes $U(y)$ for $y \in [0, W]$. Show that if $\pi > 1/2$ then $y^* > W/2$. (Hint: you may assume that $y^*$ is in $(0, W)$ and consider the first order conditions it must satisfy.)

Show that $y^*$ increases with $\pi$.

**(b)** Another agent, agent B, has the Bernoulli function $v : \mathbb{R}_+ \to \mathbb{R}$ and is more risk averse than A, with a higher coefficient of absolute risk aversion, i.e.,

$$
-\frac{v''(w)}{v'(w)} \ge -\frac{u''(w)}{u'(w)} \quad \text{for all } w > 0.
$$

Show that this implies that $\dfrac{u'(w)}{v'(w)}$ is increasing in $w$.

Using this observation, or by any other method, show that agent A will choose to put more money in state 1 than agent B, assuming that they both have a wealth of $W$ and $\pi > 1/2$.

### Question 3 (15 minutes)

For two workers, A and B, the hours each of them works in a week is stochastic, having distributions $F_A$ and $F_B$ respectively. The hours they put in produce output according to the production function $h(\ell) = \sqrt{\ell}$, where $\ell$ is the hours worked.

Let $G_i$ be the distribution of $i$'s output induced by $i$'s stochastic working hours, for $i = A, B$.

**(a)** If $F_A$ first order stochastically dominates $F_B$, does $G_A$ first order stochastically dominate $G_B$?

**(b)** If $F_A$ second order stochastically dominates $F_B$, does $G_A$ second order stochastically dominate $G_B$?

### Question 4 (15 minutes)

A data set $\mathcal{O}$ collected from a consumer has a finite number of observations, with each observation consisting of the price vector $p^t \in \mathbb{R}^\ell_{++}$ and the bundle $x^t \in \mathbb{R}^\ell_+$ purchased by the consumer at the price vector $p^t$. A utility function $U : \mathbb{R}^\ell_+ \to \mathbb{R}$ rationalizes $\mathcal{O}$ if $U(x^t) \ge U(x)$ for all $x \in \mathbb{R}^\ell_+$ that satisfy $p^t \cdot x \le p^t \cdot x^t$.

For each of the three data sets below, explain carefully why it cannot be rationalized by a utility function that is symmetric (in the sense that $U(a, b) = U(b, a)$ for all $a, b \ge 0$) and strictly increasing.

- $\mathcal{O}'$: $p^1 = (2,1)$, $x^1 = (5,0)$.
- $\mathcal{O}''$: $p^1 = (2,1)$, $x^1 = (4,4)$ and $p^2 = (1,1)$, $x^2 = (10,0)$.
- $\mathcal{O}'''$: $p^1 = (2,1)$, $x^1 = (4,4)$ and $p^2 = (1,1)$, $x^2 = (0,10)$.

Which, if any, of these data sets can be rationalized by a strictly increasing (but not necessarily symmetric) utility function?

## Part C

### Question 5 (30 minutes)

Consider the following game between two players $i \in \{1, 2\}$. The players are providing contributions to produce a public good. If the public good is produced, both players receive benefit $B > 0$. If the public good is not produced, both players receive benefit $0$.

Every time player $i \in \{1, 2\}$ moves, she decides either to contribute $0$, or $s > 0$, or $l > s$. Whatever player $i$ contributes during the course of the game, she has to pay at the end, irrespective of whether the public good is produced or not. That is, player $i$ who has contributed $c$ throughout the game receives payoff $B - c$ or $-c$, depending on whether the public good is produced or not.

The public good is produced if and only if the sum of the contributions by both players at the end of the game is weakly above $B$. The $s$ contribution is a small one while the $l$ contribution is a large one. The public good is produced if there is at least one large contribution or when there are at least two small contributions. That is, $l > B$ and $2s > B$. One small contribution is not enough to produce the public good. That is, $B > s$.

**(a)** Suppose the players move simultaneously. Does either player have any strictly or weakly dominated strategy? If so, describe them; if not, explain why not. Find all Nash equilibria in mixed strategies of this game.

**(b)** Suppose the players move sequentially, player 1 first, player 2 second. Draw the extensive form of this game and find all the pure-strategy subgame perfect equilibria of the game. Does there exist a pure-strategy Nash equilibrium that is not a subgame perfect equilibrium of this game? If so, describe it; if not, explain why not.

**(c)** Suppose the players move sequentially, player 1 first, player 2 second. Moreover, assume that when the game starts, player 2 has already contributed $s$. Find all the pure-strategy subgame perfect equilibria of this game.

**(d)** Suppose the players move sequentially, player 1 first, player 2 second. Moreover, assume that when the game starts, some third player has already contributed $s$. Find all the pure-strategy subgame perfect equilibria of this game.

**(e)** Suppose the players move sequentially, player 1 first, player 2 second, player 1 third. Find all the pure-strategy subgame perfect equilibria of this game.

### Question 6 (30 minutes)

Consider the following game of incomplete information. Player A privately observes the state of the world, which can be either $\alpha$ or $\beta$, and then decides whether to reveal ($R$) this information to player B or conceal ($C$) it. In any case, player B then has to decide whether to take action $Y$ or $N$. If the state is $\alpha$, then action $Y$ is worth payoff 3 to player A and 1 to player B; if the state is $\beta$, then it is worth 1 to A and $-1$ to B. Both players obtain 0 if the action taken by B is $N$. Revealing information is costly to player A, so we subtract a payoff of 2 for player A if she chooses action $R$. The common prior is that $\alpha$ occurs with probability $p$ and $\beta$ occurs with probability $1 - p$.

**(a)** Draw the extensive form of this game.

**(b)** Does this game have a separating perfect Bayesian equilibrium? If so, describe it; if not, explain why not.

**(c)** Does this game have a pooling perfect Bayesian equilibrium? If so, describe it; if not, explain why not.

## Part D

### Question 7 (60 minutes)

Consider a competitive insurance market in which there are two types of risk-averse agents (that is, potential insurees), A and B. The agents are assumed to be equally risk-averse, have the same initial wealth $w$, and are exposed to the risk of losing $x$, $0 < x < w$, with probability $p(e)$, where $e$ denotes the level of effort devoted to taking self-protection measures. Assume that $p(e)$ is a monotonic decreasing convex function. Suppose that effort is costly and denote by $c_i(e)$, $i \in \{A, B\}$, the utility cost of effort. Assume that $c_i(e)$ is a monotonic increasing convex function, $c_i(0) = 0$, $i \in \{A, B\}$, and $c_A'(e) < c_B'(e)$ for all $e > 0$. The agents are expected utility maximizers and their utility functions are additively separable in money and effort.

The insurers in this market are expected profit maximizers and compete by offering insurance policies $(\alpha, \beta) \in \mathbb{R}^2_+$, where $\alpha$ denotes the insurance premium and $\beta$ denotes the net indemnity. Suppose that the insurance contracts satisfy $\alpha = p(e)\gamma\beta / (1 - p(e))$, where $\gamma \ge 1$ denotes the "loading factor."

**(a)** Suppose that the effort levels are observable. Describe the equilibrium contracts in this market and effort levels under fair insurance (that is, $\gamma = 1$).

**(b)** Suppose that the effort levels are observable. Describe the equilibrium contracts in this market and effort levels under unfair insurance (that is, $\gamma > 1$).

**(c)** How would you change your answer to part (b) if the levels of effort were private information?

Suppose next that all the potential insurees are identical in every respect, including the cost of implementing the self-protection measures, and the insurer is an expected profit maximizing monopoly.

**(d)** Formulate the insurer's problem and describe the nature of the insurance policies that the monopoly will offer in this market.

---
comments: true
---

# 2021 Micro

Johns Hopkins University, Department of Economics. Microeconomics Comprehensive Examination, July 12, 2021.

- You have 240 minutes for the exam.
- This is an open-book, open-note exam. You are free to consult books, notes and webpages, but you cannot talk to any person during the exam.
- Please answer all questions. The amount of time you need to answer each question is given in parentheses. Each question is weighted by the amount of time you need to answer it.
- Please start each question on a new page.
- Please make sure to define your terms precisely, including any notation that you introduce.

## Part A

### Question 1 (18 minutes)

Explain clearly the difference between a Euclidean space, a metric space, a linear space and an ordered space.

1. **(a)** Define the notion of a convex set, specifying the mathematical structure that your definition relies upon.

    **(b)** Using your definition, investigate whether the union, intersection and sum of closed sets is closed. If your investigation yields that any of these assertions is false, furnish a counterexample establishing your claim.

2. **(a)** Define the notion of a closed set, specifying the mathematical structure that your definition relies upon.

    **(b)** Using your definition, investigate whether the union, intersection and sum of closed sets is closed. If your investigation yields that any of these assertions is false, furnish a counterexample establishing your claim.

### Question 2 (42 minutes)

Each of the following statements is valid or invalid. If valid, provide an argument for its validity; and if false, a counter-argument. These can involve a proof or a counterexample. A well-labeled diagram can serve as a counterexample, and clear English sentences can go far in delineating a proof.

1. Since the assumption of constant returns to scale translates into a production set that is a cone, it guarantees the convexity hypothesis on the production set.
2. If a production set is convex and closed, then each of its boundary points is a technologically efficient production plan.
3. The neoclassical theory of the consumer shows that in a finite-commodity world, each commodity must, of necessity, be strictly decreasing in terms of its price.
4. Every monotonic preference relation over $\mathbb{R}^n_+ \times \mathbb{R}^n_+$ is complete.
5. Since every upper semicontinuous convex-valued correspondence has a continuous selection, the Kakutani fixed-point theorem is a trivial consequence of the Brouwer fixed point theorem.
6. The set of maximizers of an objective function over a constraint set is an upper semicontinuous correspondence over the set of parameters if the constraint set is an upper semicontinuous correspondence over the parameter set and the objective function is jointly continuous over the set of parameters and the variable that is being maximized.
7. A core allocation of a finite exchange economy exhibits the "equal treatment property" because it is a subset of a Pareto optimal allocation of the economy.

## Part B

### Question 3 (25 minutes)

**(a)** Two observations are made of a consumer's demand for two goods. At the first observation, the price vector is $p^1 = (1,1)$ and the consumer buys $x^1 = (2,2)$; at the second observation, $p^2 = (2, 1/2)$ and $x^2 = (2, 0)$. Explain why these observations can be rationalized by a strictly increasing utility function. Explain why they cannot be rationalized by a strictly increasing and homothetic utility function.

**(b)** Suppose, instead, that the observations are $p^1 = (1,1)$, $x^1 = (2,2)$ and $p^2 = (2, 1/2)$, $x^2 = (0, 8)$. Find the value of $K > 0$ such that

$$
U(x_1, x_2) = \min\{x_1 + x_2,\ K(4x_1 + x_2)\}
$$

rationalizes the data, with the consumer indifferent between $x^1$ and $x^2$. (Make sure you check that this utility function $U$, with the appropriate value of $K$, rationalizes the two observations.) Show that $U$ is homothetic. Depict, in a diagram, the two budget lines, the demand bundles corresponding to the two observations, and the indifference curves of the rationalizing utility function $U$ (with the value of $K$ you have calculated).

### Question 4 (35 minutes)

**(a)** A firm uses factors 1 and 2 to produce its output with the production function

$$
F(x_1, x_2) = \sqrt{x_1} + \sqrt{x_2}.
$$

Find the conditional factor demand at output $y > 0$, given the prices $p_1 > 0$ and $p_2 > 0$ for factors 1 and 2 respectively. Find $C(p_1, p_2, y)$, the cost of producing $y > 0$ at prices $p_1 > 0$, $p_2 > 0$. Check that the demand for factor 1 increases with $y$ and that $C(p_1, p_2, y)$ has increasing differences in $p_1$ and $y$.

**(b)** Suppose that a firm has a production function $F$ of the form

$$
F(x_1, x_2) = \varphi_1(x_1) + \varphi_2(x_2)
$$

where $\varphi_i : \mathbb{R}_+ \to \mathbb{R}_+$ is differentiable with $\varphi_i' > 0$ and $\varphi_i(0) = 0$.

**(i)** Find conditions on $\varphi_1$ and/or $\varphi_2$ which guarantee that the conditional factor demand for factor 1 increases with $y$ (in the sense of the strong set order).

**(ii)** Show that if the conditional factor demand for factor 1 increases with $y$, then $C(p_1, p_2, y)$ has increasing differences in $p_1$ and $y$. (It may be convenient to assume that the conditional factor demand for factor 1 is unique and that $C$ is differentiable.)

**(iii)** Suppose $C(p_1, p_2, y)$ has increasing differences in $p_1$ and $y$. Assume that output $y$ leads to revenue $R(y)$ for the firm. How does profit-maximizing output,

$$
\operatorname*{arg\,max}_{y \ge 0}\ R(y) - C(p_1, p_2, y),
$$

vary with $p_1$?

**(iv)** Suppose the firm has to choose its output before it knows the price of factor 1, so that it chooses $y \ge 0$ to maximize

$$
\int \big[R(y) - C(p_1, p_2, y)\big]\, \lambda(p_1)\, dp_1
$$

where $\lambda$ is the density function on the price $p_1$. How would you extend your result in (iii) to this situation?

## Part C

### Question 5 (30 minutes)

Three committee members (referred to as players below) vote on whether they will adopt a new rule or maintain the status quo. Each votes "yes" for the new rule or "no" for the status quo. Players 1 and 2 strictly prefer the new rule while player 3 strictly prefers the status quo. Each player receives a payoff of 1 if his/her preferred outcome is adopted and 0 otherwise.

**(a)** Suppose a unanimous vote is required to adopt the new rule. The players vote sequentially. Player 1 votes first, then player 2, and then player 3, each observing the previous vote(s). Write down the extensive form of this game. What are the pure strategies of the players in this game? Find all the pure strategy subgame perfect equilibria. Is there any Nash equilibrium that is NOT a subgame perfect equilibrium? If so, find one; if not, explain why not.

**(b)** Suppose the players require a majority vote to adopt the new rule (at least two "yes" votes). Otherwise the game is the same as in part (a). Answer the same questions as in part (a).

**(c)** Suppose the players require a majority vote to adopt the new rule, as in part (b), but the players put their votes into a secret ballot box, so that the votes of earlier movers are not observed by the later movers, and the votes are counted after all have voted. Write down the extensive form of this game. What are the strategies of the players in this game? Does any of the players have any strictly or weakly dominated strategies? Find all the Nash equilibria of this game, both in pure and mixed strategies.

### Question 6 (30 minutes)

Consider the following game between a seller and a buyer. The object being traded has quality $q$, which is either high ($q = H$) or low ($q = L$). The seller knows the quality of the object she is selling. The buyer does not know the quality of the object she is buying, but believes that $P(q = H) = \frac{1}{2}$. Before the buyer decides whether she buys one or two units of the object, the seller sends a message $m \in \{H, L, \{L, H\}\}$ to the buyer. The message $m = H$ is interpreted as a claim that the object is of high quality. The message $m = L$ is interpreted as a claim that the object is of low quality. The message $m = \{L, H\}$ is interpreted as a claim that the object is of either low or high quality. The seller cannot lie; namely, given $q$, the seller can send either $m = q$ or $m = \{L, H\}$.

The buyer observes $m$ sent by the seller and makes a decision to buy either one or two units of the object. She pays $p > 0$ for each unit she buys. Given $n \in \{1, 2\}$ units of the object bought, the seller's payoff is $np$. Instead of modeling the buyer's decision concerning $n$ explicitly, denote her belief that $q = H$ after observing $m$ by $\beta(m)$ and suppose that $n = 1$ if $\beta(m) < \gamma$ and $n = 2$ if $\beta(m) \ge \gamma$, where $\gamma \in (0,1)$.

**(a)** Describe the pure strategies of the players in this game.

**(b)** Suppose $\gamma = \frac{1}{3}$. Find all the pure strategy perfect Bayesian equilibria of the game.

**(c)** Does your answer to (b) change if $\gamma = \frac{2}{3}$? Explain.

## Part D

### Question 7 (20 minutes)

Consider a standard principal-agent problem with moral hazard. Suppose that a risk-averse principal has a choice between two agents, A and B, displaying different degrees of risk aversion, and the same outside option. Assume that agent A is risk-neutral and agent B is risk-averse.

**(a)** Which agent should the principal choose?

**(b)** How would you change your answer if the two agents have different outside options?

### Question 8 (40 minutes)

Two individuals are considering a joint project, $k$ (i.e., buying a sail boat that they share). The price of the project is $p$ and, if agreed upon, it must be financed by contributions of the two members. The value of the project to individual $i \in \{1, 2\}$ is $v_i(k, \theta_i)$, where $\theta_i$, individual $i$'s type, is private information. Assume that individual types are independent draws from the set $\Theta$ of types according to the commonly known joint distribution $\mu$. Denote by $t_i$ the contribution of individual $i$ and suppose that individual $i$'s utility takes a quasilinear form, $u_i(k, m_i - t_i; \theta_i) = v_i(k, \theta_i) + m_i - t_i$ if the project is agreed upon and $u_i(k, m_i; \theta_i) = m_i$ otherwise, where $m_i$ is individual $i$'s initial endowment.

Consider the following second-price sealed-bid auction mechanism for allocating the cost of the project. Each individual submits a sealed bid. Denote by $\bar b$ and $\underline b$ the high and low bids, respectively. The individual that submitted the high bid pays $p - (\underline b - p)$ if $\underline b > p$ and $p$ otherwise. The individual that submitted the low bid pays $\underline b - p$ if $\underline b > p$ and $0$ otherwise. If $\bar b < p$, then the project is canceled and no payments are made.

Suppose that $\sum_{i=1}^{2} v_i(k, \theta_i) \ge p > \max\{v_1(k, \theta_2), v_2(k, \theta_2)\}$.

**(a)** Is bidding the true value a dominant strategy equilibrium? Prove your assertion.

**(b)** Is the project going to be built? Prove your assertion.

**(c)** Is the outcome Pareto optimal? Explain your conclusion.

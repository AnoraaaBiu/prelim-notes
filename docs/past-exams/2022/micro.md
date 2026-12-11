---
comments: true
---

# 2022 Micro

Johns Hopkins University, Department of Economics. Microeconomics Comprehensive Examination, July 11, 2022.

- You have 240 minutes for the exam.
- This is a closed-book exam.
- Please answer all questions. The amount of time you need to answer each question is given in parentheses. Each question is weighted by the amount of time you need to answer it.
- Please start each question on a new page.
- Please make sure to define your terms precisely, including any notation that you introduce.

## Part A

### Question 1 (40 minutes)

Please answer each of the following questions in clear and complete English sentences, and with well-labelled diagrams if they help.

1. Distinguish the notion of marginal utility from that of a marginal rate of substitution. Has this distinction any relevance to the issue of ordinal versus cardinal preferences? If yes, elucidate. If not, elaborate on this ordinality-cardinality issue in consumer theory.
2. Distinguish the notion of marginal productivity from that of a marginal rate of substitution in inputs and a marginal rate of transformation of outputs. Does this distinction have any substantive content, or is it merely a notational matter? Elucidate.
3. Relate how the assumption of convexity on a production set or on a preference relation specifies restrictions on these rates. What are those restrictions?
4. Does this conceptual framework of marginal rates have any role to play in the theory of Walrasian equilibrium as articulated in Debreu's *Theory of Value*? This is to ask whether marginalism plays any role in the existence theorem and the two theorems of welfare economics, as presented in this book. [Begin your answer by describing these theorems in the language of the everyday.]

### Question 2 (20 minutes)

Each of the following statements is either valid or invalid: state your view and provide a justification for it.

1. Slater's form of the constraint qualification in the theory of non-linear programming is a strengthened form of the convexity assumption on the associated constraint set.
2. The duality and equilibrium theorems of linear programming are straightforward corollaries of the separating hyperplane theorem.
3. The set of competitive equilibria of a "well-behaved" private ownership economy is necessarily a singleton.
4. Every core allocation in a pure exchange economy can be sustained as a competitive equilibrium.

## Part B

### Question 3 (30 minutes)

**(a)** A consumer chooses a bundle of consumption for $\ell$ periods, $x = (x_1, x_2, \dots, x_\ell)$, to maximize the discounted utility function

$$
U(x) = \ln x_1 + \delta \ln x_2 + \delta^2 \ln x_3 + \dots + \delta^{\ell-1} \ln x_\ell .
$$

We denote the consumer's demand at the price vector $p = (p_1, p_2, \dots, p_\ell) \in \mathbb{R}^\ell_{++}$ and wealth $W$ by

$$
\hat x(\delta) = (\hat x_1(\delta), \hat x_2(\delta), \dots, \hat x_\ell(\delta)) \in \mathbb{R}^\ell_+ .
$$

Our notation emphasizes the dependence of demand on $\delta$.

Find an expression for $\hat x_i(\delta)$, the demand for period $i$ consumption, in terms of $\delta$, $W$, and $p$.

Fix $p$ and $W$ and let $1 > \bar\delta > \delta$. Show that $\hat x(\bar\delta) - \hat x(\delta)$ has the single crossing property with respect to $i$ in the following sense: if $\hat x_j(\bar\delta) - \hat x_j(\delta) \ge 0$, then $\hat x_k(\bar\delta) - \hat x_k(\delta) > 0$ for $k > j$. Interpret this result.

**(b)** Consider the general problem of a consumer who derives utility from bundles of $\ell$ commodities and has the utility function

$$
U(x) = \alpha_1 v(x_1) + \alpha_2 v(x_2) + \dots + \alpha_\ell v(x_\ell),
$$

where $\alpha_i > 0$ for all $i$ and $v : \mathbb{R}_+ \to \mathbb{R}$ satisfies $v'(z) > 0$ and $v''(z) < 0$ for all $z \ge 0$.

We denote the demand of the consumer with wealth $W$ at price $p \in \mathbb{R}^\ell_{++}$ by $\hat x(\alpha)$, where $\alpha = (\alpha_1, \alpha_2, \dots, \alpha_\ell)$. Assume that there are curvature conditions on $v$ which guarantee that the demand for good $i$, $\hat x_i(\alpha)$, satisfies $\hat x_i(\alpha) > 0$ for all $i$.

Suppose $\bar\alpha$ and $\alpha$ have the property that $\bar\alpha_i / \alpha_i$ is strictly increasing in $i$. Show that $\hat x(\bar\alpha) - \hat x(\alpha)$ has the single crossing property with respect to $i$ in the following sense: if $\hat x_j(\bar\alpha) - \hat x_j(\alpha) \ge 0$, then $\hat x_k(\bar\alpha) - \hat x_k(\alpha) > 0$ for $k > j$.

### Question 4 (30 minutes)

A data set has the following three observations: $p^1 = (1,1,1)$, $x^1 = (2,2,2)$; $p^2 = (1,2,2)$, $x^2 = (6,1,1)$; $p^3 = (2,1,1)$, $x^3 = (0,0,10)$.

**(a)** Show that this data set is rationalizable by a strictly increasing and concave utility function $U : \mathbb{R}^3_+ \to \mathbb{R}$.

**(b)** Let $U$ be any strictly increasing and concave utility function that rationalizes the data set. The bundle $(4, 1.5, 1.5) = 0.5(2,2,2) + 0.5(6,1,1)$. Must it be the case that $U(4,1.5,1.5) \ge U(2,2,2)$?

The bundle $(2, 0.75, 5.75) = 0.5(4,1.5,1.5) + 0.5(0,0,10)$. Must it be the case that $U(2,0.75,5.75) \ge U(2,2,2)$?

**(c)** Is there a strictly increasing and concave utility function $U$ rationalizing the data set for which $U(9,0,0) > U(x^t)$ for $t = 1,2,3$? Is there a strictly increasing and concave utility function $U$ rationalizing the data set for which $U(9,0,0) < U(x^t)$ for $t = 1,2,3$?

## Part C

### Question 5 (30 minutes)

Consider a game between a worker and a firm. The worker first decides how much to invest in developing her skills. Let $x \ge 0$ denote the worker's investment and suppose that it costs the worker $x^2$. If the worker decides to work for the firm, then the investment will generate a return of $ax$ for the firm; if the worker decides to work on her own, then the investment will generate a return of $bx$ for the worker. Suppose $a > b > 0$.

Suppose first that the firm does not observe how much investment the worker makes. After the worker makes the investment, the firm makes a wage offer $w$ to the worker, who then decides whether to accept or reject. If the worker accepts the offer, her payoff is $w - x^2$ and the firm's payoff is $ax - w$. If she rejects the offer, her payoff is $bx - x^2$ and the firm's payoff is $0$.

**(a)** What are the pure strategies of the players in this game? Find a pure strategy subgame perfect equilibrium (SPE) in this game. Is there any Nash equilibrium that is not a subgame perfect equilibrium? If so, describe one; if not, explain why not.

**(b)** Now suppose the firm observes how much the worker invests. Everything else in the game remains the same. Answer the same questions as in part (a).

**(c)** Still assume that the firm observes how much the worker invests. Now suppose the worker makes a wage offer $w$ to the firm after she makes the investment. Everything else in the game remains the same. Find a pure strategy subgame perfect equilibrium in this game. Does the worker invest more when she makes the wage offer or when the firm makes the wage offer? Explain why we have this comparison.

### Question 6 (30 minutes)

Consider the following game between a seller and a buyer. The buyer has valuation $b$ for the object for sale and the seller has valuation $s$ for the object for sale. Suppose $b = k \cdot s$ where $k > 1$ is common knowledge. It is also common knowledge that $s$ is uniformly distributed on $[0,1]$ and the realization of $s$ is the seller's private information. The buyer does not know $b$.

Suppose the buyer makes an offer $p$, which the seller either accepts or rejects. If the offer is accepted, the buyer's payoff is $b - p$ and the seller's payoff is $p - s$; if the offer is rejected, each receives a payoff of $0$.

**(a)** Describe the pure strategies of the players in this game.

**(b)** Suppose $k = 3$. Find all the pure strategy perfect Bayesian equilibria of the game.

**(c)** Does your answer to (b) change if $k = \frac{3}{2}$? Explain.

## Part D

### Question 7 (60 minutes)

Consider a competitive labor market in which expected profit maximizing firms compete for workers. Workers have distinct innate abilities, $\theta$, that determine their marginal product. Let the marginal product be $m(\theta) = \theta$. Assume that the innate ability is the worker's private information and is uniformly distributed on $[\theta_L, \theta_H]$.

Assume that there are two possible levels of education, $e_L = 0$ and $e_H > 0$. Assume that the cost of education is $c(0, \theta) = 0$ and $c(e_H, \theta) > 0$ for all $\theta \in [\theta_L, \theta_H]$, and suppose that $\partial c(e_H, \theta) / \partial \theta < 0$. The workers' utility functions are $u_\theta(w, e) = w - c(e, \theta)$, where $w$ denotes the wage rate, $e \in \{e_L, e_H\}$.

The level of education is publicly observable (i.e., the firms can make wage offers contingent on the level of education).

**(a)** Are there conditions under which a pooling equilibrium exists in this market? If your answer is no, prove your assertion, and if your answer is yes, describe the equilibrium and indicate whether or not it is unique.

**(b)** Are there conditions under which a separating equilibrium exists in this market? If your answer is no, prove your assertion, and if your answer is yes, describe the equilibrium and indicate whether or not it is unique.

**(c)** What are the welfare implications of the fact that the workers' innate abilities are private information?

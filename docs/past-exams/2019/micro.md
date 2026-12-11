---
comments: true
---

# 2019 Micro

Johns Hopkins University, Department of Economics. Microeconomics Comprehensive Examination, August 26, 2019.

- You have 240 minutes for the exam plus 15 additional minutes to read it.
- Please answer all questions. The amount of time you need to answer each question is given in parenthesis. Each question is weighted by the amount of time you need to answer it.
- Please start each question on a new page.
- Please make sure to define your terms precisely, including any notation that you introduce.

## Part A

### Question 1 (35 minutes)

This question concerns an ordered space, which is to say $(X, R)$ where $X$ is an arbitrary set equipped with a binary relation $R$.

**(a)** The adjectives *reflexive* and *transitive* are typically used for a binary relation, in which case the binary relation is referred to as a *preorder*, and the pair $(X, R)$ referred to as a *preordered space*. Consider the set $X$ to be $\mathbb{R}^2_+$ equipped with the relation $R_E$ defined by

$$x \, R_E \, y \text{ if and only if } \|x\| \ge \|y\|,$$

where $\|x\|$ is the Euclidean norm on $\mathbb{R}^2$. Is $(\mathbb{R}^2_+, R_E)$ a preordered space? Prove your assertion.

**(b)** What is an anti-symmetric binary relation? Is $R_E$ an anti-symmetric binary relation? What is a complete binary relation? Is $R_E$ a complete binary relation? Prove your assertions.

**(c)** Let $A$ be a subset of any preordered space $(X, R)$. Define what is meant by a *maximal element* and an *upper bound* of $A$. How can your definitions be sharpened, if at all, if the underlying relation is complete?

**(d)** Consider a consumer with a budget set $\{x \in \mathbb{R}^2_+ : x_1 + x_2 \le 1\}$ and preferences given by $R_E$. Identify the set of maximal elements for this consumer.

**(e)** Consider the relation $R_=$ defined on $\mathbb{R}^2_+$ by $x \, R_= \, y$ if and only if $x = y$. Is $(\mathbb{R}^2_+, R_=)$ a preordered space? Prove your assertion. Is $R_=$ an antisymmetric binary relation? Is it a complete relation? Prove your assertions.

**(f)** Consider a consumer with a budget set $\{x \in \mathbb{R}^2_+ : x_1 \ge 0, x_2 = 0\}$ and preferences given by $R_=$. Identify the set of maximal elements for this consumer. If it is not an empty set, does it have an upper bound? Is there an endowment and a price-system that would generate such a budget set?

**(g)** Let $X$ be a set, $\mathcal{P}(X)$ its power set, $\mathcal{F} \subseteq \mathcal{P}(X)$ a non-empty family of sets, and $\varphi : \mathcal{F} \to X$ a function. We shall say that $\mathcal{F}$ is a $\varphi$-tower if

1. $\emptyset \in \mathcal{F}$,
2. if $\{A_\alpha : \alpha \in \mathcal{A}\} \subseteq \mathcal{F}$ is any collection chosen from $\mathcal{F}$ on which set-inclusion is a complete relation, $\bigcup_{\alpha \in \mathcal{A}} A_\alpha \in \mathcal{F}$,
3. $A \in \mathcal{F}$ implies $A \cup \{\varphi(A)\} \in \mathcal{F}$.

(a) Show that the intersection of two $\varphi$-towers is a $\varphi$-tower. (b) Does your demonstration extend to an arbitrary collection of $\varphi$-towers? If so, explain how. If not, explain why not.

### Question 2 (25 minutes)

This question concerns the formalization of social interaction with the rationality postulate as its subtext.

**(a)** Develop the notions of a pure exchange economy and a normal-form game. Highlight the differences between them as a difference between two mathematical objects.

**(b)** Define the solution concept of a competitive equilibrium for a pure exchange economy. Give an example of an economy for which its set of competitive equilibria (i) is empty, (ii) has the cardinality of a continuum.

**(c)** Define the solution concept of a Nash equilibrium for a normal-form game. Give an example of a game for which its set of Nash equilibria (i) is empty, (ii) has the cardinality of a continuum.

**(d)** Are there circumstances in which an exchange economy can be conceived as a normal-form game, and its set of competitive equilibria articulated as the Nash equilibria of the corresponding game? Are there circumstances in which the converse is true? In answering this latter question, specify precisely the converse that you are considering.

**(e)** Elucidate the rationality postulate underlying the two formalizations under discussion. Lay out the grounds under which it can be criticized as being inadequate and impoverished.

## Part B

### Question 3 (30 minutes)

A consumer has the utility function $u : \mathbb{R}^2_+ \to \mathbb{R}$ given by

$$u(x_1, x_2) = \sqrt{x_1} + \sqrt{\min\{x_1, x_2\}}.$$

**(a)** Sketch this consumer's indifference curves. Find the demand for the two goods at income $y$, when $p_1 = 1$ and $p_2 = 2$. Repeat the calculation for the case where $p_1 = 2$ and $p_2 = 1$. (Note that $p_i$ refers to the price of good $i$, for $i = 1, 2$.)

**(b)** Let $\bar{x}(p, y) \in \mathbb{R}^2_+$ be the demand of this consumer at $p = (p_1, p_2) \in \mathbb{R}^2_{++}$ and $y \in \mathbb{R}_+$. The demand function $\bar{x}$ obeys the *law of demand* if

$$(p - p') \cdot \big(\bar{x}(p, y) - \bar{x}(p', y)\big) \le 0$$

for any price vectors $p$ and $p'$. Without working out demand and checking directly, explain why you would expect the law of demand to hold, or not hold, in this case.

**(c)** Suppose $y = 10$. Find $p$ and $p'$ such that $(p - p') \cdot \big(\bar{x}(p, 10) - \bar{x}(p', 10)\big) = 0$.

### Question 4 (30 minutes)

**(i)** Let $\{f(\cdot, s)\}_{s \in S}$ be real-valued functions with domain $X \subset \mathbb{R}$ and parameterized by $s \in S \subseteq \mathbb{R}^m$. This family of functions has the property that

$$\ln f(x'', s'') - \ln f(x', s'') \ge \ln f(x'', s') - \ln f(x', s')$$

whenever $x'' > x'$ and $s'' > s'$. Show that this guarantees that $\arg\max_{x \in X} f(x, s)$ is increasing in $s$ (in the sense of the strong set order).

**(ii)** Consider a Bertrand oligopoly with three firms, each selling a differentiated product. Firm 1 has constant marginal cost $c \ge 0$ and the demand for its output is given by

$$D_1(p_1, p_2, p_3) = \frac{e^{V_1 - p_1}}{\sum_{j=1}^{3} e^{V_j - p_j}},$$

where $V_j \in \mathbb{R}$, and $p_j \in \mathbb{R}_+$ is the price charged by firm $j$ (for $j = 1, 2, 3$).

Firm 1 chooses $p_1$ to maximize its profit. How does $p_1$ vary with $c$? With $p_2$ or $p_3$? How does the firm's markup $m = p_1 - c$ vary with $c$?

## Part C

### Question 5 (60 minutes)

A seller (S) owns a painting to which he attaches a value of $c \ge 0$; a buyer (B) would like to have the painting, to which she attaches a value of $v \ge 0$. S and B try to negotiate a deal through the following procedure. Simultaneously, S names a price $s \ge 0$ and B names a price $b \ge 0$. If $b \ge s$, then trade will take place: B will pay S the average of the two prices, $(s + b)/2$, in return for the painting; if $b < s$, then no trade will take place.

Assume the game has complete information, that is, both players know $v$ and $c$. If trade does not take place, then each player's payoff is normalized to be 0; if trade takes place, then S's payoff is $(s + b)/2 - c$ and B's payoff is $v - (s + b)/2$.

First assume that $v \ge c$.

**(a)** Does either player have any strictly or weakly dominated strategies? If so, find them; if not, explain why not.

**(b)** Characterize all pure strategy Nash equilibria (if any) in which trade occurs.

**(c)** Characterize all pure strategy Nash equilibria (if any) in which no trade occurs.

**(d)** Are there any Nash equilibria in mixed (not pure) strategies? If so, describe one; if not, explain why not.

**(e)** Now assume that $v < c$. Answer (a)–(d) under this new assumption.

Now we introduce incomplete information. Suppose $v$ and $c$ are drawn independently from uniform distributions on $[0, 1]$. S observes $c$ but not $v$ and B observes $v$ but not $c$. Also assume that the players are risk-neutral expected-utility maximizers.

**(f)** Describe the pure strategy set of each player.

**(g)** Does there exist a Bayesian Nash equilibrium in which S's strategy is linear in $c$ and B's strategy is linear in $v$? If so, find it; if not, explain why not.

**(h)** Discuss the inefficiency (if any) that arises from asymmetric information.

## Part D

### Question 6 (60 minutes)

Consider a competitive market for a good that comes in two qualities, high quality, denoted $H$, and low quality, denoted $L$. The constant marginal costs of producing the low and high quality goods are $c_L$ and $c_H$, respectively, where $c_L + 1.5 = c_H$. The producers are profit maximizers. The producers can offer extended warranty. The costs of the warranty for a period $t$ are $C_H(t) = t^2$ and $C_L(t) = 2t^2$, for all $t > 0$.

Each consumer needs one unit of the product. There are consumers of two types, $A$ and $B$. Consumers of type $A$ value the high-quality and low-quality products at $v_{AH}$ and $v_{AL}$, respectively, where $v_{AH} = v_{AL} + 2$. Consumers of type $B$ are nondiscriminatory and their valuations of the two qualities are the same (that is, $v_{BH} = v_{BL}$). The consumers' willingness to pay for one unit of the product and the corresponding warranty is $v_{jk} + t$, $j \in \{A, B\}$, $k \in \{H, L\}$. The proportion of the type $A$ consumers in the population is $\lambda \in (0, 1)$.

Let $p_H(t)$ and $p_L(t)$ denote, respectively, the prices of the high and low quality products including the corresponding extended warranty.

**(a)** Suppose that the quality is observable by the consumers. What are the equilibrium prices and corresponding warranties of the two product qualities in this market?

**(b)** Describe the equilibrium in this market if the quality is the producer's private information.

**(c)** Is there a welfare loss as a result of the information asymmetry? Prove your assertion.

**(d)** Suppose that instead of a competitive market there is a monopoly producer. Formulate the monopolist's problem.

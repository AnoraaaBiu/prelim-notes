---
comments: true
---

# 2016 Micro

Johns Hopkins University, Department of Economics. Microeconomics Comprehensive Examination, August 22, 2016.

- You have 240 minutes for the exam plus 15 additional minutes to read it.
- Please answer all questions. The amount of time you need to answer each question is given in parenthesis. Each question is weighted by the amount of time you need to answer it.
- Please start each question on a new page.
- Please make sure to define your terms precisely, including any notations that you introduce.

## Part A

### Question 1 (40 minutes)

This question consists of five parts.

**(a)** Explain what is meant by the requirement that a production set is convex, taking care to distinguish the mathematical meaning from its economic interpretation.

**(b)** Give a precise definition of "technological efficiency." Discuss how your definition has implicit in it the notion of "opportunity costs." Does convexity of a production set have any implications for "marginal rates of substitution" between one commodity and another?

**(c)** One of the contributions of Kantorovitch and Koopmans to economic science was the realization that "technological efficiency implies maximization at suitably chosen prices." Elucidate this assertion with precise statements of any mathematical theorems that are used in its formalization.

**(d)** One of the basic results of linear programming, one due to Dantzig, concerns a primal program and its so-called dual program. Is there a connection between the Koopmans-Kantorovitch efficiency theorem and the Dantzig duality theorem? Furnish an argument that either elucidates this connection, or makes the case for the conceptual independence of the two results.

**(e)** The question of the existence of a competitive equilibrium in an economy presupposes the solution of programming problems, but is conceptually more complicated on account of "interdependence" between agents' actions. Elucidate the nature of this interdependence and suggest a mathematical theorem that allows one to handle it.

??? answer "Huan Zeng's answer"

    Handwritten solution, scanned.

    ![Handwritten answer, page 1](answers/micro-q1-1.jpg){ loading=lazy }

    ![Handwritten answer, page 2](answers/micro-q1-2.jpg){ loading=lazy }

### Question 2 (40 minutes)

Each of the following statements is loosely expressed, but it should give you a general idea of what is being asserted. Prove the ones that are correct, and give counterexamples to those that are false. Feel free to formalize the statement further if you feel the need to do so before launching into a proof or a counterexample. Also, bear in mind that the simpler the counterexample, the better.

**(a)** A competitive allocation satisfies the equal treatment property.

**(b)** A budget set is not necessarily lower hemi-continuous.

**(c)** A competitive allocation is identical to the core.

**(d)** A competitive equilibrium is necessarily unique.

**(e)** A core allocation is a subset of Pareto optimal allocations.

**(f)** Every Pareto optimal allocation is a competitive equilibrium.

??? answer "Huan Zeng's answer"

    Handwritten solution, scanned.

    ![Handwritten answer, page 1](answers/micro-q2-1.jpg){ loading=lazy }

    ![Handwritten answer, page 2](answers/micro-q2-2.jpg){ loading=lazy }

## Part B

### Question 3 (40 minutes)

An incumbent faces the possibility of entry by a challenger. First the challenger chooses whether to enter. If it does not enter, neither firm takes any further action, and the incumbent's payoff is $T \cdot M$ (it obtains a payoff of $M$ in each of the following finite $T \ge 1$ periods) and the challenger's payoff is 0. If the challenger enters, then it pays the entry cost of $f > 0$, and in each of the $T$ periods (as long as the challenger has not chosen to exit in any previous period), the incumbent first commits to fight or accommodate in that period and then the challenger chooses whether to stay in the industry or to exit. Once the challenger exits, it cannot subsequently re-enter. If, in any period, the challenger stays in, each firm obtains in that period the profit $-F < 0$ if the incumbent fights and $C > \max\{F, f\}$ if it accommodates. If, in any period, the challenger exits, both firms obtain profit 0 in that period regardless of the incumbent's action and the incumbent obtains the profit $M > 2C$ and the challenger obtains the profit 0 in every subsequent period. Each firm cares about the sum of its profits from each period.

**(a)** Draw the extensive form of this game for $T = 2$.

**(b)** Find all the subgame perfect equilibrium/equilibria for $T = 2$. (Remember to describe strategies carefully when finding equilibria.)

**(c)** For $T = 2$, does there exist a Nash equilibrium that is not a subgame perfect equilibrium (SPE)? If so, describe such a Nash equilibrium. If not, explain why not.

**(d)** Find pure strategy SPE for general values of $T$.

**(e)** Consider a variant of the game in which the challenger is financially constrained so that it can survive at most $T - 2$ fights. Specifically, the variant differs from the original game in the following aspect: the histories in which (i) at the start of the game the challenger enters and (ii) the incumbent fights in $T - 1$ periods are terminal histories (the challenger has to exit). For the terminal history in which the incumbent fights in the first $T - 1$ periods, the incumbent's payoff is $M - (T - 2)F$ and the challenger's payoff is $-f - (T - 2)F$. For the terminal history in which the incumbent accommodates in one of the first $T - 1$ periods and fights in the remainder of these periods and in the last period, the incumbent's payoff is $C - (T - 2)F$ and the challenger's payoff is $-f + C - (T - 2)F$. Find a pure strategy SPE of this game.

??? answer "Huan Zeng's answer"

    Handwritten solution, scanned.

    ![Handwritten answer, page 1](answers/micro-cq1-1.jpg){ loading=lazy }

    ![Handwritten answer, page 2](answers/micro-cq1-2.jpg){ loading=lazy }

### Question 4 (40 minutes)

A seller and a buyer can engage in trade for two periods. The seller is either a good type or an opportunistic type and this is his private information. The common prior on the seller's type is that he is good with probability $1/2$.

A good seller produces a high-quality product with probability $\pi$ and a bad-quality product with probability $1 - \pi$. An opportunistic seller chooses effort $e \in [0, 1]$ at a cost of $c(e) = e^2$ and produces a high-quality product with probability $e\pi$ and a bad-quality product with probability $1 - e\pi$.

The game proceeds as follows: in each period $t$, the seller makes a take-it-or-leave-it price offer $p_t$ to the buyer for his product. The buyer either accepts or rejects the offer. If he rejects the offer, then no trade happens in that period; if he accepts the offer, then the opportunistic seller chooses $e_t \ge 0$ and delivers the product (and the good seller simply delivers the product). The opportunistic seller's effort choice is not observable to the buyer. After the product is delivered, both players learn its quality. The buyer's payoff from a high-quality product is 1 and that from a low-quality product is 0. If no trade takes place in period $t$ the seller's payoff is 0; if trade takes place in period $t$, the seller's payoff is equal to $p_t$ if he is good and $p_t - c(e)$ if he is opportunistic. Both the seller and the buyer want to maximize the sum of the payoffs from each period.

**(a)** If the game had only one period, what are the pure strategies of the players and what would be a pure strategy Perfect Bayesian Equilibrium of this one-period game?

For the remaining questions, consider the game with two periods.

**(b)** Describe the pure strategies of the players.

**(c)** Find the pure strategy Perfect Bayesian Equilibrium (Equilibria) of the two-period game. Are there differences in the effort levels chosen by the opportunistic seller in each period? Explain why.

??? answer "Huan Zeng's answer"

    Handwritten solution, scanned.

    ![Handwritten answer, page 1](answers/micro-cq2-1.jpg){ loading=lazy }

    ![Handwritten answer, page 2](answers/micro-cq2-2.jpg){ loading=lazy }

    ![Handwritten answer, page 3](answers/micro-cq2-3.jpg){ loading=lazy }

## Part C

### Question 5 (20 minutes)

Consider a preference relation $\succsim_2$ on the set $\mathcal{D}$ of the cumulative distribution functions on an interval $[a, b]$ defined by: for all $F, G \in \mathcal{D}$, $F \succsim_2 G$ if and only if $F \ge_2 G$, where the binary relation $\ge_2$ signifies second-order stochastic dominance.

**(a)** Is the preference relation $\succsim_2$ transitive?

**(b)** Does the preference relation $\succsim_2$ satisfy the independence axiom?

**(c)** Does it display risk aversion?

??? answer "Huan Zeng's answer"

    Handwritten solution, scanned.

    ![Handwritten answer, page 1](answers/micro-cq3-1.jpg){ loading=lazy }

    ![Handwritten answer, page 2](answers/micro-cq3-2.jpg){ loading=lazy }

### Question 6 (20 minutes)

Let $\mathcal{B}$ be a set of subsets of $\mathbb{R}^n$ that includes all subsets of $\mathbb{R}^n$ of up to three elements, and let $c : \mathcal{B} \to \mathcal{B}$ be a *choice function*. Suppose that the choice structure $(\mathcal{B}, c)$ satisfies the weak axiom of revealed preference. Let $\succsim^*$ be a binary relation on $\mathbb{R}^n$ defined by $x \succsim^* y$ if and only if there is $B \in \mathcal{B}$ such that $x, y \in B$ and $x \in c(B)$. Show that $\succsim^*$ is complete and transitive.

??? answer "Huan Zeng's answer"

    Handwritten solution, scanned.

    ![Handwritten answer, page 1](answers/micro-cq4-1.jpg){ loading=lazy }

### Question 7 (40 minutes)

A transport airline has a monopoly on the route from A to B serving tourist and business travelers. Business travelers are willing to pay more than tourists. The airline cannot distinguish directly between tourists and business travelers. However, the two types of travelers differ in their willingness to purchase tickets in advance. Specifically, the utilities of the two types of travelers are as follows.

The utility of business travelers is $U(p, t; \theta_B) = v - \theta_B p - t$ and the utility of tourists is $U(p, t; \theta_T) = v - \theta_T p - t$, where $p$ denotes the ticket price and $t \ge 0$ is the time prior to the flight that the ticket is purchased. Suppose that $\theta_B > \theta_T > 0$. Assume that the marginal cost of transporting a passenger is $c > 0$ and that the proportion of business travelers in the population is $\lambda$.

**(a)** Assuming that the monopoly is profit maximizing and that it sells tickets to both types of travelers, describe the optimal price discrimination scheme.

**(b)** How does the optimal price discrimination scheme depend on the underlying parameters $\lambda$, $\theta_B$, $\theta_T$ and $c$?

??? answer "Huan Zeng's answer"

    Handwritten solution, scanned.

    ![Handwritten answer, page 1](answers/micro-cq5-1.jpg){ loading=lazy }

    ![Handwritten answer, page 2](answers/micro-cq5-2.jpg){ loading=lazy }

    ![Handwritten answer, page 3](answers/micro-cq5-3.jpg){ loading=lazy }

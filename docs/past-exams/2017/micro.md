---
comments: true
---

# 2017 Micro

Johns Hopkins University, Department of Economics. Microeconomics Comprehensive Examination, August 28, 2017.

1. You have 240 minutes for the exam plus 15 additional minutes of reading time.
2. There are four equally-weighted sections in this exam. Start each section on a new page.
3. A guide on the time you should spend on each question (or part of a question) is given in parenthesis. The grades are weighted according to these time guidelines.
4. To ensure that your answers are comprehensible, bear in mind the following:
    - Any new notation or terms that you introduce should be defined precisely.
    - All calculations should be carefully justified, with verbal explanations if necessary.
    - Sentences should be complete and coherent.

## Section A

These questions concern the investigation of two results of consequence for Walrasian general equilibrium theory as well as for other areas of microeconomic theory. When I ask for an elucidation of the use of a result or a sketch of a proof, I am looking for the essential idea that is being executed rather than a detailed proof. Such an idea can be expressed in words, diagrams and/or symbols. Please make a serious attempt to write complete and coherent English sentences.

### Question 1 (30 minutes)

**(a)**

1. Give a statement of the Kakutani fixed point theorem. Distinguish between its hypotheses and its conclusion.
2. With regard to each hypothesis, identify the mathematical structure on which it draws, and show how the conclusion of the theorem is in general falsified if it does not hold. This is then to ask for counterexamples as to the need for each hypothesis.
3. Give a statement of the Brouwer fixed point theorem, and give a succinct proof of it as a consequence of Kakutani's theorem.
4. Does every upper semi-continuous correspondence have a continuous selection? If so, give a proof; if not, a counterexample.
5. Assuming that the answer to the above question is affirmative (there is no presumption that it is or is not), give a succinct proof of Kakutani's theorem as a consequence of Brouwer's theorem.

**(b)**

1. Give a statement of the Gale-Nikaido-Debreu lemma.
2. Briefly elucidate the use of the lemma in the proof of the existence of competitive (Walrasian) equilibrium of a private ownership economy as articulated in Debreu's *Theory of Value*.

**(c)**

1. Comment on why existence theorems in Walrasian general equilibrium theory, or in Cournot-Nash non-cooperative game theory, rely on Kakutani's theorem rather than that of Brouwer.
2. Comment on why either fixed-point theorem has nothing to say on the cardinality of the set of fixed points. Has this issue any importance for questions of computation? Or of comparative statics?

??? answer "Matt Zahn's answer"

    Handwritten solution, scanned.

    ![Handwritten answer, page 1](answers/micro-q1-1.jpg){ loading=lazy }

    ![Handwritten answer, page 2](answers/micro-q1-2.jpg){ loading=lazy }

    ![Handwritten answer, page 3](answers/micro-q1-3.jpg){ loading=lazy }

    ![Handwritten answer, page 4](answers/micro-q1-4.jpg){ loading=lazy }

    ![Handwritten answer, page 5](answers/micro-q1-5.jpg){ loading=lazy }

### Question 2 (30 minutes)

**(a)**

1. Give a statement of the separating hyperplane theorem for finite-dimensional Euclidean space. Distinguish between its hypotheses and its conclusion.
2. With regard to each hypothesis, identify the mathematical structure on which it draws, and show how the conclusion of the theorem is in general falsified if it does not hold. This is then to ask for counterexamples as to the need of each hypothesis.
3. Attempt a generalization of the statement of the separating hyperplane theorem for linear spaces.

**(b)**

1. Give a statement of Uzawa's theorem for concave programming.
2. Sketch the use of the separating hyperplane theorem in the proof of Uzawa's theorem, specifying, in particular, where the need for the constraint qualification arises.

**(c)**

1. Give a statement of the second fundamental theorem of welfare economics for a pure exchange economy with two agents and two commodities.
2. Briefly elucidate the use of the separating hyperplane theorem in the proof of the second fundamental theorem as you state it above.
3. Give an informal verbal description of how the theorem would generalize for an economy with an arbitrary number of finite commodities, consumers and producers as articulated in Debreu's *Theory of Value*.

??? answer "Matt Zahn's answer"

    Handwritten solution, scanned.

    ![Handwritten answer, page 1](answers/micro-q2-1.jpg){ loading=lazy }

    ![Handwritten answer, page 2](answers/micro-q2-2.jpg){ loading=lazy }

    ![Handwritten answer, page 3](answers/micro-q2-3.jpg){ loading=lazy }

    ![Handwritten answer, page 4](answers/micro-q2-4.jpg){ loading=lazy }

    ![Handwritten answer, page 5](answers/micro-q2-5.jpg){ loading=lazy }

## Section B

### Question 1 (30 minutes)

**(i)** At observation $t$ a consumer purchases the bundle of goods $x^t \in \mathbb{R}^\ell_+$ at the price vector $p^t \in \mathbb{R}^\ell_{++}$. Let $\mathcal{O} = \{(p^t, x^t)\}_{t=1}^{T}$ be a finite set of such observations. What does it mean for $\mathcal{O}$ to obey the generalized axiom of revealed preference (GARP)?

**(ii)** Suppose that in each period, a consumer devotes his entire income to consuming $\ell + 1$ goods. The first $\ell$ goods can only be consumed in discrete amounts while the final good can be consumed in continuous amounts. In other words, the consumption space is $\mathbb{N}^\ell \times \mathbb{R}_+$ (where $\mathbb{N} = \{0, 1, 2, \ldots\}$).

In period $t$, the prices of the discrete goods are $p^t \in \mathbb{R}^\ell_{++}$, the price of the final good is $q^t > 0$, and the agent's income is $m^t$. At each period $t$ (for $t = 1, 2, \ldots, T$), the consumer chooses a bundle $(x^t, y^t)$, with $x^t \in \mathbb{N}^\ell$ and $y^t \in \mathbb{R}_+$, to maximize the utility function $V : \mathbb{N}^\ell \times \mathbb{R}_+ \to \mathbb{R}$. We assume that $V(x, y) = H(U(x), y)$, where $U : \mathbb{N}^\ell \to \mathbb{R}_+$ and $H : \mathbb{R}^2_+ \to \mathbb{R}$ are strictly increasing functions.

Establish the following claims: for any bundle $x \in \mathbb{N}^\ell$ (of the discrete goods),

- (a) if $p^t \cdot x \le p^t \cdot x^t$ then $U(x) \le U(x^t)$, and
- (b) if $p^t \cdot x < p^t \cdot x^t$ then $U(x) < U(x^t)$.

Show that $\mathcal{O} = \{(p^t, x^t)\}_{t=1}^{T}$ obeys GARP. (Note: be precise about which of the assumptions made in this question are actually used in your argument.)

??? answer "Matt Zahn's answer"

    Handwritten solution, scanned.

    ![Handwritten answer, page 1](answers/micro-cq1-1.jpg){ loading=lazy }

    ![Handwritten answer, page 2](answers/micro-cq1-2.jpg){ loading=lazy }

### Question 2 (30 minutes)

A firm uses capital and labor to produce its output. The output produced with $k$ units of capital and $\ell$ units of labor is $F(k, \ell)$. The firm operates in perfectly competitive markets, where the price of its output is 1 and the prices of capital and labor are $r > 0$ and $w > 0$ respectively. It chooses capital and labor to maximize profit, which is $F(k, \ell) - w\ell - rk$.

**(i)** If $F(k, \ell) = k^{1/4} \ell^{1/4}$, show the profit-maximizing choices of capital and labor are, respectively,

$$k^* = \frac{1}{16\, r \sqrt{wr}} \quad \text{and} \quad \ell^* = \frac{1}{16\, w \sqrt{wr}}.$$

**(ii)** If $F(k, \ell) = \sqrt{k + \ell}$, find the profit-maximizing choice of capital and labor (in terms of $r$ and $w$).

**(iii)** In both cases (i) and (ii), you should notice that the optimal choice of capital increases as $r$ falls. Relate this with general results on the behavior of factor demand.

**(iv)** For the production function in case (i), the profit-maximizing choice of labor increases as $r$ falls, while in case (ii), a fall in $r$ could lead to a reduction in the use of labor. Relate these observations with properties of the production function.

??? answer "Matt Zahn's answer"

    Handwritten solution, scanned.

    ![Handwritten answer, page 1](answers/micro-cq2-1.jpg){ loading=lazy }

    ![Handwritten answer, page 2](answers/micro-cq2-2.jpg){ loading=lazy }

    ![Handwritten answer, page 3](answers/micro-cq2-3.jpg){ loading=lazy }

    ![Handwritten answer, page 4](answers/micro-cq2-4.jpg){ loading=lazy }

## Section C

Player $A$ has a rare book for sale, and players $B$ and $C$ are potential buyers. The book is worth $v_i$ to player $i$, where $0 \le v_A < v_B < v_C$. First, $A$ sets a reservation price of $r \ge 0$; after observing $r$, $B$ and $C$ simultaneously submit bids $b_B \in [0, v_B]$ and $b_C \in [0, v_C]$, respectively. If the highest bid is strictly lower than $r$, then $A$ keeps the book and each player receives a payoff of 0. If the highest bid is at least $r$, then the highest bidder wins the auction. Suppose the tie-breaking rule is that if $b_B = b_C \ge r$, then player $C$ wins the auction. The winner pays his own bid to $A$ and receives the book. Let $i$ be the winner and $j$ be the other bidder; the payoffs are $b_i - v_A$ for player $A$, $v_i - b_i$ for player $i$ and 0 for player $j$.

**(a)** Formulate this as a strategic-form game. That is, write down the set of players, their (pure) strategy sets and their payoff functions.

**(b)** Write down the condition for strategy $s_A$ to be strictly dominated by strategy $s_A'$ for player $A$. Also write down the conditions for strategy $s_A$ to be weakly dominated by strategy $s_A'$ for player $A$. Does player $A$ have any strictly or weakly dominated strategies? Explain.

**(c)** Find all the pure strategy subgame perfect equilibria (SPE) of this game. If none exists, explain why.

**(d)** Does there exist a pure strategy Nash equilibrium that is not an SPE? If so, describe one; if not, explain why not.

**(e)** Suppose the tie-breaking rule is that if $b_B = b_C \ge r$, then player $B$ wins the auction. Are the SPE you found in part (c) still SPE in this new game? Find all the pure strategy SPE in this new game. If none exists, explain why and discuss whether a mixed strategy SPE exists.

*(40 minutes for (a)–(e).)*

For the remaining parts, suppose that $v_A = 0$, players $B$ and $C$ each privately observes his valuation, and the common prior is that $v_B$ and $v_C$ are independent and uniformly distributed on $[0, 1]$. Suppose the tie-breaking rule is that if $b_B = b_C \ge r$, then players $B$ and $C$ win the auction with equal probability.

**(f)** What are the pure strategies of the players in this game of incomplete information?

**(g)** Find a Bayesian Nash equilibrium of this game.

*(20 minutes for (f)–(g).)*

??? answer "Matt Zahn's answer"

    Handwritten solution, scanned.

    ![Handwritten answer, page 1](answers/micro-cq3-1.jpg){ loading=lazy }

    ![Handwritten answer, page 2](answers/micro-cq3-2.jpg){ loading=lazy }

    ![Handwritten answer, page 3](answers/micro-cq3-3.jpg){ loading=lazy }

    ![Handwritten answer, page 4](answers/micro-cq3-4.jpg){ loading=lazy }

    ![Handwritten answer, page 5](answers/micro-cq3-5.jpg){ loading=lazy }

    ![Handwritten answer, page 6](answers/micro-cq3-6.jpg){ loading=lazy }

    ![Handwritten answer, page 7](answers/micro-cq3-7.jpg){ loading=lazy }

    ![Handwritten answer, page 8](answers/micro-cq3-8.jpg){ loading=lazy }

    ![Handwritten answer, page 9](answers/micro-cq3-9.jpg){ loading=lazy }

    ![Handwritten answer, page 10](answers/micro-cq3-10.jpg){ loading=lazy }

## Section D

### Question 1 (45 minutes)

Consider an expected profit maximizing insurance monopoly operating in a market in which the riskiness of agents may be modified by taking costly self-protection measures. Suppose that the agents are identical except for the cost of taking the self-protection measures. Let there be two types of agents, $A$ and $B$, and denote by $\lambda \in (0, 1)$ the proportion of agents of type $A$ in the population, and assume $\lambda$ is publicly known. Assume that the agents are risk averse, that they all have initial wealth $w$, and are exposed to the risk of losing the amount $x$, $0 < x < w$. Denote by $c_B(1) > c_A(1) > c_B(0) = c_A(0) = 0$ the costs of taking self-protection measures, where 1 indicates taking the self-protection measures and 0 indicates not taking them. The agents' utility functions are $u_i(w, a) = u(w - c_i(a))$, $i \in \{A, B\}$ and $a \in \{1, 0\}$. Assume that there are two levels of risk, $p_1 < p_0$, where $p_1$ denotes the probability of loss if the self-protection measures are implemented and $p_0$ denotes the probability of loss if they are not. Assume that without insurance all agents would have taken the self-protection measures.

The monopoly may offer separate policies contingent on whether or not the self-protecting measures have been taken or may decide to offer a single (pooling) policy to all agents. Describe the pooling and the separating equilibria in this market if the self-protection measures but not the agents' type are observed by the insurer. Does any of the separate policies provide full insurance? Does the pooling policy provide full insurance?

In your answer make sure to formulate the insurer's problems before attempting to describe the insurance policies corresponding to the possible equilibria.

??? answer "Matt Zahn's answer"

    Handwritten solution, scanned.

    ![Handwritten answer, page 1](answers/micro-cq4-1.jpg){ loading=lazy }

    ![Handwritten answer, page 2](answers/micro-cq4-2.jpg){ loading=lazy }

    ![Handwritten answer, page 3](answers/micro-cq4-3.jpg){ loading=lazy }

    ![Handwritten answer, page 4](answers/micro-cq4-4.jpg){ loading=lazy }

    ![Handwritten answer, page 5](answers/micro-cq4-5.jpg){ loading=lazy }

    ![Handwritten answer, page 6](answers/micro-cq4-6.jpg){ loading=lazy }

### Question 2 (15 minutes)

State and prove the revelation principle for implementation in dominant strategies.

??? answer "Matt Zahn's answer"

    Handwritten solution, scanned.

    ![Handwritten answer, page 1](answers/micro-cq5-1.jpg){ loading=lazy }

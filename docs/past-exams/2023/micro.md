---
comments: true
---

# 2023 Micro

Johns Hopkins University, Department of Economics. Microeconomics Comprehensive Examination, July 3, 2023.

- You have 180 minutes for the exam.
- This is a closed-book exam.
- Please answer all questions. The amount of time you need to answer each question is given in parentheses. Each question is weighted by the amount of time you need to answer it.
- Please start each question on a new page.
- Please make sure to define your terms precisely, including any notation that you introduce.

## Part A

### Question 1 (54 minutes)

Please answer each of the following questions in clear and complete English sentences irrespective of whether they contain symbolic formulae or not, and with well-labeled diagrams if they help.

1. Explain the difference between a pure exchange economy and a normal-form game. In your explanation be sure to specify for each concept what are the given parameters and what are the variables to be determined.
2. Explain the difference between a private ownership economy as defined, for example, by Gerard Debreu in his "Theory of Value" and a pure exchange economy as defined by you above. Again, be sure to specify for each concept the given parameters and the variables to be determined.
3. Can a private ownership economy be defined as a normal-form game as these terms have been defined above? If yes, indicate how. If not, furnish some intuition as to why not. Is this consequential for Walrasian theory?
4. Furnish assumptions on the given parameters of a private ownership economy under which Debreu proves the existence of an equilibrium in his 1959 book.
5. Furnish assumptions on the given parameters of a normal-form game under which Nash proves the existence of an equilibrium in his 1950 and 1951 papers.
6. How have the hypotheses of these theorems been weakened over the years? This is to ask for a current formulation, a state-of-the-art professional understanding, of these theorems.

### Question 2 (36 minutes)

Each of the following claims is either valid or invalid: elucidate it if valid, and rebut if invalid. Stay strictly to the claim, and avoid using it as a display of learning and erudition.

1. A fixed-point theorem, be it that of Banach, Brouwer, Kakutani or Himmelberg, and the separating hyperplane, whatever its various manifestations, both deliver existence results; and as such are substitutes rather than complements as far as their application in economic theory is concerned.
2. Slater's form of the constraint qualification is a necessary and sufficient condition for the validity of Uzawa's theorem in the theory of non-linear programming, and as such, all that is needed for developing first-order conditions for the solution of a concave programming problem.
3. The core of a normal-form game is a solution concept in cooperative game theory, and as such has no role to play regarding Walrasian and Nash equilibria since they pertain to settings based on non-cooperative behavioral assumptions.
4. Issues of cardinality, stability, computability, characterization and robustness of equilibria of an economic model are entirely disjoint from those of existence of equilibria, and thereby necessitate totally different tools of analysis.

## Part B

### Question 3 (45 minutes)

Two players contribute to a joint project. Let $c_i \ge 0$ denote player $i$'s contribution. The project is completed if and only if the total contribution is at least $R > 0$. Each player enjoys a benefit of $V > 0$ if the project is completed, but neither receives any benefit if it is not completed. The cost of contribution to player $i$ is $c_i^2$. Suppose $\frac{1}{4}R^2 < V < R^2$.

**(a)** Suppose the players make their contributions simultaneously. Find each player's strictly and weakly dominated strategies, if any. Does there exist a Nash equilibrium in which the project is completed? If yes, describe one; if not, explain why not. What about a Nash equilibrium in which the project is not completed?

For parts (b) and (c), suppose the players move sequentially: in period one player 1 chooses to contribute $c_1$ to the project. If $c_1 \ge R$, then the project is completed and the game ends. If $c_1 < R$, then the game continues and player 2 chooses to contribute $c_2$ to the project. Similar to the simultaneous-move game, the project is completed if and only if $c_1 + c_2 \ge R$.

**(b)** Find all the pure strategy subgame perfect equilibria of this game.

**(c)** Does there exist a Nash equilibrium that is not a subgame perfect equilibrium? If so, describe one; if not, explain why not.

For parts (d) and (e), suppose that $R = \frac{3}{2}$ and player 1's benefit from the joint project is $V_1 = 1$. Player 2's benefit from the joint project, $V_2$, is her private information. Assume that the common prior is that $V_2$ is uniformly distributed on $[0,1]$.

**(d)** Suppose the players make their contributions simultaneously. Define the players' pure strategy sets. Find a Bayesian Nash equilibrium of this game.

**(e)** Suppose the players make their contributions sequentially, with player 1 moving first and player 2 moving second, after observing player 1's contribution. Define the players' pure strategy sets. Find a perfect Bayesian equilibrium of this game.

### Question 4 (30 minutes)

Let $I = \{1, \dots, n\}$ be a set of individuals and

$$
X = \Big\{(k, t_1, \dots, t_n) \;\Big|\; k \in K,\ t_i \in \mathbb{R},\ \sum_{i=1}^n t_i \le 0\Big\},
$$

where $K$ is a finite set of public projects, be the set of social outcomes. Let $\Theta = \Theta_1 \times \Theta_2 \times \dots \times \Theta_n$ be the set of type profiles and assume that the utility of individual $i \in I$ is $u(k, \theta_i) + t_i$, where $\theta_i \in \Theta_i$. Assume that the individual types are drawn from a joint probability distribution $\mu$ on $\Theta$ that is common knowledge. Suppose further that the draws are stochastically independent.

**(a)** Prove that the social choice function $f(\theta) = (k(\theta), t_1(\theta), \dots, t_n(\theta))$, for all $\theta \in \Theta$, that is truthfully implementable in Bayes-Nash equilibrium is ex-post efficient.

**(b)** What part of your proof of part (a) fails to hold if the draws are not stochastically independent?

### Question 5 (15 minutes)

Consider the following family of cumulative distribution functions on $[0,1]$:

$$
\mathcal{F} = \{F(x; e) = x^e \mid e \in [0,1]\}.
$$

Does this family satisfy the monotone likelihood ratio property? Prove your assertion.

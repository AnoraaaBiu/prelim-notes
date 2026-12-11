# JHU Econ PhD Prelim Notes

Past prelim exams for the Johns Hopkins economics PhD program, with answers written by former students.

Site: https://anoraaabiu.github.io/jhu-econ-prelim-notes/

## Layout

- `docs/past-exams/`: one folder per year, one page per subject, e.g. `docs/past-exams/2025/micro.md`. The table in `docs/past-exams/index.md` links to each page.

## Exam page template

```markdown
---
comments: true
---

# 2025 Micro

## Question 1

Question text, with math like $u(x)$ or

$$
\max_x u(x) \quad \text{s.t.} \quad p \cdot x \le w
$$

??? answer "Anora's answer"
    Answer text, indented four spaces. Math works: $\partial u / \partial x$.

??? answer "Another person's answer"
    Each person's answer is its own button. Readers comment on a specific answer; the comments show beside it.
```

`comments: true` turns on the answer features for the page:

- Each `??? answer "Name's answer"` block under a question becomes a button that opens that person's answer.
- When an answer is opened, its comments show beside it as side notes. Each answer's comments are stored as their own GitHub issue (via the utterances app installed on this repository), so comments belong to an answer, not to the question.
- Under each question there is an "Add your answer" link that opens the page source on GitHub. Add a new `??? answer` block under the question; people without write access get a pull request for the owner to merge.

Commit to `main` and the site updates in a minute or two. These are student materials, not official solutions.

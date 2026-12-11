# JHU Econ PhD Prelim Notes

Past prelim exams for the Johns Hopkins economics PhD program, with answers written by former students, plus course notes.

Site: https://anoraaabiu.github.io/jhu-econ-prelim-notes/

## Layout

- `docs/past-exams/`: one folder per year, one page per subject, e.g. `docs/past-exams/2025/micro.md`. The table in `docs/past-exams/index.md` links to each page.
- `docs/notes/`: course notes (Macro I, Statistics, Micro I Part I, Micro I Part II).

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

??? note "Answer: Name (cohort)"
    Answer text, indented four spaces.

??? note "Answer: Another name (cohort)"
    Each person's answer is its own block and opens on click.
```

`comments: true` turns on the comment box at the bottom of the page (needs the utterances GitHub app installed on this repository).

Commit to `main` and the site updates in a minute or two. These are student materials, not official solutions.

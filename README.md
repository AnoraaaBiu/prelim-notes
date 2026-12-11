# Prelim Notes

Past prelim exams for the Johns Hopkins economics PhD program, with answers written by former students.

Site: https://anoraaabiu.github.io/prelim-notes/

## Layout

- `docs/past-exams/`: one folder per year, one page per subject, e.g. `docs/past-exams/2025/micro.md`. The table on the front page, `docs/index.md`, links to each page.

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
- Under each question, **Add your answer** opens a writing box right on the page, with a live preview of Markdown and math. Anyone can read; writing needs a GitHub sign-in. Each answer becomes its own button.
- When an answer is opened, its comments show beside it as side notes, with a box to add one. Comments belong to an answer, not to the question.
- People can edit or delete their own answers and delete their own comments. The site owner (`admin_github_id` in `mkdocs.yml`) can delete anyone's.
- Answers and comments written on the page are stored in Supabase. The tables and access rules are in `supabase/schema.sql`; the project URL and public key go in `extra` in `mkdocs.yml`.
- Pictures in answers are stored in the Supabase bucket `answer-images`; run `supabase/storage.sql` once to create it.

Commit to `main` and the site updates in a minute or two. These are student materials, not official solutions.

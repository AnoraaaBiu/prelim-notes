# How to add a note

Every page on this site is a Markdown file in the `docs/` folder of the GitHub repository.

## Add a note on the GitHub website (no install needed)

1. Open the repository on GitHub and go to the field's folder, for example `docs/micro/`.
2. Click **Add file → Create new file** and name it, for example `producer-theory.md`.
3. Write the note in Markdown. Copy the layout from `docs/micro/consumer-theory.md` if helpful.
4. Add the page to the `nav:` list in `mkdocs.yml` so it appears in the menu.
5. Click **Commit changes**. The site rebuilds by itself in a minute or two.

## Writing math

Math uses LaTeX syntax, rendered by MathJax.

- Inline: `$u(x)$` renders as $u(x)$.
- Display:

```latex
$$
\max_{x \in \mathbb{R}^n_+} u(x) \quad \text{s.t.} \quad p \cdot x \le w
$$
```

Shortcuts that already work on every page: `\E`, `\R`, `\Var`, `\Cov`, `\plim`, `\argmax`, `\argmin`.

## Boxes for definitions and theorems

```markdown
!!! note "Definition (Walrasian demand)"
    Text of the definition.

??? example "Exercise 1 (click to open the solution)"
    Solution goes here.
```

## Preview on your own computer (optional)

```bash
pip install -r requirements.txt
mkdocs serve
```

Then open http://127.0.0.1:8000 in a browser.

## For future students

Corrections and new notes are welcome. Open an issue or a pull request on the repository.

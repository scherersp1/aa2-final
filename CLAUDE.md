# Advanced Algebra 2 & Trigonometry — Study Resource Project

## What this project is

This folder contains everything needed to study for Advanced Algebra 2 & Trigonometry at Belmont Hill. The source material is class notes from the full year. From those notes, this project generates a complete, structured study resource set: notes summaries, practice problems with worked answers, flashcard decks, and a quiz problem bank.

The goal is to have enough structured data here that Claude Code can build anything — a study guide website, a quiz generator, a flashcard app, a step-by-step solver, a randomized practice test, or anything else — without needing to re-read or re-process the original notes.

---

## Folder structure

```
Alg 2 final/
├── CLAUDE.md                    ← this file
├── notes/                       ← raw class notes go here (any format)
├── 00_topic_index.md            ← master list of all units and topics
├── 00_quiz_bank_full.json       ← merged quiz bank across all units
├── 00_flashcards_full.json      ← merged flashcard deck across all units
├── 00_schema.md                 ← field-level schema reference
├── 01_<unit_name>/
│   ├── notes.md
│   ├── problems.md
│   ├── answers.md
│   ├── flashcards.json
│   └── quiz_bank.json
├── 02_<unit_name>/
│   └── ...
```

Unit folders are numbered in the order topics were taught. Names are lowercase with underscores (e.g. `04_logarithms/`, `07_trigonometry/`).

---

## File formats

### notes.md
- Key concepts, definitions, theorems, and formulas for the unit
- Notation matches the class notes exactly (same variable names, same step layout)
- 2–3 fully worked example problems per major concept, written in class style
- Common mistakes flagged inline
- Math written in LaTeX: inline with `$...$`, display with `$$...$$`

### problems.md
- 12–15 practice problems per major topic type within the unit
- Problems numbered sequentially (1, 2, 3...) with difficulty in brackets
- Difficulty distribution:
  - **[Easy]** ~30% — direct application, 1–2 steps
  - **[Medium]** ~50% — multi-step, requires combining 2+ concepts
  - **[Hard]** ~20% — non-routine, proof-adjacent, or applied problems matching what actually appears on tests
- Problem types are varied within each topic — do not repeat the same framing repeatedly. Mix:
  - Solve for x
  - Graph and describe key features
  - Write the equation given conditions
  - Identify the error in a worked solution
  - Word/application problems
  - Multiple choice (where appropriate)
  - True/false with justification
- Notation matches the class notes exactly

### answers.md
- Full worked solution for every problem in problems.md, numbered to match
- Every step shown — no skipping
- Steps formatted exactly as the class notes do
- Brief note after each solution: what the key move was, or what trap to avoid

### flashcards.json
Array of card objects:
```json
[
  {
    "id": "unit_slug-001",
    "unit": "Unit Name",
    "topic": "specific topic within unit",
    "front": "question, term, or prompt",
    "back": "answer, definition, formula, or worked example",
    "type": "definition | formula | procedure | example"
  }
]
```
Coverage per unit:
- All key vocabulary (type: definition)
- All formulas (type: formula)
- All multi-step procedures written as numbered steps (type: procedure)
- One representative worked example per major problem type (type: example)

### quiz_bank.json
Array of problem objects:
```json
[
  {
    "id": "unit_slug-q001",
    "unit": "Unit Name",
    "topic": "specific topic within unit",
    "difficulty": "easy | medium | hard",
    "type": "solve | graph | write-equation | identify-error | word-problem | multiple-choice | true-false",
    "prompt": "the full problem text, with LaTeX math",
    "answer": "the full worked answer, with LaTeX math",
    "key_concept": "one-line summary of the skill this problem tests"
  }
]
```

### 00_topic_index.md
- Every unit listed in order
- Every major topic/problem type within each unit, with a one-line description
- Final exam priority noted where the class notes indicate it (high / medium / standard)

### 00_quiz_bank_full.json
Single merged array of every object from every unit's `quiz_bank.json`. Same schema as unit-level files. Used by quiz generators and practice test builders.

### 00_flashcards_full.json
Single merged array of every object from every unit's `flashcards.json`. Same schema as unit-level files.

### 00_schema.md
Canonical field-level schema documentation for all file types. Any new Claude Code session building on this folder should read this file first.

---

## Content conventions

- All math notation uses LaTeX: `$x^2 + 3x - 4$` inline, `$$\frac{-b \pm \sqrt{b^2-4ac}}{2a}$$` for display
- Notation, variable naming, and step formatting must match the class notes exactly — not generic textbook style
- Problem difficulty reflects what actually appears on Belmont Hill Algebra 2 tests, not abstract difficulty
- Hard problems are the kind that show up at the end of a test section, not obscure edge cases
- If the class notes include a final exam topic list or review sheet, those topics get the fullest coverage and are flagged high priority in 00_topic_index.md
- Never generate content for topics not covered in the class notes

---

## What you can build from this folder

Everything here is structured so Claude Code can build the following without re-reading source notes:

**Study guide website**
Read `notes.md` per unit to render concept pages. Use `00_topic_index.md` as the nav. Render LaTeX with MathJax or KaTeX.

**Quiz / practice test generator**
Pull from `00_quiz_bank_full.json`. Filter by `unit`, `topic`, `difficulty`, and/or `type`. Shuffle and present. Show worked answer on submit.

**Flashcard app**
Pull from `00_flashcards_full.json`. Filter by `type` or `unit`. Render front/back with flip interaction.

**Step-by-step solver**
Use `notes.md` files as the style guide for how solutions should be formatted. Use `answers.md` as reference examples.

**Randomized practice test**
Pull N problems from `00_quiz_bank_full.json` with a target difficulty distribution (e.g. 3 easy, 5 medium, 2 hard), render as a printable or interactive test, and generate a matching answer key from the `answer` field.

**Final exam study plan**
Filter `00_topic_index.md` for high-priority topics. Pull flashcards and problems for those units only.

---

## How to generate the study resources (one-time setup)

Once class notes are placed in the `notes/` folder, run this prompt in Claude Code:

> Read all files in the `notes/` folder. For each unit covered, generate the full set of study files (notes.md, problems.md, answers.md, flashcards.json, quiz_bank.json) in a numbered unit subfolder, following the structure and conventions in CLAUDE.md. After all units are done, generate 00_topic_index.md, 00_quiz_bank_full.json, 00_flashcards_full.json, and 00_schema.md.

---

## Notes format guidance

Notes in the `notes/` folder can be in any format (.pdf, .md, .txt, .docx). Name them clearly so the unit order is obvious, e.g.:
```
notes/
├── 01_polynomials.pdf
├── 02_rational_functions.md
├── 03_complex_numbers.txt
...
```
If a file covers multiple units, Claude Code will split them into separate unit folders automatically.

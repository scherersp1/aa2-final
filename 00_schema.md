# Schema Reference

Canonical field definitions for all generated file types. Read this before building anything from this folder.

---

## Unit folder naming

`NN_snake_case_name/` where `NN` is a zero-padded integer (01–08). Alphabetical case is lowercase with underscores.

---

## notes.md

Freeform markdown. Conventions:
- Inline math: `` `$...$` `` (single dollar signs)
- Display math: `$$...$$` (double dollar signs, on their own lines with blank lines above/below)
- Notation matches class notes exactly — same variable names, same step order
- Prose-driven, not bullet-point summaries

---

## problems.md

Freeform markdown. Each problem:
```
**N. [Difficulty] Problem statement with $LaTeX$ math.**
```
Difficulty values: `Easy`, `Medium`, `Hard`

---

## answers.md

Freeform markdown. Each answer:
```
**N.** Full worked solution, step by step, matching class notation.

*Key move: ...* or *Watch out: ...*
```
Problems are numbered to match `problems.md`.

---

## flashcards.json

Array of card objects:

| Field    | Type   | Description |
|----------|--------|-------------|
| `id`     | string | `"unit_slug-NNN"` e.g. `"radicals_complex-001"` — unique across all cards |
| `unit`   | string | Full unit name e.g. `"Radicals & Complex Numbers"` |
| `topic`  | string | Specific topic within the unit |
| `front`  | string | Question, term, or prompt. May contain LaTeX. |
| `back`   | string | Answer, definition, formula, or worked example. May contain LaTeX. |
| `type`   | enum   | `"definition"` \| `"formula"` \| `"procedure"` \| `"example"` |

---

## quiz_bank.json

Array of problem objects:

| Field         | Type   | Description |
|---------------|--------|-------------|
| `id`          | string | `"unit_slug-qNNN"` e.g. `"conic_sections-q001"` — unique across all problems |
| `unit`        | string | Full unit name |
| `topic`       | string | Specific topic |
| `difficulty`  | enum   | `"easy"` \| `"medium"` \| `"hard"` |
| `type`        | enum   | `"solve"` \| `"graph"` \| `"write-equation"` \| `"identify-error"` \| `"word-problem"` \| `"multiple-choice"` \| `"true-false"` |
| `prompt`      | string | Full problem text. May contain LaTeX. |
| `answer`      | string | Full worked answer. May contain LaTeX. |
| `key_concept` | string | One-line summary of the skill being tested. Plain text. |

---

## 00_topic_index.md

Freeform markdown. Lists all 8 units with major topics and one-line descriptions per topic. All topics are final-exam priority.

---

## 00_quiz_bank_full.json

Merged array of every object from every unit's `quiz_bank.json`. Same schema as unit-level. Used by quiz generators and practice test builders.

---

## 00_flashcards_full.json

Merged array of every object from every unit's `flashcards.json`. Same schema as unit-level.

---

## Website

`website/index.html` — HTML shell. Loads KaTeX 0.16.11 and marked.js 9.1.6 from CDN.
`website/style.css`  — All styles. Uses CSS custom properties for dark/light theming.
`website/app.js`     — Routing, content loading (fetch from `../`), math rendering, flashcard flip, quiz logic.

**To run:** from the `Alg 2 final/` directory, run `python -m http.server 8000` and open `http://localhost:8000/website/`.

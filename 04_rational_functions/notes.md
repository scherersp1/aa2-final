# Unit 4: Rational Functions

## What Is a Rational Function?

A **rational function** is any function of the form $f(x) = \dfrac{P(x)}{Q(x)}$ where $P$ and $Q$ are polynomials and $Q(x) \neq 0$. The simplest example is $f(x) = \dfrac{1}{x}$ — a hyperbola you've seen before. Everything in this unit is about understanding what happens when the denominator gets more complicated.

Before you do anything with a rational function, **factor both numerator and denominator completely**. Everything else — holes, asymptotes, intercepts — flows from that factored form.

---

## Holes

A **hole** occurs when the same factor appears in both the numerator and denominator, and it cancels. The function is undefined at that $x$-value, but the graph approaches a specific $y$-value — there is a gap, not a vertical asymptote.

**To find holes:**
1. Factor the numerator and denominator.
2. Identify any factors that cancel.
3. The $x$-value of the hole is where the canceled factor equals zero.
4. Plug that $x$-value into the **simplified** (canceled) function to find the $y$-value of the hole.

**Example:** $f(x) = \dfrac{x^2 - 4}{x^2 + 3x} = \dfrac{(x-2)(x+2)}{x(x+3)}$

No factors cancel, so no holes here.

**Example with a hole:** $f(x) = \dfrac{(x-3)^2(x+1)}{(x^2-1)(x+2)^2} = \dfrac{(x-3)^2(x+1)}{(x-1)(x+1)(x+2)^2}$

The factor $(x+1)$ cancels. Hole at $x = -1$.

Simplified: $\dfrac{(x-3)^2}{(x-1)(x+2)^2}$. At $x = -1$: $\dfrac{(-4)^2}{(-2)(1)^2} = \dfrac{16}{-2} = -8$.

Hole at $(-1, -8)$.

**Watch out:** The hole is NOT at the $x$-intercept of the canceled factor alone. You must compute the $y$-coordinate of the hole using the simplified function.

---

## Vertical Asymptotes

After canceling any holes, the remaining zeros of the **denominator** give you vertical asymptotes.

A **vertical asymptote** at $x = a$ means the function blows up to $\pm \infty$ as $x \to a$. The graph approaches but never crosses the asymptote (draw a dashed vertical line).

**Finding vertical asymptotes:**
1. Factor and cancel holes first.
2. Set the remaining denominator $= 0$ and solve for $x$.

**Example:** $f(x) = \dfrac{x^2 - 4}{x^2 + 3x} = \dfrac{(x-2)(x+2)}{x(x+3)}$

No cancellation. Denominator $= 0$ when $x = 0$ or $x = -3$.

Vertical asymptotes: $x = 0$ and $x = -3$.

---

## Horizontal Asymptotes

A **horizontal asymptote** describes what happens to $f(x)$ as $x \to \pm\infty$ — the long-run behavior of the function.

There are three cases. Let $n$ = degree of numerator, $m$ = degree of denominator:

| Case | Relationship | Horizontal Asymptote |
|------|-------------|---------------------|
| $n < m$ | degree of top $<$ degree of bottom | $y = 0$ |
| $n = m$ | same degree | $y = \dfrac{\text{leading coeff of top}}{\text{leading coeff of bottom}}$ |
| $n > m$ | degree of top $>$ degree of bottom | No horizontal asymptote |

**Memory device:** "Bottom heavy" ($n < m$) $\to y = 0$. "Equal degrees" $\to$ ratio of leading coefficients. "Top heavy" ($n > m$) $\to$ no horizontal asymptote (there may be an oblique/slant asymptote).

**Example 1:** $f(x) = \dfrac{3x + 9}{x + 1}$. Both degree 1. HA: $y = \dfrac{3}{1} = 3$.

**Example 2:** $f(x) = \dfrac{x^2 - 4}{x^2 + 3x}$. Both degree 2. HA: $y = \dfrac{1}{1} = 1$.

**Example 3:** $f(x) = \dfrac{-2}{x^2 - 4}$. Numerator degree 0, denominator degree 2: $n < m$. HA: $y = 0$.

**Example 4:** $f(x) = \dfrac{x^3 + 1}{x^2 - 4}$. Numerator degree 3 $>$ denominator degree 2. No horizontal asymptote.

**Can a function cross a horizontal asymptote?** Yes — unlike vertical asymptotes, a function can cross its horizontal asymptote in the middle of the graph. The horizontal asymptote only describes end behavior.

---

## $x$-Intercepts

The $x$-intercepts (zeros) are where $f(x) = 0$, which means the **numerator** $= 0$ (while the denominator $\neq 0$).

After factoring, set the **numerator** $= 0$ and solve. Any solution that also makes the denominator $= 0$ is a **hole**, not an $x$-intercept.

**Example:** $f(x) = \dfrac{(x-2)(x+2)}{x(x+3)}$

Numerator $= 0$: $x = 2$ or $x = -2$.

Check: neither makes the denominator zero. So $x$-intercepts at $(2, 0)$ and $(-2, 0)$.

---

## $y$-Intercept

Set $x = 0$ and evaluate. The function has no $y$-intercept if $x = 0$ is a vertical asymptote or a hole.

**Example:** $f(x) = \dfrac{3x + 9}{x + 1}$. At $x = 0$: $f(0) = \dfrac{9}{1} = 9$. $y$-intercept: $(0, 9)$.

---

## Sign Analysis

Sign analysis tells you whether $f(x) > 0$ or $f(x) < 0$ in each interval between the critical values (zeros of numerator and denominator).

**Procedure:**
1. Find all $x$-values where $f(x) = 0$ or $f(x)$ is undefined (the zeros of numerator and denominator). These are your **sign posts** (also called sign post values).
2. Plot these on a number line. They divide the $x$-axis into intervals.
3. Pick a test value in each interval. Evaluate the **sign** (not the exact value) of $f$.
4. Record $+$ or $-$ in each interval.

**Shortcut:** Because each linear factor changes sign exactly once, you can track signs algebraically rather than plugging in test values.

**Example:** $f(x) = \dfrac{(x-2)(x+2)}{x(x+3)}$

Sign posts: $x = -3, -2, 0, 2$.

| Interval | Test $x$ | $(x-2)$ | $(x+2)$ | $x$ | $(x+3)$ | $f$ |
|----------|----------|---------|---------|-----|---------|-----|
| $x < -3$ | $-4$ | $-$ | $-$ | $-$ | $-$ | $+$ |
| $-3 < x < -2$ | $-2.5$ | $-$ | $-$ | $-$ | $+$ | $-$ |
| $-2 < x < 0$ | $-1$ | $-$ | $+$ | $-$ | $+$ | $+$ |
| $0 < x < 2$ | $1$ | $-$ | $+$ | $+$ | $+$ | $-$ |
| $x > 2$ | $3$ | $+$ | $+$ | $+$ | $+$ | $+$ |

---

## Graphing Procedure: Full Checklist

To graph a rational function from scratch:

1. **Factor** numerator and denominator completely.
2. **Cancel** common factors — each canceled factor gives a **hole**. Plot the hole as an open circle.
3. **Vertical asymptotes**: set remaining denominator $= 0$. Draw dashed vertical lines.
4. **Horizontal asymptote**: compare degrees (three cases). Draw a dashed horizontal line.
5. **$x$-intercepts**: set numerator $= 0$. Plot filled points.
6. **$y$-intercept**: set $x = 0$. Plot filled point.
7. **Sign analysis**: identify all sign-post values, test each interval, record $+/-$.
8. **Sketch**: using the sign analysis and asymptotes, draw the curve. In $+$ regions it's above the $x$-axis; in $-$ regions below. Approach vertical asymptotes from the correct side.

---

## Worked Examples from Class

### Example 1: $f(x) = \dfrac{x^2 - 4}{x^2 + 3x}$

**Step 1: Factor.**
$$f(x) = \frac{(x-2)(x+2)}{x(x+3)}$$

**Step 2: Holes.** No common factors. No holes.

**Step 3: Vertical asymptotes.** $x = 0$ and $x = -3$.

**Step 4: Horizontal asymptote.** Same degree: $y = \dfrac{1}{1} = 1$.

**Step 5: $x$-intercepts.** $x = 2$ and $x = -2$.

**Step 6: $y$-intercept.** $f(0)$: denominator $= 0$, so no $y$-intercept ($x = 0$ is a VA).

**Step 7: Sign analysis.** Sign posts at $-3, -2, 0, 2$ (from above table).

**Step 8: Sketch.** Two branches to the left of $x=-3$, behavior between $-3$ and $-2$, etc., approaching $y = 1$ as $x \to \pm\infty$.

---

### Example 2: $f(x) = \dfrac{3x + 9}{x + 1}$ (from class, "Graphing Rationals #1")

**Factor:** $f(x) = \dfrac{3(x+3)}{x+1}$

**Holes:** No common factors. No holes.

**VA:** $x = -1$

**HA:** Same degree, leading coefficients $3/1 = 3$. $y = 3$.

**$x$-intercept:** $3(x+3) = 0 \Rightarrow x = -3$. Intercept at $(-3, 0)$.

**$y$-intercept:** $f(0) = \dfrac{9}{1} = 9$. Intercept at $(0, 9)$.

**Sign analysis:** Sign posts at $x = -3$ and $x = -1$.

| Interval | $f$ sign |
|----------|---------|
| $x < -3$ | negative |
| $-3 < x < -1$ | positive |
| $x > -1$ | positive (wait — test $x = 0$: $9/1 = +$, yes) |

Actually: for $x > -1$, test $x = 0$: $9/1 > 0$. For $-3 < x < -1$, test $x = -2$: $\frac{3}{-1} < 0$. For $x < -3$, test $x = -4$: $\frac{-3}{-3} > 0$.

Corrected sign pattern: $+, -, +$ across the three intervals.

---

### Example 3: $f(x) = \dfrac{(x-3)^2(x+1)}{(x^2-1)(x+2)^2}$ (from class review sheet)

**Factor:** $= \dfrac{(x-3)^2(x+1)}{(x-1)(x+1)(x+2)^2}$

**Holes:** $(x+1)$ cancels. Hole at $x = -1$: plug into simplified function $\dfrac{(x-3)^2}{(x-1)(x+2)^2}$ at $x=-1$: $\dfrac{16}{(-2)(1)} = -8$. Hole at $(-1, -8)$.

**VA:** Simplified denominator: $(x-1)(x+2)^2 = 0$ gives $x = 1$ and $x = -2$.

**HA:** Numerator degree 2, denominator degree 3: $n < m$. $y = 0$.

**$x$-intercept:** $(x-3)^2 = 0 \Rightarrow x = 3$. Intercept at $(3, 0)$.

**$y$-intercept:** $f(0) = \dfrac{9}{(-1)(4)} = -\dfrac{9}{4}$.

---

## Common Mistakes

**Mistake 1: Calling a hole a vertical asymptote.**
If a factor cancels, the point is a hole (open circle), not a vertical asymptote. Holes and vertical asymptotes come from different factors.

**Mistake 2: Forgetting to cancel before finding VAs.**
Always cancel first. The VA comes from what remains in the denominator after cancellation.

**Mistake 3: Wrong sign in HA when degrees are equal.**
For $f(x) = \dfrac{-2x^2 + 1}{3x^2 - 5}$, the HA is $y = \dfrac{-2}{3}$. Use the leading coefficients as written, including their signs.

**Mistake 4: Confusing $x$-intercepts with VAs.**
Zeros of the numerator are $x$-intercepts (the graph crosses). Zeros of the denominator are VAs (the graph blows up). They are exact opposites.

**Mistake 5: Using the wrong $y$ for the hole.**
Plug the hole's $x$-value into the **simplified** rational function, not the original. The original is undefined there; the simplified version gives the $y$-coordinate of the hole.

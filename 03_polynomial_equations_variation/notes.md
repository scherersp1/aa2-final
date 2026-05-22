# Unit 3: Polynomial Equations & Variation

## Polynomial Division

Every time you divide polynomials, you're doing the same thing you did with numbers in elementary school — just with variables in the way. If $17 \div 5 = 3$ remainder $2$, that means $17 = 5 \cdot 3 + 2$. The same relationship holds for polynomials: if you divide $P(x)$ by $D(x)$ and get quotient $Q(x)$ with remainder $R$, then:

$$P(x) = D(x) \cdot Q(x) + R$$

or equivalently, $\dfrac{P(x)}{D(x)} = Q(x) + \dfrac{R}{D(x)}$.

### Polynomial Long Division

The layout mirrors numerical long division exactly. Line up terms by degree, insert $0$ as a placeholder for any missing degree, and work from highest to lowest.

**Example:** Divide $2x^3 - 7x + 4$ by $D(x) = x^2 - 3x + 2$.

First note the problem: $\dfrac{x^3 - 7x + 4}{D(x)} = x^2 - 3x + 2$ remainder $-2$ (from class notes, Mar 2). Reconstruction: $D(x)(x^2 - 3x + 2) = x^3 - 7x + 6$, so $P(x) = x^3 - 7x + 6$.

**Worked Example (from class, Jan 6):** Divide $9u^4 + 6u^3 + 4u + 4$ by $3u^2 + 2u + 2$.

$$3u^2 + 2u + 2 \;\Big)\; 9u^4 + 6u^3 + 0u^2 + 4u + 4$$

- $9u^4 \div 3u^2 = 3u^2$. Multiply: $3u^2(3u^2 + 2u + 2) = 9u^4 + 6u^3 + 6u^2$
- Subtract: $-6u^2 + 4u + 4$
- $-6u^2 \div 3u^2 = -2$. Multiply: $-2(3u^2 + 2u + 2) = -6u^2 - 4u - 4$
- Subtract: $8u + 8$

Answer: $3u^2 - 2 + \dfrac{8u+8}{3u^2+2u+2}$

**Common mistake:** Forgetting the $0u^2$ placeholder. If a degree is missing from the dividend, write $0$ for it or your columns will misalign and every subsequent step will be wrong.

---

### Synthetic Division

Synthetic division is a shortcut that works only when dividing by a **linear** factor of the form $x - c$. It records only the coefficients — no variables needed.

**Setup for $\dfrac{2x^3 - 3x^2 + 4x + 5}{x - 1}$** (from class, Mar 2):

Write $c = 1$ on the left, then the coefficients $2, -3, 4, 5$:

```
1 |  2   -3    4    5
  |      2   -1    3
  |  2   -1    3    8
```

- Bring down the $2$.
- $2 \times 1 = 2$; add to $-3$: get $-1$.
- $-1 \times 1 = -1$; add to $4$: get $3$.
- $3 \times 1 = 3$; add to $5$: get $8$ (remainder).

Answer: $2x^2 - x + 3$ remainder $8$.

The bottom row reads: $x^2$ coefficient, $x$ coefficient, constant, remainder.

**When the divisor is not monic:** If dividing by $2x + 3$, rewrite as $2\left(x + \frac{3}{2}\right)$, factor out the $\frac{1}{2}$, do synthetic division with $c = -\frac{3}{2}$, then multiply the quotient by $\frac{1}{2}$ at the end (from class notes, Mar 2, example with $\dfrac{4x^3 + 2x^2 - 4x + 3}{2x+3}$).

---

## The Remainder Theorem

Here is why synthetic division gives you something for free. When you divide $P(x)$ by $(x - c)$, the remainder is a constant $R$ and:

$$P(x) = Q(x)(x - c) + R$$

Plug in $x = c$:
$$P(c) = Q(c)(c - c) + R = 0 + R = R$$

**The Remainder Theorem:** When $P(x)$ is divided by $(x - c)$, the remainder equals $P(c)$.

**Example (from class, Mar 2):** $P(x) = 2x^3 - 7x^2 + 6x - 3$, divide by $(x - 3)$.

Synthetic division with $c = 3$:
```
3 |  2   -7    6   -3
  |      6   -3    9
  |  2   -1    3    6
```
Remainder $= 6$. Check: $P(3) = 2(27) - 7(9) + 6(3) - 3 = 54 - 63 + 18 - 3 = 6$. Confirmed.

**What this buys you:** You can evaluate a polynomial at any value of $c$ by doing synthetic division — often faster than substituting directly into a high-degree polynomial.

---

## The Factor Theorem

The Factor Theorem is the Remainder Theorem with one extra step. If $P(c) = 0$, then the remainder when dividing by $(x - c)$ is $0$, which means $(x - c)$ divides $P(x)$ evenly. So:

**The Factor Theorem:** $(x - c)$ is a factor of $P(x)$ if and only if $P(c) = 0$.

Equivalently: $c$ is a root (zero, solution, $x$-intercept) of $P$ if and only if $(x - c)$ is a factor.

**Example (from class, Mar 3):** $P(x) = (x-2)(x+1)(x - \sqrt{5})$. The roots are $2, -1, \sqrt{5}$, and indeed $P(2) = P(-1) = P(\sqrt{5}) = 0$.

**Finding $k$ so that $(x + 2)$ is a factor of $2x^3 + 3x^2 + k$** (from class, Mar 3):

If $(x+2)$ is a factor, then $P(-2) = 0$.

Synthetic division with $c = -2$, coefficients $2, 3, 0, k$:
```
-2 |  2    3    0    k
   |     -4    2   -4
   |  2   -1    2   k-4
```
For remainder $= 0$: $k - 4 = 0$, so $k = 4$.

---

## The Rational Root Theorem

For a polynomial $P(x) = a_n x^n + \cdots + a_1 x + a_0$ with integer coefficients, if $\dfrac{p}{q}$ is a root in lowest terms, then:

- $p$ divides the **constant term** $a_0$
- $q$ divides the **leading coefficient** $a_n$

This gives you a finite list of candidates to test. You don't know which ones are actually roots — you have to check.

**Example:** Find the rational roots of $P(x) = 2x^3 - 5x^2 - 4x + 3$.

- Constant term: $3$. Factors of $3$: $\pm 1, \pm 3$
- Leading coefficient: $2$. Factors of $2$: $\pm 1, \pm 2$
- Candidates: $\pm 1, \pm 3, \pm \frac{1}{2}, \pm \frac{3}{2}$

Test $x = 3$ (from class, Mar 3):
```
3 |  2   -5   -4    3
  |       6    3   -3
  |  2    1   -1    0
```
Remainder $= 0$, so $x = 3$ is a root and $P(x) = (x-3)(2x^2 + x - 1) = (x-3)(2x-1)(x+1)$.

Roots: $x = 3, \frac{1}{2}, -1$.

---

## Solving Cubics and Quartics

The strategy is always the same:

1. List candidates from the Rational Root Theorem.
2. Test candidates (synthetic division or direct substitution) until you find a root.
3. Factor out the corresponding linear factor.
4. Repeat on the depressed polynomial, or use the quadratic formula if degree 2.
5. Apply the Conjugate Root Theorem as needed.

**Quartic example (from class, Mar 3):** $P(x) = 2x^4 - 5x^3 - 11x^2 + 20x + 12$, roots include $-2$ and $3$.

Divide out $x = -2$:
```
-2 |  2   -5  -11   20   12
   |      -4   18  -14  -12
   |   2  -9    7    6    0
```
So $P(x) = (x+2)(2x^3 - 9x^2 + 7x + 6)$.

Divide out $x = 3$:
```
3 |  2   -9    7    6
  |       6   -9   -6
  |   2  -3   -2    0
```
So $P(x) = (x+2)(x-3)(2x^2 - 3x - 2) = (x+2)(x-3)(2x+1)(x-2)$.

Roots: $x = -2, 3, -\frac{1}{2}, 2$.

---

## Conjugate Root Theorem

If $P(x)$ has **real** coefficients and $a + bi$ (with $b \neq 0$) is a root, then $a - bi$ is also a root. Complex roots always come in conjugate pairs.

The same applies to irrational roots: if $a + \sqrt{b}$ is a root of a polynomial with **rational** coefficients, then $a - \sqrt{b}$ is also a root.

**Why it matters:** If you know one complex or irrational root, you automatically know a second one, and you can build a quadratic factor from the pair.

**Example (from class, Mar 3, synthetic division with complex number):** Divide $z^3 - 2z^2 + 4z - 5$ by $z - 2i$:

```
2i |  1   -2    4   -5
   |      2i  -4i-4   8
   |  1  -2+2i  -4i   3
```
Result: $z^2 + (-2+2i)z - 4i + \dfrac{3}{z-2i}$

Since the polynomial has real coefficients and $2i$ is a root, $-2i$ must also be a root.

---

## Variation

The word "varies" in algebra means a specific proportional relationship. These show up constantly in applied problems.

### Direct Variation

If $y$ **varies directly** with $x$, then:

$$y = kx$$

where $k$ is the **constant of variation**. Equivalently, $k = \dfrac{y}{x}$ — the ratio of $y$ to $x$ is constant.

**What it means:** When $x$ doubles, $y$ doubles. When $x$ triples, $y$ triples. The graph is a line through the origin.

**Finding $k$ and solving (from class, Feb 20):** $y$ varies directly with $x$. When $x = 23$, $y = 7$. Find $x$ when $y = 5$.

Method 1 (find $k$ first):
$$k = \frac{7}{23} \quad \Rightarrow \quad y = \frac{7}{23}x \quad \Rightarrow \quad 5 = \frac{7}{23}x \quad \Rightarrow \quad x = \frac{115}{7}$$

Method 2 (set ratios equal — works because $k$ is the same):
$$\frac{y_1}{x_1} = \frac{y_2}{x_2} \quad \Rightarrow \quad \frac{7}{23} = \frac{5}{x} \quad \Rightarrow \quad x = \frac{115}{7}$$

### Inverse Variation

If $y$ **varies inversely** with $x$, then:

$$y = \frac{k}{x} \qquad \text{equivalently,} \quad xy = k$$

**What it means:** When $x$ doubles, $y$ is cut in half. The product $xy$ stays constant.

**Solving:** If $x_1 y_1 = k$ and $x_2 y_2 = k$, then $x_1 y_1 = x_2 y_2$.

**Example:** $y$ varies inversely with $x$. When $x = 4$, $y = 6$. Find $y$ when $x = 8$.

$$x_1 y_1 = x_2 y_2 \quad \Rightarrow \quad (4)(6) = (8)(y_2) \quad \Rightarrow \quad y_2 = 3$$

### Joint Variation

If $y$ **varies jointly** with $x$ and $z$, then:

$$y = kxz$$

All three variables are multiplied together. "Varies jointly with $x$ and $z$" means $y$ is directly proportional to the product $xz$.

### Combined Variation

Combined variation mixes direct, inverse, and joint relationships. You read the problem carefully and translate each phrase:

| Phrase | Equation piece |
|---|---|
| $y$ varies directly with $x$ | $y = kx$ |
| $y$ varies inversely with $z$ | $y = k/z$ |
| $y$ varies jointly with $x$ and $z$ | $y = kxz$ |
| $y$ varies directly with $x^2$ and inversely with $z$ | $y = kx^2/z$ |

**Example:** $y$ varies directly with $x^2$ and inversely with $z$. When $x = 2$ and $z = 4$, $y = 3$. Find $y$ when $x = 6$ and $z = 12$.

$$y = \frac{kx^2}{z} \quad \Rightarrow \quad 3 = \frac{k(4)}{4} = k \quad \Rightarrow \quad k = 3$$

$$y = \frac{3(36)}{12} = 9$$

**Common mistake in variation problems:** Setting up the wrong type. "Varies directly with $x^2$" means $y = kx^2$, not $y = kx$. Read carefully — "directly with the square of $x$" is different from "directly with $x$."

---

## Solving Polynomial Equations: Substitution Method

Some higher-degree equations are quadratic **in form** — meaning a substitution $B = f(x)$ reduces them to a quadratic in $B$.

**Example (from class, Feb 6):** $2(y^2 - 4)^2 + 5(y^2 - 4) - 3 = 0$

Let $B = y^2 - 4$:
$$2B^2 + 5B - 3 = 0 \quad \Rightarrow \quad (2B-1)(B+3) = 0$$
$$B = \frac{1}{2} \quad \text{or} \quad B = -3$$

Back-substitute:
- $y^2 - 4 = \frac{1}{2} \Rightarrow y^2 = \frac{9}{2} \Rightarrow y = \pm\frac{3\sqrt{2}}{2}$
- $y^2 - 4 = -3 \Rightarrow y^2 = 1 \Rightarrow y = \pm 1$

**Example (from class, Feb 6):** $x^{-4} + 5x^{-2} - 36 = 0$

Let $B = x^{-2}$:
$$B^2 + 5B - 36 = 0 \quad \Rightarrow \quad (B+9)(B-4) = 0$$
$$B = -9 \quad \text{or} \quad B = 4$$

Back-substitute:
- $x^{-2} = -9 \Rightarrow \frac{1}{x^2} = -9 \Rightarrow x^2 = -\frac{1}{9} \Rightarrow x = \pm\frac{1}{3}i$
- $x^{-2} = 4 \Rightarrow \frac{1}{x^2} = 4 \Rightarrow x^2 = \frac{1}{4} \Rightarrow x = \pm\frac{1}{2}$

**Common mistake:** After finding $B$, forgetting to solve for the original variable. You need one more step.

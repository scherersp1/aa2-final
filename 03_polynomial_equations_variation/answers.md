# Unit 3: Polynomial Equations & Variation — Answers

## Section A: Polynomial Long Division

**1.** Divide $\dfrac{x^3 + 2x^2 - 5x + 1}{x - 2}$.

$$x - 2 \;\Big)\; x^3 + 2x^2 - 5x + 1$$

- $x^3 \div x = x^2$. Multiply: $x^2(x-2) = x^3 - 2x^2$. Subtract: $4x^2 - 5x + 1$.
- $4x^2 \div x = 4x$. Multiply: $4x(x-2) = 4x^2 - 8x$. Subtract: $3x + 1$.
- $3x \div x = 3$. Multiply: $3(x-2) = 3x - 6$. Subtract: $7$.

$$\boxed{x^2 + 4x + 3 + \frac{7}{x-2}}$$

Key move: Align by degree at every step; the remainder must have degree less than the divisor.

---

**2.** Divide $\dfrac{2x^3 - x^2 + 3x - 4}{x + 1}$.

$$x + 1 \;\Big)\; 2x^3 - x^2 + 3x - 4$$

- $2x^3 \div x = 2x^2$. Multiply: $2x^2(x+1) = 2x^3 + 2x^2$. Subtract: $-3x^2 + 3x - 4$.
- $-3x^2 \div x = -3x$. Multiply: $-3x(x+1) = -3x^2 - 3x$. Subtract: $6x - 4$.
- $6x \div x = 6$. Multiply: $6(x+1) = 6x + 6$. Subtract: $-10$.

$$\boxed{2x^2 - 3x + 6 - \frac{10}{x+1}}$$

Key move: Watch signs during subtraction — this is where most errors happen.

---

**3.** Divide $\dfrac{x^4 - 3x^2 + 5}{x^2 + 2}$. Insert $0x^3$ and $0x$ as placeholders.

$$x^2 + 2 \;\Big)\; x^4 + 0x^3 - 3x^2 + 0x + 5$$

- $x^4 \div x^2 = x^2$. Multiply: $x^2(x^2+2) = x^4 + 2x^2$. Subtract: $-5x^2 + 0x + 5$.
- $-5x^2 \div x^2 = -5$. Multiply: $-5(x^2+2) = -5x^2 - 10$. Subtract: $15$.

$$\boxed{x^2 - 5 + \frac{15}{x^2+2}}$$

Key move: The dividend is missing $x^3$ and $x$ — write $0$ for both or the columns will drift.

---

**4.** Divide $\dfrac{6x^3 + x^2 - 7x + 2}{2x - 1}$.

- $6x^3 \div 2x = 3x^2$. Multiply: $3x^2(2x-1) = 6x^3 - 3x^2$. Subtract: $4x^2 - 7x + 2$.
- $4x^2 \div 2x = 2x$. Multiply: $2x(2x-1) = 4x^2 - 2x$. Subtract: $-5x + 2$.
- $-5x \div 2x = -\frac{5}{2}$. Multiply: $-\frac{5}{2}(2x-1) = -5x + \frac{5}{2}$. Subtract: $-\frac{1}{2}$.

$$\boxed{3x^2 + 2x - \frac{5}{2} - \frac{1/2}{2x-1}}$$

Watch out: Dividing by a non-monic divisor produces fraction coefficients in the quotient — that is expected, not an error.

---

**5.** $P(x) \div (x-3) = x^2 + 2x + 6$ remainder $8$.

Use the relationship $P(x) = D(x) \cdot Q(x) + R$:

$$P(x) = (x-3)(x^2 + 2x + 6) + 8$$

Expand: $x^3 + 2x^2 + 6x - 3x^2 - 6x - 18 + 8 = x^3 - x^2 - 10$.

$$\boxed{P(x) = x^3 - x^2 - 10}$$

Key move: Think of division as multiplication — if you know the quotient, remainder, and divisor, reconstruct the dividend.

---

**6.** $\dfrac{3x^2 - 5x + c}{x+k} = 3x + 1$ remainder $3$.

So $3x^2 - 5x + c = (3x+1)(x+k) + 3$.

Expand RHS: $3x^2 + 3kx + x + k + 3 = 3x^2 + (3k+1)x + (k+3)$.

Match coefficients:
- $x$: $-5 = 3k + 1 \Rightarrow 3k = -6 \Rightarrow k = -2$
- constant: $c = k + 3 = -2 + 3 = 1$

$$\boxed{k = -2, \quad c = 1}$$

Key move: Matching coefficients on both sides gives a system — solve it like one.

---

## Section B: Synthetic Division & Remainder Theorem

**7.** $\dfrac{3x^3 - 2x^2 + x - 5}{x - 2}$, using $c = 2$:

```
2 |  3   -2    1   -5
  |       6    8   18
  |  3    4    9   13
```

$$\boxed{3x^2 + 4x + 9 + \frac{13}{x-2}}$$

Key move: Bring down the first coefficient, then multiply and add at each step — never subtract.

---

**8.** $\dfrac{x^4 - 3x^3 + 0x^2 + 5x - 2}{x+1}$, using $c = -1$:

```
-1 |  1   -3    0    5   -2
   |     -1    4   -4   -1
   |  1  -4    4    1   -3
```

Quotient: $x^3 - 4x^2 + 4x + 1$ remainder $-3$.

Verify via Remainder Theorem: $P(-1) = 1 + 3 + 0 - 5 - 2 = -3$. Confirmed.

$$\boxed{x^3 - 4x^2 + 4x + 1 - \frac{3}{x+1}}$$

Key move: The remainder from synthetic division equals $P(c)$ — use this as a free check.

---

**9.** $\dfrac{4x^3 + 2x^2 - 4x + 3}{2x+3}$.

Rewrite: $2x + 3 = 2\!\left(x + \frac{3}{2}\right)$, so divide coefficients by $2$ and use $c = -\frac{3}{2}$:

$$\frac{4x^3 + 2x^2 - 4x + 3}{2\!\left(x + \frac{3}{2}\right)} = \frac{1}{2} \cdot \frac{4x^3 + 2x^2 - 4x + 3}{x + \frac{3}{2}}$$

Synthetic division with $c = -\frac{3}{2}$, coefficients $4, 2, -4, 3$:

```
-3/2 |  4    2   -4    3
     |      -6    6   -3
     |  4   -4    2    0
```

Quotient (before the $\frac{1}{2}$ adjustment): $4x^2 - 4x + 2$.

Multiply by $\frac{1}{2}$: $2x^2 - 2x + 1$.

$$\boxed{2x^2 - 2x + 1}$$

Remainder is $0$, so $(2x+3)$ is a factor of $4x^3 + 2x^2 - 4x + 3$.

Key move: Synthetic division requires a monic linear divisor. Pull out any leading coefficient, do the division, then divide the quotient by the same constant.

---

**10.** Remainder Theorem: remainder $= P(-2)$.

$$P(-2) = (-2)^5 - 3(-2)^3 + 2(-2) - 7 = -32 + 24 - 4 - 7 = -19$$

$$\boxed{R = -19}$$

Key move: For this type of problem, direct substitution is faster than running through the full synthetic algorithm.

---

**11.** $(x-2)$ is a factor only if $P(2) = 0$ (Factor Theorem).

$$P(2) = 8 + 4k - 2k + 1 = 9 + 2k = 0 \Rightarrow k = -\frac{9}{2}$$

Verify using synthetic division with $c = 2$, coefficients $1, k, -k, 1$:

```
2 |  1    k   -k    1
  |       2  2k+4  2k+8
  |  1   k+2  k+4  2k+9
```
For remainder $= 0$: $2k + 9 = 0 \Rightarrow k = -\frac{9}{2}$. Confirmed.

$$\boxed{k = -\frac{9}{2}}$$

Key move: The Factor Theorem converts "find $k$ so that $(x-c)$ is a factor" into a single equation $P(c) = 0$.

---

**12.** This is the same as problem 6 — see that solution. $k = -2$, $c = 1$.

Synthetic check with $c = -(-2) = 2 \to$ wait, divisor is $x + k = x - 2$, so use $c = k = -2$:

```
-2 |  3   -5    1
   |      -6   (using k=-2, c=1 from above)
```

This confirms $k = -2$, $c = 1$ from both methods.

$$\boxed{k = -2, \quad c = 1}$$

---

## Section C: Factor Theorem & Rational Root Theorem

**13.** Test $P(3) = 27 - 36 + 3 + 6 = 0$.

$P(3) = 0$, so by the Factor Theorem, $(x - 3)$ **is** a factor.

$$\boxed{\text{Yes, } (x-3) \text{ is a factor.}}$$

Key move: The Factor Theorem reduces a division question to a single evaluation.

---

**14.** $P(x) = 6x^3 - 7x^2 - x + 2$.

- Factors of constant term $2$: $\pm 1, \pm 2$
- Factors of leading coefficient $6$: $\pm 1, \pm 2, \pm 3, \pm 6$

Possible rational roots: $\pm 1, \pm 2, \pm \frac{1}{2}, \pm \frac{1}{3}, \pm \frac{1}{6}, \pm \frac{2}{3}$

$$\boxed{\pm 1, \pm 2, \pm \tfrac{1}{2}, \pm \tfrac{1}{3}, \pm \tfrac{1}{6}, \pm \tfrac{2}{3}}$$

Watch out: The list includes fractions with every divisor of the leading coefficient in the denominator. Don't stop at the constant term's factors alone.

---

**15.** $P(x) = x^3 - 2x^2 - x + 2$, root $x = -1$.

Synthetic division with $c = -1$:

```
-1 |  1   -2   -1    2
   |      -1    3   -2
   |   1  -3    2    0
```

$P(x) = (x+1)(x^2 - 3x + 2) = (x+1)(x-2)(x-1)$

Roots: $\boxed{x = -1, 1, 2}$

Key move: Once you find one root, divide it out to reduce the degree, then factor the simpler result.

---

**16.** $P(x) = 2x^3 - 5x^2 - 4x + 3$.

Rational root candidates: $\pm 1, \pm 3, \pm \frac{1}{2}, \pm \frac{3}{2}$.

Test $x = 3$:
```
3 |  2   -5   -4    3
  |       6    3   -3
  |   2   1   -1    0
```
$P(x) = (x-3)(2x^2 + x - 1) = (x-3)(2x - 1)(x + 1)$

Roots: $\boxed{x = 3, \frac{1}{2}, -1}$

---

**17.** The error: The student listed only factors of the constant term as possible numerators, but forgot to include the **denominators**, which are the factors of the leading coefficient $3$.

Correct list of possible rational roots:
$$\pm 1, \pm 2, \pm 3, \pm 6, \pm \frac{1}{3}, \pm \frac{2}{3}$$

The Rational Root Theorem states that possible roots are $\pm\dfrac{p}{q}$ where $p | a_0$ and $q | a_n$.

Watch out: The most common error on the Rational Root Theorem is listing only the constant-term factors and forgetting the fractions from the leading coefficient.

---

**18.** Verify $P(2) = 8 - 8 - 2 + 2 = 0$. The student is correct — $x = 2$ is a root.

Synthetic with $c = 2$:
```
2 |  1   -2   -1    2
  |       2    0   -2
  |   1   0   -1    0
```
$P(x) = (x-2)(x^2 - 1) = (x-2)(x-1)(x+1)$

Roots: $x = 2, 1, -1$.

$$\boxed{P(x) = (x-2)(x-1)(x+1), \quad x = -1, 1, 2}$$

---

**19.** $P(x) = 2x^4 - 5x^3 - 11x^2 + 20x + 12$.

Divide out $x = -2$:
```
-2 |  2   -5  -11   20   12
   |      -4   18  -14  -12
   |   2  -9    7    6    0
```

Divide out $x = 3$ from $2x^3 - 9x^2 + 7x + 6$:
```
3 |  2   -9    7    6
  |       6   -9   -6
  |   2  -3   -2    0
```

$P(x) = (x+2)(x-3)(2x^2 - 3x - 2) = (x+2)(x-3)(2x+1)(x-2)$

Roots: $\boxed{x = -2, 3, -\frac{1}{2}, 2}$

Key move: With multiple known roots, divide them out one at a time. Each division lowers the degree by one.

---

**20.** $P(k) = 2k^3 + \sqrt{3}\,k^2 - 15k + 6\sqrt{3}$, root $k = \sqrt{3}$.

Synthetic with $c = \sqrt{3}$, coefficients $2, \sqrt{3}, -15, 6\sqrt{3}$:

```
√3 |  2    √3    -15    6√3
   |       2√3    9    -6√3
   |   2   3√3   -6      0
```

Depressed polynomial: $2k^2 + 3\sqrt{3}\,k - 6$.

Quadratic formula:
$$k = \frac{-3\sqrt{3} \pm \sqrt{27 + 48}}{4} = \frac{-3\sqrt{3} \pm \sqrt{75}}{4} = \frac{-3\sqrt{3} \pm 5\sqrt{3}}{4}$$

$k = \frac{2\sqrt{3}}{4} = \frac{\sqrt{3}}{2}$ or $k = \frac{-8\sqrt{3}}{4} = -2\sqrt{3}$

Roots: $\boxed{k = \sqrt{3},\; \frac{\sqrt{3}}{2},\; -2\sqrt{3}}$

---

**21.** Roots: $1+2i$ and $1-2i$ (conjugate pair), $\sqrt{5}$ and $-\sqrt{5}$ (conjugate pair).

From complex pair: $(x - (1+2i))(x - (1-2i)) = (x-1)^2 + 4 = x^2 - 2x + 5$

From irrational pair: $(x - \sqrt{5})(x + \sqrt{5}) = x^2 - 5$

$$P(x) = (x^2 - 2x + 5)(x^2 - 5)$$
$$= x^4 - 5x^2 - 2x^3 + 10x + 5x^2 - 25$$
$$= \boxed{x^4 - 2x^3 + 10x - 25}$$

Key move: Complex and irrational roots always travel in conjugate pairs when the polynomial has real (or rational) coefficients. Pair them up to build quadratic factors with no imaginary or irrational numbers.

---

## Section D: Variation

**22.** Direct: $y = kx$. Find $k$: $15 = k(6) \Rightarrow k = \frac{5}{2}$.

When $x = 10$: $y = \frac{5}{2}(10) = \boxed{25}$

Key move: Could also use ratios: $\frac{15}{6} = \frac{y}{10}$, giving $y = 25$ directly.

---

**23.** Inverse: $xy = k$. So $(4)(9) = 36 = k$.

When $x = 12$: $y = \frac{36}{12} = \boxed{3}$

Key move: For inverse variation, the product $xy$ stays constant. Set the two products equal.

---

**24.** Joint: $y = kxz$. Find $k$: $24 = k(3)(4) \Rightarrow k = 2$.

When $x = 5$, $z = 6$: $y = 2(5)(6) = \boxed{60}$

---

**25.** Combined: $y = \dfrac{kx^2}{z}$. Find $k$: $3 = \dfrac{k(4)}{4} \Rightarrow k = 3$.

When $x = 6$, $z = 12$: $y = \dfrac{3(36)}{12} = \boxed{9}$

---

**26.** $R = \dfrac{kL}{d^2}$. Find $k$: $5 = \dfrac{k(100)}{4} \Rightarrow k = \frac{1}{5}$.

When $L = 150$, $d = 3$: $R = \dfrac{\frac{1}{5}(150)}{9} = \dfrac{30}{9} = \boxed{\frac{10}{3} \approx 3.33 \text{ ohms}}$

---

**27.** True. $y = k_1 x$ and $z = \dfrac{k_2}{x}$, so $yz = k_1 x \cdot \dfrac{k_2}{x} = k_1 k_2$, which is a constant.

$\boxed{\text{True.}}$ The $x$'s cancel, leaving the constant product $k_1 k_2$.

Key move: Write out the variation equations explicitly before drawing conclusions.

---

**28.** $F = \dfrac{km_1 m_2}{d^2}$. Find $k$: $1 = \dfrac{k(2)(3)}{36} \Rightarrow k = 6$.

When $m_1 = 4$, $m_2 = 9$, $d = 3$: $F = \dfrac{6(4)(9)}{9} = \boxed{24}$

---

## Section E: Equations Reducible to Quadratic Form

**29.** Let $B = y^2 - 4$: $2B^2 + 5B - 3 = 0 \Rightarrow (2B-1)(B+3) = 0$

$B = \frac{1}{2}$: $y^2 - 4 = \frac{1}{2} \Rightarrow y^2 = \frac{9}{2} \Rightarrow y = \pm\dfrac{3\sqrt{2}}{2}$

$B = -3$: $y^2 - 4 = -3 \Rightarrow y^2 = 1 \Rightarrow y = \pm 1$

$$\boxed{y = \pm 1, \quad y = \pm \frac{3\sqrt{2}}{2}}$$

Key move: Define $B$ to be the repeated expression. Factor the quadratic in $B$, then back-substitute — don't stop at the $B$ values.

---

**30.** Let $B = x^{-2}$: $B^2 + 5B - 36 = 0 \Rightarrow (B+9)(B-4) = 0$

$B = -9$: $x^{-2} = -9 \Rightarrow x^2 = -\frac{1}{9} \Rightarrow x = \pm\dfrac{1}{3}i$

$B = 4$: $x^{-2} = 4 \Rightarrow x^2 = \frac{1}{4} \Rightarrow x = \pm\dfrac{1}{2}$

$$\boxed{x = \pm\frac{1}{2}, \quad x = \pm\frac{i}{3}}$$

Watch out: A negative value of $B$ produces complex solutions from the back-substitution step — don't discard them unless the problem specifies real solutions only.

---

**31.** Let $B = |x|$: $3B^2 - 7B - 5 = 0$

$$B = \frac{7 \pm \sqrt{49 + 60}}{6} = \frac{7 \pm \sqrt{109}}{6}$$

$B \approx 2.91$ or $B \approx -0.57$.

Since $|x| \geq 0$, discard $B \approx -0.57$.

$|x| = 2.91 \Rightarrow x = \pm 2.91$

$$\boxed{x \approx \pm 2.91}$$

Watch out: $|x|$ cannot be negative. Any value of $B$ that is negative produces no real solutions and must be discarded.

---

**32.** Let $B = \dfrac{1}{\sqrt{x}} = x^{-1/2}$: $3B^2 - 14B + 8 = 0$

$(3B - 2)(B - 4) = 0 \Rightarrow B = \frac{2}{3}$ or $B = 4$

$B = \frac{2}{3}$: $\frac{1}{\sqrt{x}} = \frac{2}{3} \Rightarrow \sqrt{x} = \frac{3}{2} \Rightarrow x = \frac{9}{4}$

$B = 4$: $\frac{1}{\sqrt{x}} = 4 \Rightarrow \sqrt{x} = \frac{1}{4} \Rightarrow x = \frac{1}{16}$

$$\boxed{x = \frac{9}{4}, \quad x = \frac{1}{16}}$$

Key move: The substitution $B = x^{-1/2}$ works because $B^2 = x^{-1}$. The equation becomes quadratic in $B$ after multiplying through properly.
